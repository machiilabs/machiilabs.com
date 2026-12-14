# Mach II Labs brand mark

**Official logo:** ascent chevron over horizon bar — no container squircle.

Hand-traced from concept 3 via `scripts/trace-logo-mark.html`, then locked as SVG.

## Primary asset

[`/logo-mark.svg`](/logo-mark.svg) — official mark

## Files to share

Previews and downloads: `https://machiilabs.com/brand`. Each file is also there as a 4096-pixel-wide `.png` with the same name.

Transparent backgrounds, cropped to the edges (add your own clear space). The lettering is outlined, so no font is needed.

| File | Address | Use |
|------|---------|-----|
| [`mach-ii-labs-logo-light-background.svg`](mach-ii-labs-logo-light-background.svg) | `https://machiilabs.com/brand/mach-ii-labs-logo-light-background.svg` | Full logo, near-black “Mach II” (`#1a1a1a`), as on the home page |
| [`mach-ii-labs-logo-dark-background.svg`](mach-ii-labs-logo-dark-background.svg) | `https://machiilabs.com/brand/mach-ii-labs-logo-dark-background.svg` | Full logo, Snow “Mach II” |
| [`mach-ii-labs-mark.svg`](mach-ii-labs-mark.svg) | `https://machiilabs.com/brand/mach-ii-labs-mark.svg` | Mark only, any background |

Opened in a browser tab, the dark-background address shows the logo on an Ink page ([`on-dark.html`](on-dark.html), set up in `next.config.ts`); embeds get the transparent SVG. Add `?download=1` to the address to skip that page.

These addresses are public: keep the filenames, and replace a file's contents if the logo changes.

Also: [`/favicon.svg`](/favicon.svg), [`/logo-stacked.svg`](/logo-stacked.svg) (same as the dark-background logo), [`/logo.svg`](/logo.svg) (horizontal lockup; its lettering is live text, so it needs Inter installed)

Brand sheet (SVG): [`/brand/machii-brand-layout.svg`](/brand/machii-brand-layout.svg)

Site chrome: [`MachiiLogo`](../../src/components/machii-logo.tsx) → `/logo-mark.svg`  
Home hero uses `wordmarkLayout="stacked"`.

## Primary lockup (stacked)

1. **Mach II** (Snow on dark, `#1a1a1a` on light, Inter Extra Bold) — baseline on the **chevron foot** (just above the bar)
2. **LABS** (Horizon `#3d6f9a`, Inter Bold Italic, tracked caps) — starts flush at the **original bar’s right edge**, left-aligned with Mach II; same color as the bar extension
3. **Bar extension** — solid **Horizon** `#3d6f9a` continues after LABS to Mach II’s right edge
4. Tip of the chevron rises above Mach II; no extra gap between mark bar and wordmark

## Colors

| Token | Hex | Role |
|-------|-----|------|
| Afterburn | `#e8a045` | Chevron fill |
| Snow | `#eef2f7` | Primary wordmark (“Mach II”) on dark |
| Fog | `#9aa8bd` | Horizon bar gradient start; UI secondary text |
| Horizon | `#3d6f9a` | Horizon bar gradient end; LABS; solid lockup bar extension |
| Ink | `#070b12` | Page / chrome ground |

## Clear space / min size

- Clear space: about ¼ of mark width
- Mark: prefer **24×24+** px
- Stacked lockup: prefer **≥ 140px** wide

## Do / don’t

- **Do** use `/logo-mark.svg` as the company mark
- **Do** keep LABS in Horizon (same as bar extension), not Snow or Fog
- **Do** use solid Horizon for any bar extension past the mark
- **Don’t** put the mark back in a squircle / app-icon frame for the company logo
- **Don’t** use concept PNGs or `logo-mark.png` as production logos (reference only)

## Tracer (geometry source)

```bash
scripts/open-logo-mark-tracer.sh
```

Trace JSON: `scripts/references/logo-mark-trace.json`
