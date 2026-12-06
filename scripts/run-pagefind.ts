// 在 astro build 之后运行 Pagefind。
// 之前直接在 package.json 里写 `pagefind --site dist`，在 Cloudflare Pages（产物在
// dist/client）上会索引出 /client/... 的假路径，并且索引输出到 dist/pagefind，
// 根本不会随站点部署 —— 线上搜索一直是 404。这里对准真正的站点根目录再跑，
// 索引会输出到 <root>/pagefind，随站点一起上传。

import { spawnSync } from "node:child_process";
import path from "node:path";
import { resolveSiteRoot } from "./site-root";

const siteRoot = resolveSiteRoot();

// 直接用本地 .bin，避免 npx 子进程的 PATH 丢失 node_modules/.bin
const pagefindBin = path.resolve(
	"node_modules",
	".bin",
	process.platform === "win32" ? "pagefind.cmd" : "pagefind",
);
const result = spawnSync(pagefindBin, ["--site", siteRoot], {
	stdio: "inherit",
	// Windows 下 .cmd 需要 shell 才能执行
	shell: process.platform === "win32",
});
process.exit(result.status ?? 1);
