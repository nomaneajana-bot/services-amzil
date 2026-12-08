# Services Amzil — Design Language

Read this before touching any screen. Every page in this repo follows it. If a new screen needs something this file does not cover, extend this file first, then build.

## Genre: Character, « Majorelle »

Amzil is a private car concierge: a client picks a job (visite technique, battery, brakes…), a driver collects the car, and the client follows the mission until the keys come back. The core loop is **book, then trust**.

The first locked version was Quiet (paper, brass, hairlines). noa's verdict on it, Dec 2026: boring. It read as a well-made form, not as a brand anyone would remember or forward. The bar is the Dr Noa app: one owned colour, real depth, drawn art, motion with a spring in it, and one moment people screenshot. So Amzil moves to **Character**: confident, warm, a bit playful, still premium because the colour is deep and the type is heavy, not cartoonish.

What this rules out:

- Flat white cards with a 1px border and nothing else (the Quiet build).
- Stock photos, emoji, generic icon-font icons for the services.
- The dark cinematic hero with orbs and film grain (the very first build).
- Any second brand colour. Majorelle and saffron are the whole palette; SOS red exists only for the emergency flow.

## Where the category looks the same (research, Dec 2026)

Amzil's clients already have these apps on their phone. In Morocco, inDrive is used by almost all ride-app users (96 % in a 2025 L'Économiste–Sunergia survey), Glovo leads delivery, and Yassir and Careem are the other names. Abroad, the car-care-at-your-door apps (Spiffy, Yoshi, Wrench) follow the same playbook. This is a read of their public store screenshots, not a pixel-level token extraction.

| App | Genre | What they share |
|---|---|---|
| inDrive | Quiet / map-first | Full-screen map, bottom sheet, lime accent on dark, rounded pill buttons |
| Glovo | Character-lite | Saturated yellow, cartoon illustrations, rounded category tiles |
| Yassir, Careem | Quiet / map-first | One saturated brand colour (purple, green), map, rounded cards, star ratings |
| Spiffy, Yoshi, Wrench | Quiet / friendly | Bright blue or orange, rounded white cards, van or mascot illustrations, chat bubbles |

**The sameness:** every one of them is map-first, uses one loud saturated colour, rounded pill buttons, white rounded cards with icon tiles, stock-style illustrations and anonymous drivers with star ratings. They feel like logistics: a dot moving on a map.

**The gap Amzil takes:** none of them feels Moroccan or feels like handing your keys to someone you trust. Amzil owns **Majorelle blue** (the Marrakech garden blue every Moroccan knows), the **zellige star** as texture, the **saffron sun**, the **licence plate** and the **key**. No map on the main path, no cartoon mascot: the hero of every screen is *your* car.

## Identity

- **Wordmark: a Moroccan plate.** `AMZIL | أ`, white plate with a heavy ink outline and a hard 3px drop, the Arabic letter on a Majorelle block (`.mark`).
- **The car.** One drawn compact car (side view, white body, Majorelle livery stripe, saffron headlight) from `art.js`. It drives into the hero, sits on the road of every mission ticket, sleeps in the empty state, and stands above the client's plate on Compte.
- **Majorelle + zellige.** Hero panels are Majorelle blue with a faint zellige star pattern (`--zellige`) and a saffron sun rising behind the car.
- **The plate is the client's identity.** Typed plates render live as a 3D plate (`.plate3d`) on the form and on Compte.
- **Drawn icons, not an icon font, for services.** Six icons on a 48 grid in `art.js`: ink outline, Majorelle fill, one saffron detail each.
- **Chunky, pressable buttons.** Solid colour with a hard bottom edge (`0 4px 0` darker shade) that presses down on tap.
- **Sentence case everywhere.** No uppercase tracked eyebrows.

## Signature moments

1. **The arrival (home).** The car drives into the hero from the left with a slight overshoot, wheels spinning, lane marks sliding, then settles in front of the sun.
2. **The key handover (after sending).** Full-screen Majorelle. A key on an Amzil leather tag drops in and swings on its ring until it settles, with a burst of saffron, white and mint sparks. « Plus qu'un geste. » Then « Suivre ma mission ».
3. **The mission ticket (Missions).** Each request is a ticket: a night-blue top with a road, four stops (Envoyée, Confirmée, En route, Rendue) and the client's car parked at the current stop, idling. Below the perforation: service, price, when, where, car with its plate chip, and the next WhatsApp message from Amzil as a real chat bubble.
4. **The live plate (form).** The plate fills in as the client types, with a small bump on each keystroke and a gloss sweep.

## Services and the three flows (noa, Dec 2026)

Amzil is the **owner** of the business. Copy never presents him as the driver: drivers are « un chauffeur de l'équipe d'Amzil ».

The app offers what Amzil is sure about, each with the flow that fits how the need actually shows up:

| Service | Flow | What the client goes through |
|---|---|---|
| Batterie | **SOS** | The car won't start, right now. A small red « SOS » button sits in the top bar of every main screen (one tap from anywhere, without shouting over the page), and Batterie is also a normal tile.  The form asks what happens at the key (4 plain choices), the car (model, year, fuel if known), where it is (address and/or shared GPS position) and a name. No slot: « Dès que possible ». The message to Amzil opens with « SOS BATTERIE ». |
| Freins | **Devis** | Car model and year, front/back/don't know, what they notice, then where *and when*. Asking for a slot is the filter against people who only want a price: Amzil sends the price before coming, the client says yes, the driver comes at that slot. |
| Pare-brise | **Devis** | Same quote flow: impact / fissure / broken, the insurer (often pays), where and when. |
| Visite technique | **Visite** | Fixed price (350 MAD), where and when, done. |

Dropped from the app: wipers (sold in every parking lot in Morocco) and échéances as a service (the vignette reminder stays on Missions).

SOS and devis both tell the client to send a **photo of the carte grise** in WhatsApp right after the message: the surest way to buy the right part.

Mission tickets follow the flow: Visite « Envoyée → Confirmée → En route → Rendue », SOS « SOS envoyé → On vous répond → En route → Redémarrée », Devis « Envoyée → Prix envoyé → Prise en charge → Rendue ».

## Color tokens

| Token | Value | Use |
|---|---|---|
| `--brand` | `#2B3FE0` | **Majorelle.** Hero panels, selection rings, active tab, step numbers, links |
| `--brand-deep` | `#1B28A3` | Hard bottom edge under Majorelle buttons and panels |
| `--brand-tint` | `#E7EAFF` | Active tab background, selected icon disc |
| `--sun` | `#FFC83D` | **Saffron.** The main call to action, trust pills, the sun, current step, stamps |
| `--sun-deep` | `#D99A00` | Hard bottom edge under saffron buttons |
| `--sun-tint` | `#FFF3D1` | Selected time slot, pending status |
| `--ink` | `#0D1133` | Text, outlines, the booking dock, the ticket sky |
| `--ink-2` / `--ink-3` | `#4A4F6A` / `#636884` | Secondary text, labels |
| `--paper` | `#F3EFE6` | App canvas (warm sand) |
| `--well` | `#F7F4EE` | Inputs, info cells inside a card |
| `--line` | `#E6E0D2` | Input borders, ghost buttons |
| `--sos` / `--sos-deep` | `#C8262C` / `#8E1519` | **SOS only**: the top-bar SOS button, the SOS ribbon and « Dès que possible » banner. Never decorative |
| `--ok` / `--ok-tint` | `#0F8A5A` / `#DDF5EA` | Insurance and success notes, WhatsApp bubble family |
| `--danger` / `--danger-tint` | `#C42B30` / `#FDE6E6` | Errors only |

Rules:

- Saffron is the action colour: the one button that moves the client forward is saffron on ink or Majorelle. Majorelle is the brand surface.
- White text sits only on Majorelle or ink (both above 7:1). Ink text sits on saffron.
- Gradients only inside drawn art (car body, sun, plate gloss). UI surfaces are flat colour plus depth.

## Typography

One family: **Gabarito** (400–900), a heavy, friendly geometric grotesk that is not one of the defaults AI builders reach for. Headlines are 800–900 with tight tracking (-0.02 to -0.03em). Noto Kufi Arabic for Arabic letters on plates.

| Role | Size | Weight |
|---|---|---|
| Hero headline | 34 / 1.02 | 900 |
| Screen title | 28–30 | 800–900 |
| Section title | 22 | 800 |
| Card title, tile name | 17–19 | 800 |
| Body | 15 | 400–600 |
| Meta, labels | 12–13 | 700 |

## Icons

Services, slots and the key are drawn SVG from `art.js`. Interface glyphs (call, chevrons, tabs, status) use **Material Symbols Rounded**, filled when active, outlined when not.

## Shape, depth, spacing

- Radius: 12 (small chips), 16–18 (inputs, buttons, tiles inside cards), 22–24 (cards, tiles), 28–30 (hero, tickets). Pills are full.
- Depth: cards float on a soft two-layer shadow (`--lift-1`); hero, tickets and the dock use `--lift-2` or a coloured glow. Pressables have a hard bottom edge.
- Gutter 18px, gap 12px between tiles, 30px between sections. Touch targets 44px minimum (most are 52–54).

## Motion

- Two curves: `--spring` `cubic-bezier(.34,1.4,.5,1)` for things that land (tiles, ticks, slots, key, pills) and `--glide` `cubic-bezier(.22,1,.36,1)` for things that move (car, lanes, sheets).
- Entrances stagger 60ms per item. Selection lifts 3px and pops a check. Presses push the button down onto its edge.
- Looping motion is limited to things that are alive: the current step dot blinking, the car idling on its ticket, the live pill ping.
- `prefers-reduced-motion` turns every animation and transition off.

## Voice and tone

A discreet concierge who has your keys. French, *vous*, short, calm, specific. Say what is happening to the car and what the client needs to do, nothing else.

- Specific over generic: « Youssef est sur le Bd Zerktouni, arrivée au centre vers 15:56 » not « Mission en cours ».
- Reassure with facts, not adjectives: « Assuré AXA jusqu'à ce que les clés vous reviennent » not « Sécurité maximale ».
- Buttons say what happens next: « Envoyer la demande sur WhatsApp », « J'ai bien récupéré ma voiture ». Never « Valider », « Soumettre », « OK ».
- No emoji. Exclamation marks only in completion moments.

## Edge states

Every screen designs these with the same care as the main state:

- **Empty** (`.empty`): one line that says why it is empty, one that says what to do, one button. Missions: « Votre voiture se repose. Choisissez une mission, on passe la prendre là où elle est garée. », with the drawn car asleep on its line (Preview with `missions.html?vide=1`.)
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

### WhatsApp scripts for the pilot (Amzil sends these by hand)

During the pilot, WhatsApp *is* the notification layer. One message per step, first name, the car by name, one clear next action:

| Step | Message |
|---|---|
| Confirmée | « Bonjour Karim, c'est Amzil. C'est noté pour votre Peugeot 208, demain entre 12h et 16h. Le chauffeur vous écrit 15 minutes avant d'arriver. » |
| En route vers vous | « Youssef arrive dans 15 minutes. Gardez les clés et la carte grise à portée de main. » |
| Prise en charge | « Votre Peugeot est avec Youssef. Voici les photos de départ : carrosserie, jantes, compteur. » |
| Travail fait | « C'est fait : visite technique validée, vignette posée. Retour vers vous, arrivée vers 16h30. » |
| Rendue | « Votre Peugeot est garée devant chez vous, clés remises. Total : 350 MAD. Merci de votre confiance. » |

## Forms

Three numbered cards: « Vous et votre voiture », « Où est-elle garée ? », « Quand ? ». Inputs are 54px, 16px text (no iOS zoom), sand fill that turns white with a Majorelle ring on focus. City is a two-way segmented control; the day is a strip of the next eight days (default tomorrow); the slot is three tiles with drawn sunrise, sun and sunset. Errors appear only after sending, in `--danger`, worded as the driver's question, with a short shake, and clear as soon as the field is fixed.

## Pilot mode (current)

The pilot is WhatsApp-first with no backend:

- `mission.html` is the booking form. Sending builds one complete WhatsApp message to Amzil and stores the request and the client's details in `localStorage` on their phone.
- `missions.html` shows each request as a mission ticket with the car parked at « Envoyée », the next WhatsApp message Amzil will send, and « Relancer » / « Annuler » (both through WhatsApp).
- `suivi.html`, `etat-des-lieux.html` and `restitution.html` are design references with demo data. Nothing in the pilot links to them. They come back once missions can be updated from Amzil's side.
- Contact numbers live only in `CONFIG` at the top of `ux.js`. Links use `data-contact="tel"` or `data-contact="wa"`.

## Files

- `majorelle.css` — the design layer for the client screens (tokens, hero, tiles, dock, form, handover, ticket, Compte).
- `art.js` — the drawn car, service icons, slot glyphs and key tag (`AmzilArt`, or `data-art` attributes).
- `amzil.css` — shared base (toast, offline banner) and the components the demo screens still use; its tokens follow this palette.
- `theme.js` — Tailwind config for the demo screens only (`suivi`, `etat-des-lieux`, `restitution`).
- `ux.js` — contact config, storage, labels, service-to-icon map, toast, offline banner.

Do not add page-level `<style>` blocks that introduce new colours, fonts or radii. If a page needs a new component, add it to `majorelle.css` and document it here.
