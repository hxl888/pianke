# 发泄片刻

减压小站：声景混音、呼吸灯、指尖发泄。

## 线上访问

| 环境 | 地址 |
|------|------|
| GitHub Pages | https://hxl888.github.io/pianke/ |
| 服务器（IP） | http://38.55.194.234/pianke/ |

发版流程见 [docs/release.md](docs/release.md)。

## 本地运行

```bash
npm install
npx serve .          # 开发预览源码（ES module 需 HTTP）
# 或
python3 -m http.server 8080
```

生产构建（压缩 + 混乱模式）：

```bash
npm run build        # → dist/，默认 SEO 指向 GitHub Pages
npm run build:plain  # 仅压缩，不混淆
```

## 发版

**每次部署前先把源码提交并推到 `main`**，再跑部署脚本（详情见 [docs/release.md](docs/release.md)）。

```bash
git status
git add -A && git commit -m "说明这次改了什么"
git push origin main
bash scripts/deploy-all.sh       # Pages + VPS（推荐）
# 或
bash scripts/deploy-pages.sh     # 仅 https://hxl888.github.io/pianke/
bash scripts/deploy-frontend.sh  # 仅 http://38.55.194.234/pianke/
```

工作区有未提交改动时，`deploy-all.sh` 会拒绝执行。VPS 与经盘共用 80 端口，本站挂在 `/pianke/` 子路径，不占用经盘根站。
