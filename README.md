# False Tokens

**A Figma plugin that finds elements in your design using raw values instead of design tokens, and helps you fix them — or bulk-swap tokens across your file.**

Available on the [Figma Community](https://www.figma.com/community/plugin/1526224395293662746/false-tokens).

---

## What it does

False Tokens scans your Figma file and surfaces every element that has a hardcoded color or text style — things that *look* tokenized but aren't actually connected to a variable or style. Then it lets you **fix them** with one click, or **bulk-swap** tokens across your entire scope. Think of it as a lint check + migration tool for your design system hygiene.

---

## Features

### Audit tab — find and fix issues
- **Scoped scanning** — scan the entire current page, a selected frame, component, group, or individual element
- **Color + text modes** — switch between auditing color tokens and text styles
- **Hidden layer control** — choose whether to include or skip hidden/invisible elements
- **Click to navigate** — click any result to jump directly to the offending layer in your canvas, across pages
- **One-click fix** — click the **Fix** button on any result to open an overlay showing compatible tokens, then apply the replacement instantly
- **Auto-detects fixes** — if you fix an issue manually and click the result again, the plugin recognizes it's been resolved and celebrates
- **Performance safe** — processes up to 10,000 nodes with a breadth-first traversal, skipping hidden subtrees for speed

### Swap tab — bulk token migration
- **Token browser** — browse all local paint styles, text styles, effect styles, and Figma variables (color, sizing, string, boolean)
- **Scope-aware source list** — shows only tokens actually used in the current scope, with usage counts
- **Search & filter** — filter tokens by name or category (All, Color, Text, Sizing, Effects)
- **Bulk replace** — select a source token and a target token, then replace every usage in your scope with one click
- **Replace confirmation** — shows success/failure counts after each replacement

---

## How to use

### Audit
1. Open the plugin from **Plugins → False Tokens**
2. Optionally select a frame, component, or group to narrow the scan scope (defaults to the full page)
3. Choose a scan mode: **Color** or **Text**
4. Toggle **Include hidden layers** if needed
5. Hit **Scan** — results appear as a list with the layer name, hierarchy path, and the raw value used
6. Click any result to select and zoom to that layer in the canvas, or click **Fix** to apply a token directly

### Swap
1. Open the **Swap** tab
2. The plugin automatically discovers all tokens in your file and filters to those in use
3. Select a **source** token (the one to replace)
4. Select a **target** token (the replacement)
5. Click **Replace** — every usage of the source token in your current scope is updated

---

## Scan scope

The plugin automatically detects your selection:

| Selection | Scope |
|---|---|
| Nothing selected | Entire current page |
| Frame / Component / Instance / Group / Section | That container and all its children |
| Any other element | That single element |
| Multiple elements | All selected elements |

---

## What counts as a token?

The plugin considers a value tokenized if:

- **Color** — the fill or stroke has a bound Figma variable (`boundVariables.color` / `boundVariables.opacity`) OR is linked to a published/local color style (`fillStyleId` / `strokeStyleId`)
- **Text** — the text layer is linked to a text style (`textStyleId`)
- **Effects** — the effect is linked to an effect style (`effectStyleId`)

Raw hex values, manually typed colors, and unstyled text or effects are all flagged.

---

## Project structure

```
false-tokens/
├── code.js       # Plugin logic — scanning, traversal, token discovery, bulk replacement
├── ui.html       # Plugin UI — tabbed interface, controls, animations, fix overlay
└── manifest.json # Figma plugin manifest
```

---

## Local development

1. Clone this repository
2. In Figma desktop, go to **Plugins → Development → Import plugin from manifest**
3. Select the `manifest.json` file from this repo
4. The plugin will appear under your development plugins

No build step required — the plugin runs directly from `code.js` and `ui.html`.

---

## Limitations

- Scans up to **10,000 nodes** per run; usage scanning up to **20,000 nodes**. For very large files, consider scanning specific frames rather than the full page.
- Only detects **solid** fills and strokes. Gradients, images, and other paint types are not flagged.
- Mixed-format text layers (with multiple styles applied) are detected at the node level.
- Variable loading is asynchronous and may arrive slightly after style tokens.

---

## Author

Name: Bitta Singha
- Linkedin: www.linkedin.com/in/bitta-singha-97a22a1b6
- Instagram: [@bitta.ux](https://instagram.com/bitta.ux)

---

## License

MIT
