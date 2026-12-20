---
version: alpha
name: Keijo 1938 Archive
description: "A research archive for reconstructing 1938 Keijo (Gyeongseong). Warm archival paper, Korean serif headlines that read like a printed survey report, a sans interface, monospaced record numbers, one blueprint-blue accent for links and active states, and a vermilion seal reserved for finished buildings."
colors:
  primary: "#1F4E79"
  on-primary: "#FFFFFF"
  primary-tint: "#E3EAF1"
  seal: "#A8321D"
  on-seal: "#FFFFFF"
  pending: "#7A5300"
  pending-tint: "#F3E9D2"
  canvas: "#F6F2EA"
  surface: "#FCFAF6"
  sunken: "#ECE6DA"
  hairline: "#DCD3C2"
  ink: "#1F1B16"
  ink-display: "#14110D"
  ink-muted: "#5A5347"
  ink-subtle: "#6E6658"
typography:
  display:
    fontFamily: Noto Serif KR
    fontSize: 48px
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Noto Serif KR
    fontSize: 32px
    fontWeight: 700
    lineHeight: 1.3
  headline-md:
    fontFamily: Noto Serif KR
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.4
  body-lg:
    fontFamily: Noto Serif KR
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.75
  body-md:
    fontFamily: Noto Sans KR
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.65
  label-md:
    fontFamily: Noto Sans KR
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.4
  label-sm:
    fontFamily: Noto Sans KR
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0.04em
  record:
    fontFamily: IBM Plex Mono
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.5
rounded:
  none: 0px
  sm: 2px
  md: 4px
  full: 9999px
spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 20px
  lg: 32px
  xl: 56px
  section: 96px
  page-max: 1180px
  reading-max: 720px
motion:
  hover:
    duration: 120ms
    timingFunction: ease-out
components:
  top-nav:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.label-md}"
    height: 64px
  nav-link-active:
    textColor: "{colors.primary}"
    typography: "{typography.label-md}"
  hero:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-display}"
    typography: "{typography.display}"
    padding: 96px 0px 56px
  stat-figure:
    textColor: "{colors.ink-display}"
    typography: "{typography.headline-lg}"
  record-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    padding: 20px
  record-number:
    textColor: "{colors.ink-subtle}"
    typography: "{typography.record}"
  text-link:
    textColor: "{colors.primary}"
    typography: "{typography.body-md}"
  chip-filter:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    padding: 4px 12px
    height: 28px
  chip-filter-active:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    padding: 4px 12px
    height: 28px
  stamp-complete:
    backgroundColor: "{colors.seal}"
    textColor: "{colors.on-seal}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.sm}"
    padding: 2px 8px
  stamp-pending:
    backgroundColor: "{colors.pending-tint}"
    textColor: "{colors.pending}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.sm}"
    padding: 2px 8px
  search-input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    padding: 10px 14px
    height: 42px
  thumb-frame:
    backgroundColor: "{colors.sunken}"
    rounded: "{rounded.sm}"
  table-header:
    backgroundColor: "{colors.sunken}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.label-sm}"
  divider:
    backgroundColor: "{colors.hairline}"
    height: 1px
  footer:
    backgroundColor: "{colors.sunken}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.label-sm}"
    padding: 32px 0px
---

# Keijo 1938 Archive — DESIGN.md

Format: [google-labs-code/design.md](https://github.com/google-labs-code/design.md) (alpha).
Style direction: the editorial "printed manual" family in [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md)
(near-white paper, serif headlines, one accent, flat controls), adapted to a Korean archival survey. No tokens or text were copied from those files.

## Overview

The site is a reading room for the sources behind a 1938 Keijo reconstruction: design drawings, glass-plate photographs,
postcards, maps and papers, and the buildings modeled from them. It should feel like a bound survey report
(실측조사보고서) kept in an archive — calm, typographic, precise — rather than a product landing page.
Content is the hero: record numbers, years, institutions and thumbnails. Decoration is limited to hairlines and two kinds of stamps.

## Colors

- **Canvas (#F6F2EA):** warm archival paper. The whole site sits on it; cards lift slightly to **Surface (#FCFAF6)**.
- **Sunken (#ECE6DA) / Hairline (#DCD3C2):** table headers, thumbnail wells, footer, and every divider.
- **Ink (#1F1B16):** body text. **Ink Display (#14110D)** for headlines. **Ink Muted (#5A5347)** and **Ink Subtle (#6E6658)** for metadata and record numbers.
- **Primary — Blueprint Blue (#1F4E79):** the only interactive color: links, active nav, active filter chips, focus rings. Taken from cyanotype (청사진) drawings.
- **Seal — Vermilion (#A8321D):** used only for the "완성" stamp on finished buildings, like a red approval seal on a drawing.
- **Pending — Ochre (#7A5300 on #F3E9D2):** the "진행 중" stamp for unfinished buildings.

## Typography

- **Noto Serif KR** for display and headlines, and for long-form reading (building notes). It gives the printed-report voice.
- **Noto Sans KR** for the interface: navigation, tables, chips, card bodies, captions.
- **IBM Plex Mono** for record identifiers only (국가기록원 0000047421, 건판000010, 서2290, K38-001). Numbers must line up.
- Never set Korean text in all caps or with letter-spacing wider than 0.04em.

## Layout

- Content column max 1180px, reading column max 720px, centered with 20px side gutters on mobile.
- Spacing follows the 4/8 scale in the tokens. Sections are separated by 96px and a single hairline.
- Archive pages: a folder grid of record cards (auto-fill, min 260px). Folder detail: header with counts → filter chips → search → three lists (도면 / 사진 / 지도).
- Photos appear in a thumbnail grid (min 160px); drawings appear as a dense table because no image is shown for them.

## Elevation & Depth

Flat. No drop shadows. Depth comes from the paper/surface/sunken tonal steps and 1px hairline borders.
Hover on a card only darkens its border to Ink Subtle.

## Shapes

Small radii only: 2px for stamps and thumbnails, 4px for cards and inputs. Filter chips are the single pill shape.
Thumbnails keep their original aspect ratio inside a fixed square well, never cropped, because they are historical evidence.

## Motion & Micro-interaction

Only 120ms ease-out color and border transitions on hover and focus. No scroll animation, parallax or auto-playing carousels.

## Voice & Content Strategy

- Korean first, plain and factual, in the register of the project's own notes. Hanja and Japanese names stay as recorded.
- Every image carries its source line exactly as the license asks, e.g. "서울역사박물관 소장(유물번호 서2290) · 공공누리 제1유형".
- Distinguish evidence from estimate: say "추정" when a value is estimated.
- 국가기록원 drawings are listed with year, title and a link to the official viewer; their images are not republished.

## Components

- **top-nav**: site title in serif at left, three links (자료조사 아카이브 · 완성 건물 · 미완성 건물) at right; active link in Primary with a 2px underline.
- **hero**: display headline, one-paragraph lede in body-lg, then a row of **stat-figure** numbers (도면 · 사진 · 지도 · 건물).
- **record-card**: folder or building card — number + name, short description, counts in record type, optional stamp.
- **chip-filter / chip-filter-active**: source filters (전체 · 국가기록원 · 국립중앙박물관 · 서울역사박물관 · 지도).
- **stamp-complete / stamp-pending**: status labels on building cards.
- **search-input**: client-side filter over titles, years and record numbers.
- **thumb-frame**: square sunken well holding a contained thumbnail, caption under it.
- **table-header**: for drawing lists and the 188-building master table.

## Do's and Don'ts

- Do keep Blueprint Blue as the only color for things you can click.
- Do show the institution and record number with every item.
- Don't use the vermilion seal for anything except a finished building.
- Don't republish 국가기록원 drawing images or paper PDFs; link to the source instead.
- Don't add shadows, gradients or rounded corners above 4px (pills excepted).
- Do keep text contrast at WCAG AA or better on Canvas and Surface.
