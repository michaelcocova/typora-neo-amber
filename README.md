# Neo Amber

**English** · [简体中文](README.zh.md)

Neo Amber is a light neobrutalist theme for Typora. Black text sits on a pale yellow page, with amber accents for headings, table headers, and checked tasks. The [Neobrutalism Amber](https://neobrutalism.dev/r/styling/amber.json) palette pairs with black outlines, 2px hard shadows, and 10px rounded corners.

![Neo Amber showing Chinese headings, a table, a quote, a code block, and a checklist](docs/preview.png)

[View the Markdown sample](docs/Amber.md) · The preview was rendered by the local preview server. System fonts may vary.

## Installation

Launch Typora once, then choose one method below. After installation, **quit and reopen Typora, then select Themes → Neo Amber**. On macOS, quit with `⌘ Q`.

### Quick install for macOS with the font

Paste the entire block into Terminal. It downloads the GitHub archive and extracts only the theme CSS, Baloo 2 Bold and its license from `dist`. Rerun to update the same files. The font stays in Typora’s theme folder and is not installed system-wide.

```sh
themes="$HOME/Library/Application Support/abnerworks.Typora/themes"
mkdir -p "$themes" && curl -fsSL --connect-timeout 15 --max-time 90 --retry 2 \
  https://codeload.github.com/michaelcocova/typora-neo-amber/tar.gz/refs/heads/main | \
  tar -xz -C "$themes" --strip-components=2 typora-neo-amber-main/dist/
```

### Install individual files including the font

Paste the entire block for your system into a terminal. It downloads the CSS, font and license from GitHub before installing them in your user account’s default theme folder. No administrator privileges or Node.js required. For custom paths or sandboxed installations, use the manual steps below.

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

### Manual installation

1. [Download the project ZIP](https://github.com/michaelcocova/typora-neo-amber/archive/refs/heads/main.zip), extract it and open `dist`.
2. In Typora, select **Preferences → Appearance → Open Theme Folder**. See [Typora’s illustrated guide](https://support.typora.io/About-Themes/).
3. Copy `neo-amber.css` and the `neo-amber` folder side by side as shown below. Restart Typora and select **Neo Amber**.

```text
themes/
├── neo-amber.css
└── neo-amber/
    ├── 700.woff2
    └── OFL.txt
```

For a single-file install, [download just the CSS](https://raw.githubusercontent.com/michaelcocova/typora-neo-amber/main/dist/neo-amber.css) into the theme folder. If the font file is missing, the stylesheet uses its embedded [Baloo 2](https://fontsource.org/fonts/baloo-2) Bold for Latin headings. Chinese text uses system fonts.

**To update**, back up any local edits and rerun the command. It replaces files with matching names. **To uninstall**, switch themes, remove `neo-amber.css` and the `neo-amber` folder from the theme folder, then restart Typora.

## Extended sample

Open [Extensions.md](docs/Extensions.md) in Typora alongside `preview.png` to test relative image paths. With the dev server running, open the [extended preview](http://127.0.0.1:5173/extensions).

- Enable inline math, subscript, superscript, highlighting, GitHub alerts, diagrams, LaTeX delimiters and math fences as needed under Markdown preferences. Restart Typora if prompted.
- Test five alert types, inline and display math, Mermaid, sequence diagrams, flowcharts, footnotes and long lines. The preview uses KaTeX, Mermaid and flowchart.js. Sequence diagrams demonstrate basic messages only. Check the final rendering in Typora.
- The extended preview shows line numbers. Typora controls numbering, wrapping, indentation, smart punctuation, image paths and uploads. The theme does not change preferences or upload images.

## Development and customization

With Node.js 24 and pnpm installed, run these commands from the repository root.

```sh
pnpm install --frozen-lockfile
pnpm build
```

Run `pnpm dev` and open the [local preview](http://127.0.0.1:5173/). Changes in `src/` update styles without resetting scroll position. Changes to `docs/*.md` reload the sample. The browser simulates the file tree, outline and tasks. Check the final result in Typora. Edit [src/sidebar.css](src/sidebar.css) for sidebar styles.

Use `pnpm watch` to rebuild without serving a preview. tsdown reads [src/neo-amber.css](src/neo-amber.css) and produces [dist/neo-amber.css](dist/neo-amber.css) and the optional font folder.

- Edit the `:root` variables in [src/base.css](src/base.css) to adjust colors, corner radii, font weights, and shadows.
- Edit [src/tasks.css](src/tasks.css) to customize checkboxes, completed tasks, and nested indentation.

Copy the built CSS into the theme folder, restart Typora, and open the sample. Check and uncheck parent and child tasks independently. Narrow the window to check wrapped lines, then export to HTML and PDF to verify checkbox states. Commit the rebuilt CSS alongside your source changes.
