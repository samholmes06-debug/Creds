# Product A hub: artwork hand-over pack

Everything here is measured from the live page, so it matches the HTML exactly. All names, figures and documents are placeholders.

| Folder / file | What it is |
|---|---|
| `design-guide.pdf` | Colours, fonts, text styles, button and card shapes, screen list (7 pages). Start here. |
| `screens/` | Every screen as 2× PNG, desktop (1440 px) and phone (390 px): sign-in, consent, hub (top, key figures, launch story, timeline, pack, pack viewer, references and Prescribing Information, footer). |
| `spec/layout-spec-desktop-1440px.csv`, `spec/layout-spec-mobile-390px.csv` | Every text and box: section, element, text, x, y, width, height (from the section's top-left), font, size, weight, line height, letter spacing, case, colour, background, corner radius, border, padding. Open in Excel or Google Sheets. |
| `assets/` | Logo (placeholder), section fold shape (SVG). |

## Rebuilding in Figma or InDesign
1. Make frames of 1440 px (desktop) and 390 px (phone) wide. Use the screens as a reference layer.
2. Set up the fonts and colours from the design guide.
3. Place each element using the CSV (x, y, w, h). Build one section at a time.
4. Large headings and numbers scale with screen width, so build only the two widths measured.

## Not included
- GSK font files: check the licence before sharing them.
- Native `.fig` or `.indd` files, which cannot be generated from here. Faster alternative: run the community Figma plugin html.to.design on `ProductA-Hub-demo.html` to get editable layers, then tidy.
- Pinned sections (key figures, timeline) are shown at several scroll positions; they animate as the page scrolls.
