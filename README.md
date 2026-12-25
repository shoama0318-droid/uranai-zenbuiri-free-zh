# 占卜全集 ― 珑珑的占卜屋（免费版）GitHub Pages 公开用

把这个文件夹的内容原样放到 GitHub 仓库根目录，
就能用 GitHub Pages 公开免费版。已对应 PWA，可添加到智能手机主屏幕，
打开过一次后离线也能使用。

## 构成
- `index.html` … 免费版本体（今日运势＋数字命理·塔罗·御神签＋3种占术一起占）
- `manifest.webmanifest` … PWA清单（名称·图标·显示方式）
- `sw.js` … service worker（离线缓存）
- `icon-192.png` / `icon-512.png` / `icon-maskable-512.png` … 主屏幕图标
- `apple-touch-icon.png` / `favicon-32.png` … iOS图标／网站图标

## 公开步骤（Shohei 的 go 之后实施）
1. 在 GitHub 创建公开用仓库（例: `uranai-zenbuiri-zh-free`、Public）
2. 把这个文件夹的内容 push 到仓库根目录
3. 仓库 Settings → Pages 中，Source 选「Deploy from a branch」，
   Branch 选 `main` / `(root)` 保存
4. 几分钟后在 `https://<账号名>.github.io/uranai-zenbuiri-zh-free/` 公开
5. 用手机打开，确认添加到主屏幕与离线显示

## 更新步骤
- 更新本体后替换 `index.html`，并提升 `sw.js` 缓存名的版本
- 改变免费版范围时，从原构建（hidden_files/zh/build.py）重新生成

## 注意
- 保存数据（个人资料等）仅保存在使用者浏览器内，不向外部发送
- 占卜结果作为娱乐享受的说明已显示在本体中
