# DESIGN.md — Agung Jaya Aluminium

## Identity & Voice
- Brand: Agung Jaya Aluminium (bengkel fabrikasi & pemasangan kusen, pintu, jendela, partisi kaca, kitchen set aluminium — Jl. Pondok Bambu Batas No. 7, Jakarta Timur; melayani Jabodetabek).
- Character: Bengkel langsung yang jujur, rapi, dan kokoh. Bahasa Indonesia lugas dan faktual, tanpa buzzword pemasaran dan tanpa em dash.
- Dial: ENERGY 2 / RHYTHM 2 / MOTION 2
- Identity motif: Garis pembatas 1px yang bersih, sudut tegas (`rounded-lg` / `rounded-xl`), fotografi asli bengkel & hasil pasang, dan aksen kuning spanduk dipakai terukur.

## Color Palette (Biru & Kuning + Netral)
Active palette: strictly 2 brand hex colors ONLY (`#172554` and `#FBBF24`) + neutrals.

### Core Brand & Accent
- Brand Blue (unified across footer, `primary` token, light headings, and light-mode buttons/badges): `#172554` (hover `#172554/90`, active `#172554/80`)
- Brand Yellow (exact yellow from the shop logo & WhatsApp CTA button, `secondary` token, yellow CTAs, dark-mode buttons/highlights, and mixed-heading highlight spans): `#FBBF24` (hover `#FBBF24/90`, active `#FBBF24/80`). Always lock all yellow fills, hovers, dark-mode highlights, and mixed-heading accent spans strictly to `#FBBF24` without substituting darker or alternate amber shades.
- Photographic Scrim: `#091224` (multi-stop vertical gradient on hero photo for >= 9.3:1 worst-case text contrast).

### Neutrals
- Light mode: body `#FFFFFF`, surface `#FFFFFF`, border `#E2E8F0` (`slate-200`), heading `#172554`, body text `#374151` (`10.31:1`), placeholder media `#E5E5E5`.
- Dark mode: body `#030712`, surface `#111827`, border `#1E293B` (`slate-800`), heading `#FFFFFF` (`20.13:1`), body text `#D1D5DB` (`13.66:1`), placeholder media `#1E293B`.

## Typography (`Urbanist`)
Self-hosted variable Latin `.woff2` (`/fonts/urbanist-latin.woff2`, weights 100–900, `font-display: swap`).

| Role | Mobile (`<640px`) | Tablet (`640–1023px`) | Desktop (`>=1024px`) | Weight | Line-height | Tracking | Class |
|---|---|---|---|---|---|---|---|
| H1 (Hero) | `32px` | `44px` | `56px` | `600` | `1.08` | `-0.02em` | `text-[clamp(2rem,3.8vw+0.9rem,3.5rem)] leading-[1.08] font-semibold tracking-[-0.02em]` |
| H2 (Section) | `26px` | `32px` | `40px` | `600` | `1.18` | `-0.015em` | `text-[clamp(1.625rem,2.2vw+0.9rem,2.5rem)] leading-[1.18] font-semibold tracking-[-0.015em]` |
| H3 (Card / Item) | `18px` | `20px` | `22px` | `600` | `1.3` | `-0.01em` | `text-lg sm:text-xl lg:text-[1.375rem] leading-[1.3] font-semibold tracking-[-0.01em]` |
| Stat Number | `22px` | `24px` | `28px` | `700` | `1.15` | `-0.02em` | `text-[1.375rem] sm:text-2xl lg:text-[1.75rem] leading-[1.15] font-bold tracking-[-0.02em] tabular-nums` |
| Lead / Subjudul | `16px` | `16px` | `18px` | `400` | `1.6` | `0` | `text-base lg:text-lg leading-relaxed` (`max-w-2xl`) |
| Body | `15px` | `16px` | `16px` | `400` | `1.6` | `0` | `text-[0.9375rem] sm:text-base leading-relaxed` |
| Small / Caption | `14px` | `14px` | `14px` | `400`–`500` | `1.5` | `0` | `text-sm leading-normal` (minimum 14px) |
| Button / Nav / Badge | `15px` | `15px` | `15px` | `600`–`700` | `1` | `0` | `text-[0.9375rem] leading-none font-semibold` |

## Spacing Baseline (4px / 8px Scale)
- Container (`max-w-7xl` / `1280px`): `px-5 sm:px-8 lg:px-10` (`20px / 32px / 40px`)
- Standard section vertical padding: `py-8 sm:py-10 lg:py-12` (`32px / 40px / 48px`)
- Compact bar vertical padding: `py-5 sm:py-6` (`20px / 24px`)
- H2 to intro paragraph: `mt-3 sm:mt-4` (`12px / 16px`)
- Section header to content/grid: `mt-8 lg:mt-10` (`32px / 40px`)
- Grid to bottom CTA: `mt-8 lg:mt-10` (`32px / 40px`)
- 4-column card grid gap: `gap-4 lg:gap-5` (`16px / 20px`)
- 2–3 column grid gap: `gap-4 sm:gap-5 lg:gap-6` (`16px / 20px / 24px`)
- Card / accordion / modal inner padding: `p-5 sm:p-6` (`20px / 24px`)
- Adjacent button gap: `gap-3` (`12px`)
- Tap targets: `min-h-[48px]` for CTA buttons, `min-h-[44px]` for links & icon controls

## Radius, Borders & Motion
- Media / content cards: `rounded-xl` (`12px`)
- Hero rectangular CTAs: `rounded-lg` (`8px`)
- Reference pill CTAs & card overlay pills: `rounded-full`
- Structural dividers: `1px` `border-slate-200 dark:border-slate-800`
- Motion: hover/active transitions + purposeful one-shot scroll counter/reveal; all non-essential motion disabled under `prefers-reduced-motion: reduce`.
