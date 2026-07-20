# Public Path Fix

Obsidian plugin that resolves image path conflicts between SSG frameworks and Obsidian's vault root.

## Problem

SSG frameworks (Astro, Hugo, VitePress, etc.) map the `public/` directory to the site root `/`. So `![](/image/foo.png)` works on the built website. But in Obsidian, `/` means vault root — it looks under `[vault-root]/image/foo.png` instead of `[vault-root]/public/image/foo.png`, and the image fails to display.

## Solution

This plugin rewrites **all image paths starting with `/`** (single slash) by prepending the configured public directory prefix at render time:

```
![](/edgeone/screenshot.webp)  →  reads from public/edgeone/screenshot.webp in Obsidian
```

Your source files are never modified — only the display path is rewritten.

## Settings

| Setting | Default | Description |
|---------|---------|-------------|
| Public prefix | `public` | Directory name prepended to `/`-prefixed image paths |

## Compatibility

- Works in Reading View and Source Mode
- Supports all Obsidian-compatible image formats (PNG, JPEG, WebP, SVG, etc.)

## Manual installation

1. Download `main.js` and `manifest.json` from the [latest release](https://github.com/xingwangzhe/obsidian-public-path-fix/releases)
2. Copy them to your vault's `.obsidian/plugins/public-path-fix/`
3. Enable the plugin in Obsidian Settings → Community plugins

## Publish to Obsidian community store

To submit this plugin to the official Obsidian community plugin store:

1. Ensure your plugin follows the [Obsidian plugin guidelines](https://docs.obsidian.md/Plugins/Releasing/Submit+your+plugin)
2. Fork [obsidian-releases](https://github.com/obsidianmd/obsidian-releases) and edit `community-plugins.json`
3. Add an entry for this plugin:

```json
{
  "id": "public-path-fix",
  "name": "Public Path Fix",
  "author": "xingwangzhe",
  "description": "Fix image path mapping for SSG frameworks — rewrites /-prefixed image paths to use a configurable public directory prefix",
  "repo": "xingwangzhe/obsidian-public-path-fix"
}
```

4. Open a pull request with the changes to the obsidian-releases repository
5. The Obsidian team will review and approve the submission

After approval, the plugin will appear in Obsidian's community plugin browser.

