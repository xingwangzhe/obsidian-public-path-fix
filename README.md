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

