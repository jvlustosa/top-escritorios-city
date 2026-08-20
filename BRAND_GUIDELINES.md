# Top Escritórios de Advocacia — Brand Guidelines

## Brand Name
- Domain/Logo: top.escritorio.ai
- Stylized: top (chrome gradient) + .escritorio (#6b6b78) + .ai (#9a9aa6)
- Full descriptive: Ranking dos Escritórios Mais Digitais do Brasil

## Positioning

The product is a **ranking backed by verified financial data**. Every visual
decision answers to one question: does this make the data feel more trustworthy,
or does it just make the page busier? Decoration that does not reinforce
credibility does not ship.

## Typography
- Primary font: Söhne (ChatGPT's font)
- Fallback: -apple-system, BlinkMacSystemFont, Helvetica Neue, Arial, sans-serif
- Headings: weight 600, `letter-spacing: -0.017em`
- Body: weight 400
- Numerals: always `tabular-nums` — ranks and figures must not jitter
- Scale (CSS vars in `globals.css`): `--step--2` 11px → `--step-4` 44px
- No decorative or display fonts

## Color Palette

Near-monochrome base. Chroma is allowed **only** in the background layer and in
two reserved semantic roles.

| Token | Value | Use |
|-------|-------|-----|
| `ink-950` | `#000000` | Page ground |
| `ink-900` | `#050507` | Alternating sections, panels |
| `ink-850` | `#0a0a0d` | Cards |
| `ink-800` → `ink-600` | `#101014` → `#26262f` | Raised surfaces |
| `line` | `#1e1e26` | Default hairline |
| `line-strong` | `#2e2e3a` | Hover / active hairline |
| `chrome` | `#ffffff` → `#c9d2dd` → `#7d8794` | Metallic gradient (see below) |
| `ice` | `#a8c6ff` | Focus ring, ambient light, spotlight |
| `violet` | `#9d8cff` | Aurora only |
| emerald-400/500 | — | **Reserved: verified** |
| amber-400/500 | — | **Reserved: Plus** |

Text ramp: `#ffffff` → `#c4c4cc` → `#9a9aa6` → `#8b8b96` → `#6b6b78` → `#5a5a66`.

Never use emerald or amber decoratively. Seeing green must always mean
"verified by Asaas".

## Design Principles

- **Depth over ornament** — layers separate through hairlines, blur and light,
  not through drop shadows on everything.
- **One hero effect per view** — chrome text, an aurora, or a shimmer border.
  Two competing effects read as a template, not a product.
- **Motion explains, never entertains** — a transition should tell you where
  something came from or that a value is being computed.
- **Radius is functional** — 4/6/10/14/20/28px scale; larger radius = more
  elevated surface.
- **Grain on every large dark gradient** — kills banding (`.grain`).

## Signature Treatments

| Treatment | Class / component | Reserved for |
|-----------|-------------------|--------------|
| Metallic text | `.text-chrome` | Wordmark, top-3 ranks, headline figures |
| Frosted panel | `.glass`, `.glass-strong` | Anything floating over the 3D scene |
| Ambient colour field | `<Aurora />` | Hero and footer backgrounds only |
| Drifting dust | `<Particles />` | Loading screen and hero, never over WebGL |
| Cursor light pool | `<SpotlightCard />` | Cards that are clickable or carry proof |
| Rotating hairline | `<ShimmerBorder />` | At most one element per view |
| Blur-in reveal | `<BlurText />`, `<Reveal />` | Headings and section entry |
| Magnetic hover | `<Magnetic />` | Primary CTAs only |

## Motion

- Standard easing: `cubic-bezier(0.16, 1, 0.3, 1)` (`ease-out-expo`)
- Panels and modals: spring, `stiffness 300–320`, `damping 30–36`
- Entry duration: 450–650ms. Hover feedback: 200ms.
- Stagger: 45–70ms per unit, capped so long lists never feel slow
- **`prefers-reduced-motion` is non-negotiable.** `globals.css` collapses every
  animation, and each bit checks `useReducedMotion()` to fall back to a static
  render. New components must do the same.

### Animation runtime

The app loads framer-motion through `<MotionProvider>` (root layout) using
`LazyMotion` with the `domAnimation` feature set and `strict` enabled.

- Always import `m`, never `motion`. `strict` makes `motion.*` throw at runtime.
- **Layout animations are unavailable** (`layout`, `layoutId`). Sliding
  indicators are built from equal-width columns plus a percentage `x` transform,
  as in the time-of-day segmented control.
- Dropping the full `motion` bundle for `domAnimation` costs roughly 20-25kB of
  First Load JS per route. Do not reintroduce it for a single effect.

## UI Components

- **Primary button**: `bg-white text-black`, `rounded-md`, sheen sweep on hover,
  lifts 1px. **Secondary**: `border-line`, transparent fill.
- **Cards**: `bg-white/[0.02]` + `border-line` + `rounded-lg`; wrap in
  `SpotlightCard` when interactive.
- **Badges**: `bg-<hue>/10` + `border-<hue>/25` + `rounded-full`.
- **Inputs**: `bg-ink-850`, `border-line`, focus uses the global `ice` ring.
- **Focus**: one global `:focus-visible` ring. Never remove it.

## 3D City

- Buildings: grayscale `#1a1a1a` → `#6a6a6a`
- Verified buildings: chrome gradient, `#ffffff` cap, ice-tinted bloom
- Windows: white emissive
- Fog: black, for depth
- The scene owns its surface: no DOM particles or aurora on top of the canvas

## Page Anatomy (home)

The 3D city is the differentiator, so it owns the first screen. Everything that
makes the product legible lives below it:

1. Hero at `100svh`. Desktop renders the city with floating chrome; phones get a
   typographic hero instead (no WebGL) plus the desktop-only notice.
2. Sticky nav fades in only after the hero is 75% scrolled past
3. Stats strip, every figure derived from the office list
4. Ranking verificado (Top 10, expandable)
5. Como funciona (three verification steps)
6. CTA de registro
7. `<SiteFooter />`

Hero-scoped overlays (hint, ghost building, social proof, scroll cue) are
`absolute` inside the hero, never `fixed` - a fixed badge trailing the whole
page reads as an ad.

## Page Anatomy (office profile)

A firm profile is a **website**, not a link list. Required order:

1. Sticky glass nav with a live contact CTA
2. Hero: identity mark, name, positioning line, primary + secondary CTA
3. Credibility strip (4 figures, animated count-up)
4. Sobre
5. Áreas de atuação (cards with icons, not chips)
6. Presença na cidade (tier visualisation)
7. Verification proof, or the upgrade comparison when unverified
8. Localização (map + city panel)
9. Canais de atendimento (labelled cards, not bare icons)
10. Footer with the platform disclaimer

## Copy

- All user-facing strings in **pt-BR**, correctly accented
- Code and comments in English
- Never imply the platform gives legal advice; the footer disclaimer is required
- Only public columns render on public pages. `email`, `oab_number`, `address`
  and `revenue` are member-gated and must never reach an unauthenticated view.

## Spacing
- Base: 4px grid
- Section rhythm: `py-16` mobile, `py-20` desktop
- Content width: `max-w-5xl` for pages, `max-w-[520px]` for the sidebar
- Element gaps: 8px / 12px / 24px
