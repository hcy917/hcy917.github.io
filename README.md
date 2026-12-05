# Tedangi

初音未来风格的个人博客，基于 [Firefly](https://github.com/CuteLeaf/Firefly) / [Astro](https://astro.build/) 构建，部署在 GitHub Pages。

- 站点：<https://tedangi.github.io>（当前部署在 <https://hcy917.github.io/tedangi.github.io/>）
- Bilibili：<https://space.bilibili.com/3493128549959909>
- Telegram：<https://t.me/Tedangi>
- 配色：Miku teal `#39c5bb`，默认暗色
- 看板娘 / Live2D：已关闭

## 本地开发

```bash
pnpm install
pnpm dev
```

生产构建：

```bash
pnpm build
pnpm preview
```

## 内容

- 文章：`src/content/posts/`
- 关于页：`src/content/spec/about.md`
- 站点配置：`src/config/siteConfig.ts`
- 个人资料与社交链接：`src/config/profileConfig.ts`
- 首页横幅：`src/config/backgroundWallpaper.ts`
- Miku 主题微调：`src/styles/miku.css`

## 部署

推送到 `master` 分支后，GitHub Actions（`.github/workflows/deploy.yml`）会自动构建并发布到 GitHub Pages。

工作流会按仓库名自动识别用户页 / 项目页并设置 `SITE_URL` 与 `SITE_BASE`，无需手动改 `base`。

## 许可与致谢

- 主题：[Firefly](https://github.com/CuteLeaf/Firefly)，MIT License
- 博客文章：除特别注明外，[CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh)
- 横幅与头像插画：[jerok5](https://www.pixiv.net/en/users/113227553)、[9oeevd](https://www.pixiv.net/en/artworks/147583973)，版权归原作者
- 初音未来（Hatsune Miku）版权归 Crypton Future Media, INC. 所有
