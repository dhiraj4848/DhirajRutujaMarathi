# Content map — Dhiraj & Rutuja invitation

Every piece of visible text on the site, in scroll order, with **where it lives** and a blank **Marathi** slot to fill in.

- Most text is **data** in `lib/invite.ts` — edit it there (one place, no coding).
- A few short **labels** are hardcoded inside component files — noted per row. Tell me the Marathi and I'll put it in, or you can edit the file directly.

> ⚠️ **Font note (important for Marathi):** The current fonts (Cinzel, Cormorant Garamond, Great Vibes, Pinyon Script) are **Latin-only** — they will NOT render Devanagari (मराठी) text; it would fall back to a plain system font. Before we switch to Marathi I need to add a **Devanagari font** (e.g. *Tiro Devanagari Marathi*, *Noto Serif Devanagari*, *Mukta*, or *Baloo 2*). Just say the word and I'll wire it up. Also note the countdown digits and some dates are numbers — decide if you want Devanagari numerals (१ २ ३) or keep Latin (1 2 3).

---

## Page 1 — Save the Date (`components/Hero.tsx`, over `page 1.jpg`)

| # | English text | Where | Marathi |
|---|--------------|-------|---------|
| 1 | ॥ Shri Ganeshay Namah ॥ | `invite.ts` → `invocation` | ॥ श्री गणेशाय नमः ॥ |
| 2 | Save the Date | `Hero.tsx` line 20 (hardcoded) | |
| 3 | Dhiraj | `invite.ts` → `groom` | |
| 4 | and | `invite.ts` → `connector` | |
| 5 | Rutuja | `invite.ts` → `bride` | |
| 6 | are getting married | `Hero.tsx` line 24 (hardcoded) | |
| 7 | JAN · 2 · 2027 | `invite.ts` → `date` (month / day / year) | |
| 8 | Saturday | `invite.ts` → `date.weekday` | |

---

## Page 2 — Welcome (`components/Welcome.tsx`, over `page 2.jpg`)

| # | English text | Where | Marathi |
|---|--------------|-------|---------|
| 1 | Welcome | `Welcome.tsx` line 17 (hardcoded) | |
| 2 | Dear Friends & Family, | `Welcome.tsx` lines 18–20 (hardcoded) | |
| 3 | Your presence is a cherished part of our celebration. Join us as we gather with love, laughter and blessings to celebrate | `invite.ts` → `welcome` | |
| 4 | the beginning of our beautiful journey. | `invite.ts` → `welcomeTail` | |

---

## Our Moments (`components/Moments.tsx`, over `our movment.png`)

| # | English text | Where | Marathi |
|---|--------------|-------|---------|
| 1 | Celebrating the Moments | `Moments.tsx` line 49 (hardcoded, heading script) | |
| 2 | Our Moments | `Moments.tsx` line 49 (hardcoded, heading title) | |
| 3 | Where it all began | `invite.ts` → `moments[0].caption` | |
| 4 | Two hearts, one story | `invite.ts` → `moments[1].caption` | |
| 5 | Forever starts here | `invite.ts` → `moments[2].caption` | |
| 6 | Together, always | `invite.ts` → `moments[3].caption` | |
| 7 | Our favourite moment | `invite.ts` → `moments[4].caption` | |

---

## Venue (`components/Venue.tsx`, over `page 4.jpg`)

| # | English text | Where | Marathi |
|---|--------------|-------|---------|
| 1 | Our Venue | `Venue.tsx` line 19 (hardcoded) | |
| 2 | Radheshyam Mangal Karyalay | `invite.ts` → `venue.name` | |
| 3 | Koregaon, Dist. Satara, Maharashtra | `invite.ts` → `venue.address` (array) | |
| 4 | Scan for directions | `Venue.tsx` line 31 (hardcoded) | |
| 5 | ⌖ Get Directions | `Venue.tsx` line 42 (hardcoded, button) | |

---

## Celebrations + Countdown (`components/Schedule.tsx` + `components/Countdown.tsx`, over `contdown.png`)

### Timeline
| # | English text | Where | Marathi |
|---|--------------|-------|---------|
| 1 | Join us for the | `Schedule.tsx` line 12 (hardcoded, heading script) | |
| 2 | Celebrations | `Schedule.tsx` line 12 (hardcoded, heading title) | |
| 3 | Engagement — Jan 2 · 8:30 AM — Wedding hall | `invite.ts` → `schedule[0]` (title / time / note) | |
| 4 | Haldi — Jan 2 · 11:20 AM — Wedding hall | `invite.ts` → `schedule[1]` (title / time / note) | |
| 5 | Wedding — Jan 2 · 2:25 PM — Radheshyam Mangal Karyalay | `invite.ts` → `schedule[2]` (title / time / note) | |

### Countdown
| # | English text | Where | Marathi |
|---|--------------|-------|---------|
| 1 | Counting down to our big day | `Countdown.tsx` line 72 (hardcoded) | |
| 2 | Days | `Countdown.tsx` line 74 (label) | |
| 3 | Hours | `Countdown.tsx` line 76 (label) | |
| 4 | Mins | `Countdown.tsx` line 78 (label) | |
| 5 | Secs | `Countdown.tsx` line 80 (label) | |

---

## Footer (`components/Footer.tsx`)

| #   | English text                                                 | Where                           | Marathi |
| --- | ------------------------------------------------------------ | ------------------------------- | ------- |
| 1   | Your presence and blessings will make the occasion complete. | `invite.ts` → `closing`         |         |
| 2   | Dhiraj & Rutuja                                              | `invite.ts` → `groom` + `bride` |         |
| 3   | The Pawar Family                                             | `invite.ts` → `family`          |         |

---

## Family details (shown? — currently NOT on the site)

These exist in `invite.ts` (`groomDetails` / `brideDetails`) but the Invitation/family page was removed earlier. If you want a Marathi family page back, fill these too:

| English text | Where | Marathi |
|--------------|-------|---------|
| Mr. Dhiraj | `groomDetails.honorific` + `name` | |
| Grandson of Late Kisan Laxman Pawar and | `groomDetails.lineage[0]` | |
| eldest son of Shri. Somnath Kisan Pawar | `groomDetails.lineage[1]` | |
| Vedapur (Manjarwadi), Tal. Khatav, Dist. Satara | `groomDetails.place` | |
| Ms. Rutuja | `brideDetails.honorific` + `name` | |
| Granddaughter of Late Janardan Baburao Bodhe (Inamdar) and | `brideDetails.lineage[0]` | |
| daughter of Shri. Tukaram Janardan Bodhe (Inamdar) | `brideDetails.lineage[1]` | |
| Dughi, Tal. Koregaon, Dist. Satara | `brideDetails.place` | |

---

## Browser tab title (`app/layout.tsx`, auto-generated)

| English text | Where | Marathi |
|--------------|-------|---------|
| Dhiraj & Rutuja · Wedding Invitation | built from `invite.ts` names | |
| Join us on JAN 2, 2027 | built from `invite.ts` date | |

---

### How to proceed
1. Fill the **Marathi** column above (or just hand me the translations).
2. Tell me to add a **Devanagari font** — required for the Marathi to display correctly.
3. I'll move the hardcoded labels into `invite.ts` and apply everything, then you can preview and we push.
