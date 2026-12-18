# Neo Amber

[English](README.md) · **简体中文**

Neo Amber 是一款为 Typora 打造的新粗野主义浅色主题。浅黄色纸面衬托黑色正文，琥珀色突出标题、表头和勾选标记。配色取自 [Neobrutalism Amber](https://neobrutalism.dev/r/styling/amber.json)，搭配黑色描边、2px 硬阴影和 10px 圆角。

![Neo Amber 的中文标题、表格、引用、代码块和任务列表](docs/preview.png)

[查看 Markdown 示例](docs/Amber.md) · 预览图由项目的本地预览生成，实际效果会随系统字体略有不同。

## 安装

先打开一次 Typora。选择下方一种方式安装，完成后**完全退出并重新打开 Typora，在「主题」菜单中选择 Neo Amber**。macOS 请用 `⌘ Q` 退出。

### macOS 快速安装（含字体）

将整段命令粘贴到终端运行。它从 GitHub 下载项目压缩包，只解压 `dist` 中的主题 CSS、Baloo 2 粗体和许可证。重复运行会更新同名文件。字体仅供 Typora 主题使用，不会安装到系统字体库。

```sh
themes="$HOME/Library/Application Support/abnerworks.Typora/themes"
mkdir -p "$themes" && curl -fsSL --connect-timeout 15 --max-time 90 --retry 2 \
  https://codeload.github.com/michaelcocova/typora-neo-amber/tar.gz/refs/heads/main | \
  tar -xz -C "$themes" --strip-components=2 typora-neo-amber-main/dist/
```

### 按文件安装（含字体）

将对应系统的整段命令复制到终端运行。命令会从 GitHub 下载 CSS、字体和许可证，全部下载成功后再写入当前用户的默认主题目录。无需管理员权限或 Node.js。如果你使用自定义目录或沙盒版 Typora，请按下方手动安装步骤操作。

#### macOS / Linux · curl

```sh
(
  set -e
  case "$(uname -s)" in
    Darwin) themes="$HOME/Library/Application Support/abnerworks.Typora/themes" ;;
    Linux)  themes="${XDG_CONFIG_HOME:-$HOME/.config}/Typora/themes" ;;
    *) exit 1 ;;
  esac
  base="https://raw.githubusercontent.com/michaelcocova/typora-neo-amber/main/dist"
  tmp=$(mktemp -d)
  trap 'rm -rf "$tmp"' EXIT
  for file in neo-amber.css neo-amber/700.woff2 neo-amber/OFL.txt; do
    curl -fsSL --connect-timeout 15 --max-time 90 --retry 2 "$base/$file" -o "$tmp/${file##*/}"
  done
  mkdir -p "$themes/neo-amber"
  mv -f "$tmp/700.woff2" "$tmp/OFL.txt" "$themes/neo-amber/"
  mv -f "$tmp/neo-amber.css" "$themes/"
  echo "Neo Amber → $themes"
)
```

#### Windows · PowerShell

```powershell
& {
  $ErrorActionPreference = 'Stop'
  $themes = Join-Path $env:APPDATA 'Typora\themes'
  $base = 'https://raw.githubusercontent.com/michaelcocova/typora-neo-amber/main/dist'
  $tmp = New-Item -ItemType Directory -Path (Join-Path ([IO.Path]::GetTempPath()) ([guid]::NewGuid().ToString()))
  try {
    foreach ($file in 'neo-amber.css', 'neo-amber/700.woff2', 'neo-amber/OFL.txt') {
      Invoke-WebRequest -UseBasicParsing -Uri "$base/$file" -OutFile (Join-Path $tmp.FullName (Split-Path $file -Leaf))
    }
    $fonts = Join-Path $themes 'neo-amber'
    New-Item -ItemType Directory -Force -Path $fonts | Out-Null
    Move-Item -Force -Path (Join-Path $tmp.FullName '700.woff2'), (Join-Path $tmp.FullName 'OFL.txt') -Destination $fonts
    Move-Item -Force -Path (Join-Path $tmp.FullName 'neo-amber.css') -Destination $themes
    Write-Output "Neo Amber → $themes"
  } finally {
    Remove-Item -LiteralPath $tmp.FullName -Recurse -Force
  }
}
```

### 手动安装

1. [下载项目 ZIP](https://github.com/michaelcocova/typora-neo-amber/archive/refs/heads/main.zip)，解压后打开 `dist`。
2. 在 Typora 的「偏好设置 → 外观」中点击「打开主题文件夹」。可参考 [Typora 官方图解](https://support.typora.io/About-Themes/)。
3. 把 `neo-amber.css` 和 `neo-amber` 文件夹并排复制进去，保持下面的目录结构。重启后选择 **Neo Amber**。

```text
themes/
├── neo-amber.css
└── neo-amber/
    ├── 700.woff2
    └── OFL.txt
```

也可以只[下载 CSS](https://raw.githubusercontent.com/michaelcocova/typora-neo-amber/main/dist/neo-amber.css) 放入主题文件夹。找不到独立字体文件时，主题会使用 CSS 内嵌的 [Baloo 2](https://fontsource.org/fonts/baloo-2) 拉丁粗体。中文使用系统字体。

**更新**前请备份自己修改过的主题文件。重新运行安装命令会覆盖同名文件。**卸载**时先切换到其他主题，再从主题文件夹删除 `neo-amber.css` 和 `neo-amber` 文件夹，重启 Typora。

## 扩展示例

在 Typora 打开 [Extensions.md](docs/Extensions.md)，保留旁边的 `preview.png` 以测试相对路径图片。运行开发服务器后也可打开 [扩展预览](http://127.0.0.1:5173/extensions)。

- 在偏好设置的 Markdown 页面按需启用内联公式、上下标、高亮、GitHub 风格警告框、图表、LaTeX 分隔符和 math 代码块，按应用提示重启。
- 示例包含五种警告框、行内与块级公式、Mermaid、序列图、流程图、脚注和长代码行。预览使用 KaTeX、Mermaid 和 flowchart.js，序列图只演示基本消息语法。实际渲染以 Typora 为准。
- 预览在扩展示例中显示行号。Typora 的行号、换行、缩进、智能标点、图片路径和上传行为由应用设置控制。主题不会更改这些偏好或上传图片。

## 开发与定制

使用 Node.js 24 和 pnpm，在仓库根目录运行以下命令。

```sh
pnpm install --frozen-lockfile
pnpm build
```

运行 `pnpm dev` 后，打开 [本地预览](http://127.0.0.1:5173/)。修改 `src/` 下的样式时，页面会自动更新并保留滚动位置。修改 `docs/*.md` 时会重新加载示例。浏览器模拟了文件树、大纲和任务列表，最终显示以 Typora 为准。侧栏样式位于 [src/sidebar.css](src/sidebar.css)。

如果只需要监听构建，可运行 `pnpm watch`。tsdown 从 [src/neo-amber.css](src/neo-amber.css) 读取样式，生成 [主题 CSS](dist/neo-amber.css) 和可选字体目录。

- 在 [src/base.css](src/base.css) 的 `:root` 中调整配色、圆角、字重和阴影。
- 在 [src/tasks.css](src/tasks.css) 中调整复选框、完成状态和嵌套缩进。

将构建后的 CSS 复制到主题文件夹，重启 Typora 并打开示例文档。分别勾选和取消勾选父子任务，缩窄窗口检查换行对齐，再导出 HTML 和 PDF 核对勾选状态。提交修改时请一并提交重新构建的 CSS。
