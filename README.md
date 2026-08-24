# Taklifnoma — wedding invitation site

A single-page wedding invitation in Uzbek, like `toytaklif.uz/...`.
Everything a couple needs is edited in **one file**: `src/config.ts`.

Sections, top to bottom:

1. **Intro** — monogram screen with a "Taklifnomani ochish" button (also starts the music — browsers only allow audio after a tap)
2. **Hero** — framed photo, names in script, date and time
3. **Message** — the invitation text
4. **Calendar** — the month with the wedding day circled
5. **Countdown** — KUN / SOAT / DAQIQA / SONIYA
6. **Manzil** — venue, time, address, "Lokatsiyani ochish" map button
7. **RSVP** — Telegram / phone (optional)
8. **To'yona** — card number with a copy button (optional)
9. **Imzo** — closing signature
10. Floating music toggle, falling petals, scroll-reveal animations

Respects `prefers-reduced-motion` and works down to 360px-wide phones.

---

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # -> dist/
npm run preview  # check the production build
```

---

## Setting it up for a couple

Open `src/config.ts` and edit. Nothing else needs touching — the browser tab
title and the Telegram/WhatsApp link preview are generated from the same file
at build time.

| Field | What it is |
|---|---|
| `groom`, `bride`, `initials` | Names and the two monogram letters |
| `weddingDateISO` | Real date/time. `+05:00` is Tashkent — keep it, the countdown depends on it |
| `weddingDateText`, `time` | What the guest actually reads on screen |
| `venue`, `city`, `addressLines` | To'yxona name and address |
| `mapLink` | Google Maps or Yandex Maps link (see below) |
| `message` | Invitation text — one array entry per line. The first line is styled as a gold heading |
| `signature`, `signatureSubtext` | Closing words |
| `coverImage`, `music` | Files you put in `public/invites/` |
| `silhouette` | Bride & groom silhouette on the intro screen, or `null` to hide it |
| `tuyona` | Card details, or `null` to hide the whole section |
| `rsvp` | Telegram/phone, or `null` to hide the whole section |
| `seo.siteUrl` | The final address — **must be set before the last build**, or the Telegram preview breaks |
| `labels` | Every visible word, if you want to reword or translate |
| `theme` | Colours |

### Photo and music

```
public/invites/cover.jpg          <- the couple's photo (portrait, ~1200x1600)
public/invites/couple.svg         <- bride & groom silhouette under a gold arch (used when
                                     there is no photo yet — this is the current coverImage)
public/invites/couple-mark.svg    <- the same silhouette in gold, for the intro screen
public/invites/music.mp3    <- background track (already included, see below)
public/previews/preview.jpg <- 1200x630, shown when the link is shared
```

**The music that ships with this is original.** `tools/make-music.mjs`
synthesises a slow nocturne-style piano piece in F major at 60 BPM — an
8-bar `Fmaj7 – Dm7 – B♭maj7 – Csus4 / Fmaj7 – Dm7 – Gm7 – C7` progression
over four cycles, 2:08 long, 1.5 MB, −16.5 LUFS so it sits quietly under
the page.

There's no sample library involved: each note is additive synthesis with
inharmonic partials (the slight sharpness of real piano overtones), a
two-stage decay, and a Schroeder reverb. The reverb tail from the end is
folded back onto the start, so the track loops with no audible seam.

Regenerate or tweak it — edit the `CHORDS` / `MELODY` arrays, then:

```bash
npm run music      # needs ffmpeg on PATH
```

Because it's generated rather than borrowed, there's no licensing
question and nothing to credit.

**To use a real song instead** — most couples want a specific one — just
drop your own file at `public/invites/music.mp3`. Keep it under ~3 MB so
it loads quickly on mobile data:

```bash
ffmpeg -i song.mp3 -ss 0:30 -t 2:30 -b:a 96k -af "afade=t=in:d=2,afade=t=out:st=148:d=2" public/invites/music.mp3
```

Worth knowing: a popular song on a public page is technically someone
else's copyright. For a wedding invitation nobody is going to chase you,
but it's the reason the default here is original.

Then point `coverImage` at `/invites/cover.jpg` (it currently points at a
placeholder `cover.svg`) and delete the placeholder.

`previews/preview.jpg` is what Telegram shows in the chat when someone forwards
the link. Without it the link shows as plain text — worth making, a cropped
version of the couple's photo is fine.

### Map link

Open the venue in Google Maps → Share → Copy link → paste into `mapLink`.
Yandex Maps links work too and are often better inside Uzbekistan.

---

## Free domain

**Freenom is gone.** The old free `.tk` / `.ml` / `.ga` / `.cf` domains stopped
being handed out in 2023 and the existing ones were switched off in 2024. Any
guide still recommending it is out of date.

That leaves two realistic free routes.

### 1. A free subdomain from the host — recommended

You get HTTPS, a global CDN, no credit card, and it works today:

| Host | Address you get |
|---|---|
| **Cloudflare Pages** | `sardor-nilufar.pages.dev` |
| Vercel | `sardor-nilufar.vercel.app` |
| Netlify | `sardor-nilufar.netlify.app` |
| GitHub Pages | `username.github.io/taklifnoma` |

**Cloudflare Pages is the one to pick** — it has edge servers close to
Uzbekistan, so the page opens fast on mobile data, and the name is short enough
to read out loud. Guests open these from Telegram and never type the address,
so `.pages.dev` costs you nothing in practice.

### 2. A free real domain: `.eu.org`

`nic.eu.org` hands out names like `sardor-nilufar.eu.org` for free, permanently,
with no renewal. Two catches: approval is done by volunteers and can take days
to weeks, and you have to run DNS yourself (Cloudflare's free DNS is fine).
Only worth it if the wedding is still months away.

### Worth knowing

A `.uz` domain is never free — it goes through a local registrar and costs
money. If you want a proper domain, a `.xyz` or `.top` is usually about $1–3
for the first year at Porkbun or Namecheap, which is cheaper than most people
expect and looks better on a printed card than `.pages.dev`.

---

## Deploying to Cloudflare Pages

**Without a GitHub account** (fastest):

```bash
npm run build
npx wrangler pages deploy dist --project-name=sardor-nilufar
```

It opens a browser once to log in, then prints the live URL.

**With GitHub** (auto-deploys on every push):

1. Push this folder to a GitHub repo
2. Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git
3. Build command `npm run build`, output directory `dist`

Either way: put the final URL into `seo.siteUrl` in `src/config.ts` and deploy
once more, so the Telegram link preview points at the right place.

### GitHub Pages instead?

Set `base: '/taklifnoma/'` in `vite.config.ts` (the repo name), otherwise the
CSS and JS 404. Cloudflare and Vercel need no such change.
