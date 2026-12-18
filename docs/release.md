# 发泄片刻发版流程

按本文操作：先把源码提交并推到 `main`，再本地构建（压缩 + 混乱模式），分别发到 GitHub Pages 与 VPS。

| 环境 | 地址 |
|------|------|
| GitHub Pages | https://hxl888.github.io/pianke/ |
| 服务器（IP） | http://38.55.194.234/pianke/ |

经盘仍占 VPS 根路径 `http://38.55.194.234/`；发泄片刻挂在同站 **`/pianke/`** 子目录（`/var/www/jingpan/pianke`），由现有 80 端口静态服务托管，无需另开端口。

---

## 一、一次性准备

1. 本机可 SSH：`ssh root@38.55.194.234`
2. 仓库已推到 https://github.com/hxl888/pianke （`main` 源码，`gh-pages` 产物）
3. Pages：Settings → Pages → Source = `gh-pages` / `(root)`
4. 依赖：`npm install`

---

## 二、每次发版前：先提交源码（必做）

**线上产物必须能对上某次 `main` 提交。** 未提交就部署，会出现「站点已更新、仓库对不上」——难回滚、难排查。

标准顺序：

```bash
git status                  # 确认改动；.tmp-qa/ 等临时目录已被 ignore，不必提交
git add -A                  # 只加该进仓库的文件
git commit -m "说明这次改了什么"
git push origin main        # 源码先上 main
bash scripts/deploy-all.sh  # 再构建并发 Pages + VPS
```

约定：

| 分支 / 目录 | 放什么 |
|-------------|--------|
| `main` | 源码、文档、发版脚本（要进仓库的） |
| `gh-pages` | 仅构建产物；由 `deploy-pages.sh` 写入，勿手改 |
| `.tmp-qa/`、`dist/`、`node_modules/` | 本地临时 / 构建 / 依赖，**不提交** |

`deploy-all.sh` 在工作区有未提交改动时会直接失败，避免漏提交。若确需用脏工作区试发，可临时：

```bash
ALLOW_DIRTY=1 bash scripts/deploy-all.sh
```

正式发版不要用。

---

## 三、日常发版（推荐）

源码已在 `main` 且工作区干净后：

```bash
bash scripts/deploy-all.sh
```

会依次：

1. `deploy-pages.sh`：`SITE_ORIGIN=https://hxl888.github.io/pianke` 构建 → 推 `gh-pages`  
   → https://hxl888.github.io/pianke/
2. `deploy-frontend.sh`：`SITE_ORIGIN=http://38.55.194.234/pianke` 构建 → `rsync` 到 VPS  
   → http://38.55.194.234/pianke/

只上其一：

```bash
bash scripts/deploy-pages.sh      # 仅 GitHub Pages
bash scripts/deploy-frontend.sh   # 仅 VPS
```

两套 `dist` 的 SEO 绝对地址不同，脚本各自构建，勿混用同一份 `dist`。

---

## 四、本地自检

```bash
npm install
npm run build              # Pages 口径（默认源站）
npx serve dist             # 或 python3 -m http.server -d dist 8080
```

VPS 口径预览：

```bash
SITE_ORIGIN=http://38.55.194.234/pianke npm run build
npx serve dist
```

仅压缩不混淆：`npm run build:plain`。

---

## 五、乱码（混乱模式）说明

`npm run build` 默认开启：

| 体积 | 策略 |
|------|------|
| 小文件（visit / hub / breathe / mix） | 强混淆：控制流 + 死代码 + 字符串阵列 |
| `hands.js`（大） | 轻量混淆：标识符 + 字符串阵列，控制体积 |

前端混淆只能提高阅读成本，**不能当真正加密**。异常时可 `npm run build:plain` 对比排查。

---

## 六、检查清单

- [ ] 本次改动已 `commit` 并 `push` 到 `main`
- [ ] `git status` 工作区干净（或仅有已 ignore 的临时文件）
- [ ] https://hxl888.github.io/pianke/ 可打开
- [ ] http://38.55.194.234/pianke/ 可打开
- [ ] http://38.55.194.234/ 经盘首页仍正常
- [ ] 页脚「本站访客 / 累计访问」有数字（非 localhost）
- [ ] 首页 / 混音 / 呼吸 / 发泄（默认蒲公英）抽测正常

---

## 七、常见问题

| 现象 | 处理 |
|------|------|
| 部署报 working tree dirty | 先 `git status`，提交该提交的，再部署；勿长期依赖 `ALLOW_DIRTY=1` |
| VPS `/pianke/` 仍是经盘壳 | 确认已 `rsync` 到 `/var/www/jingpan/pianke/`，强制刷新 |
| SSH 失败 | 检查本机密钥、`PIANKE_HOST` |
| Pages 仍是旧版 | 等 `gh-pages` 推送结束，强刷；确认 Pages 源是 `gh-pages` |
| 本地无访问统计 | 正常；localhost 故意关闭 |
| 经盘被误删 | 切勿对 `/var/www/jingpan/` 根目录 `--delete`；脚本只同步 `pianke/` 子目录 |

---

## 八、命令速查

```bash
git status && git push origin main   # 发版前：源码已提交并推送
npm run build                        # 压缩 + 混淆（默认 Pages 源站）
npm run build:plain                  # 仅压缩
bash scripts/deploy-all.sh           # Pages + VPS（推荐）
bash scripts/deploy-pages.sh         # 仅 GitHub Pages
bash scripts/deploy-frontend.sh      # 仅 VPS
```

可选环境变量：

| 变量 | 默认 | 说明 |
|------|------|------|
| `SITE_ORIGIN` | Pages / VPS 脚本各自指定 | SEO canonical / OG / sitemap |
| `PIANKE_HOST` | `root@38.55.194.234` | VPS SSH |
| `PIANKE_REMOTE_DIR` | `/var/www/jingpan/pianke` | VPS 目录 |
| `PIANKE_PAGES_REPO` | `git@github.com:hxl888/pianke.git` | Pages 仓库 |
| `ALLOW_DIRTY` | 空 | 设为 `1` 时允许未提交改动仍部署（仅应急） |
