# Tedangi

初音未来风格的个人博客，基于 [Firefly](https://github.com/CuteLeaf/Firefly) / [Astro](https://astro.build/) 构建，部署在 GitHub Pages。

- 站点：<https://hcy917.github.io>
- Bilibili：<https://space.bilibili.com/3493128549959909>
- Telegram：<https://t.me/Tedangi>
- 配色：Miku teal `#39c5bb`，默认亮色
- 看板娘 / Live2D：初音未来 Miku（Steam 创意工坊 3792798715，本地 Cubism 5 模型）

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
- 看板娘：`src/config/pioConfig.ts`、`public/pio/models/live2d/miku/`

## 部署

推送到 `master` 分支后，GitHub Actions（`.github/workflows/deploy.yml`）会自动构建并发布到 GitHub Pages。

工作流会按仓库名自动识别用户页 / 项目页并设置 `SITE_URL` 与 `SITE_BASE`，无需手动改 `base`。

## 许可与致谢

- 主题：[Firefly](https://github.com/CuteLeaf/Firefly)，MIT License
- 博客文章：除特别注明外，[CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh)
- 横幅与头像插画：[jerok5](https://www.pixiv.net/en/users/113227553)、[9oeevd](https://www.pixiv.net/en/artworks/147583973)，版权归原作者
- 看板娘模型：绘制 [玄宝酱](https://space.bilibili.com/131661224)，建模 [怂怂koe](https://space.bilibili.com/11505264)，搬运 [区区六个币](https://space.bilibili.com/1734246289)，原发布于 Steam 创意工坊 item 3792798715；仅供个人非商业展示
- [Live2D Cubism Core](https://www.live2d.com/en/sdk/download/web/) © Live2D Inc.，按 Live2D Cubism SDK 许可使用
- 初音未来（Hatsune Miku）版权归 Crypton Future Media, INC. 所有
