# Services Amzil — Design Language

Read this before touching any screen. Every page in this repo follows it. If a new screen needs something this file does not cover, extend this file first, then build.

## Genre: Quiet

Amzil is a private car concierge: a client picks a job (visite technique, battery, brakes…), a driver collects the car, and the client follows the mission until the keys come back. The core loop is **book, then trust**. That is a utility loop, so the app is **Quiet**: a neutral paper canvas, one brand accent, typography carrying the hierarchy, and nothing decorative competing with the client's car.

What this rules out (all present in the old build, all removed):

- The dark cinematic hero with floating orbs, motes, light streaks, film grain and parallax.
- Three competing palettes (navy/sand/brass on Services, slate/blue on the mission pages, emerald accents everywhere).
- Two type families (Fraunces + Plus Jakarta Sans on one page, Inter on the others).
- Ripple effects, scale-on-press on every card, gradient buttons.

## Signature moment: « Le fil de mission »

One piece of high craft worth a screenshot: the live mission thread on `suivi.html`.

- A vertical rail where the **completed part is drawn in the accent** and the remaining part stays a hairline, so progress reads at a glance without a number.
- Past steps: small ink checkmark, time in tabular figures in a fixed left column.
- Current step: accent ring with a slow, settled breathing halo (2.4s, ease-out, no bounce), plus an **« En direct »** pill.
- Future steps: hollow dot, muted copy.

The same thread is echoed in miniature as the **live status pill** (`.live-pill`) on Services and Missions: a dot, the current step, and the ETA. Tapping it always opens the full thread.

## Color tokens

One brand accent. Status colors exist only to say *ok / watch out / broken*, never to decorate.

| Token | Value | Use |
|---|---|---|
| `--paper` | `#F5F3EF` | App canvas |
| `--surface` | `#FFFFFF` | Cards, sheets, tab bar |
| `--well` | `#EFECE6` | Inset areas inside a card (stats, chips) |
| `--line` | `#E4E0D9` | Hairlines and borders, 1px only |
| `--ink` | `#14171D` | Primary text, primary button |
| `--ink-2` | `#5A5F69` | Secondary text |
| `--ink-3` | `#6E737C` | Labels and meta (still AA on white) |
| `--accent` | `#7D5F26` | **Laiton** — the only brand color: selection, live state, active tab, links, the fil |
| `--accent-soft` | `#F3ECDF` | Background behind accent content |
| `--ok` / `--ok-soft` | `#2D7A4F` / `#E8F2EC` | Status: conforme, réglé, validé |
| `--warn` / `--warn-soft` | `#A35A00` / `#FBF0E1` | Status: observation, défaut mineur |
| `--danger` / `--danger-soft` | `#B3261E` / `#FBE9E7` | Errors and offline only |

Rules:

- The accent never fills large areas. The primary button is **ink**, not accent, so the accent stays rare enough to mean "this is the thing that is live or chosen."
- No gradients, no glows, no glass blur except the 1 layer behind sticky bars.
- Every text pairing above passes WCAG AA (≥ 4.5:1) on `--surface`.

## Typography

One family: **Plus Jakarta Sans** (400, 500, 600, 700). Numbers that change or line up (times, prices, km) use tabular figures (`.tnum`).

The Tailwind config in `theme.js` **replaces** the default size scale, so only these exist:

| Class | Size / line | Weight | Use |
|---|---|---|---|
| `text-display` | 32 / 36 | 600 | One per screen at most: the screen's answer (headline, price paid) |
| `text-title` | 22 / 28 | 600 | Screen title |
| `text-head` | 16 / 22 | 600 | Card title, list primary |
| `text-body` | 14 / 20 | 400–600 | Body, buttons |
| `text-small` | 13 / 18 | 400–500 | Supporting copy |
| `text-caption` | 12 / 16 | 400–500 | Meta, timestamps |
| `text-label` | 11 / 16, +0.08em, uppercase | 600 | Eyebrow labels above values |

Hierarchy comes from size and weight first, then from `--ink` → `--ink-2` → `--ink-3`. Never from color.

## Icons

One library: **Material Symbols Outlined**, weight 400, optical size 24, unfilled. `.ms-fill` is allowed only on small status glyphs (check, verified). Sizes: 18px inline, 22px in the tab bar and icon buttons.

## Spacing, radius, elevation

- Spacing: 4px base (Tailwind default scale). Screen gutter 20px (`px-5`), gap between cards 12px (`space-y-3`), inside cards 16px (`p-4`).
- Radius (replaced Tailwind scale): `rounded-sm` 8px (chips, plate, small wells), `rounded` / `rounded-md` 12px (buttons, inner wells, list rows), `rounded-lg` 16px (cards, sheets), `rounded-full` (pills, avatars, icon buttons).
- Elevation: cards are flat with a 1px `--line` border. Only sticky bars and the bottom sheet over the map get a shadow (`--shadow-bar`).
- Touch targets: 44px minimum, always.

## Motion

- One easing for everything: `cubic-bezier(0.2, 0, 0, 1)` (settled, no overshoot).
- Durations: 120ms for press feedback, 200ms for state changes, 320ms for things entering the screen.
- Press feedback is a background change, not a scale bounce.
- The only looping animation in the app is the live halo on the current step of the fil. Everything else is still.
- `prefers-reduced-motion` turns all of it off.

## Voice and tone

A discreet concierge who has your keys. French, *vous*, short, calm, specific. Say what is happening to the car and what the client needs to do, nothing else.

- Specific over generic: « Youssef est sur le Bd Zerktouni, arrivée au centre vers 15:56 » not « Mission en cours ».
- Reassure with facts, not adjectives: « Assuré AXA jusqu'à ce que les clés vous reviennent » not « Sécurité maximale ».
- Buttons say what happens next: « Envoyer la demande sur WhatsApp », « J'ai bien récupéré ma voiture ». Never « Valider », « Soumettre », « OK ».
- No exclamation marks except in the completion state. No emoji.

## Edge states

Every screen designs these with the same care as the main state:

- **Empty** (`.empty`): one line that says why it is empty, one that says what to do, one button. Missions: « Aucune voiture en route. Choisissez une mission, on passe la prendre. » (Preview with `missions.html?vide=1`.)
- **Loading** (`.skeleton`): grey blocks in the exact shape of the content, with a slow shimmer. Never a spinner. Missions renders its card from saved booking data and shows the skeleton until it does.
- **Error / offline** (`.banner-offline`, injected by `ux.js`): « Hors ligne. On garde la mission à jour, elle se rafraîchit dès le retour du réseau. »
- **Completion** (`.done`): the one place the voice warms up. Restitution after confirming receipt: « C'est rendu. » with the key facts of the mission and a 5-point rating.

## Widget and notification first

Amzil is recurring (vignette, visite technique every year), so the glanceable layer matters more than settings.

Lock-screen / home-screen summary (Live Activity style), one line each:

1. **Mission en cours** — step name · ETA. Example: « Contrôle technique · retour 17:15 ».
2. **Prochaine échéance** — what expires and in how many days. Example: « Vignette · 12 jours ».

Notification triggers (sent on WhatsApp today, push later), written as the concierge would say them:

| Trigger | Message |
|---|---|
| Driver 10 min away | « Youssef arrive dans 10 min. Préparez les clés et la carte grise. » |
| État des lieux sent | « État des lieux de votre Duster : 18 points vérifiés, 2 remarques notées. » |
| Contrôle passed | « Visite technique validée. Vignette posée, valable un an. » |
| Car returned | « Votre Duster est garé devant chez vous. Clés remises à 17:15. » |
| Échéance in 30 days | « Votre vignette expire le 31 janvier. On s'en occupe ? » |

## Forms

Fields are `.field` > `.field-label` + `.input` + `.field-error`. Inputs are 48px tall with 16px text (stops iOS zoom), a 1px `--line` border and an accent focus ring. Choices with fewer than four options are `.chip` buttons, not selects. Errors appear under the field only after the client tries to send, in `--danger`, worded as the question the driver would ask (« Où la voiture est-elle garée ? »), and clear as soon as the field is fixed.

## Pilot mode (current)

The pilot is WhatsApp-first with no backend:

- `mission.html` is the booking form. Sending builds one complete WhatsApp message to Amzil and stores the request and the client's details in `localStorage` on their phone.
- `missions.html` lists the client's own requests as « En attente de confirmation », with « Relancer » and « Annuler » (both go through WhatsApp).
- `suivi.html`, `etat-des-lieux.html` and `restitution.html` are design references with demo data. Nothing in the pilot links to them. They come back once missions can be updated from Amzil's side.
- Contact numbers live only in `CONFIG` at the top of `ux.js`. Links use `data-contact="tel"` or `data-contact="wa"`.

## Files

- `theme.js` — the Tailwind config (locked scales). Loaded right after the Tailwind CDN script on every page.
- `amzil.css` — tokens as CSS variables plus the shared components (`.card`, `.btn`, `.tabbar`, `.fil`, `.live-pill`, `.plate`, `.skeleton`, `.empty`, `.toast`…).
- `ux.js` — toast, booking storage, offline banner.

Do not add page-level `<style>` blocks that introduce new colors, fonts or radii. If a page needs a new component, add it to `amzil.css` and document it here.
