# 11. Tuesday Brief (weekly LinkedIn news post + carousel)

One post a week, Tuesday morning. A real tech or AI story from the last 7 days, made calm and useful. Audience: owners, managers and team leaders in small, medium and big firms, including service and customer experience leaders who are curious about AI and want something to do on Monday. Topics are open: security, AI tools, Google and search, booking, review and payment tools, scams. Tips are fine when there is no news, but a dated story is the default.

Series name is a working title (Maz did not choose one). Change it in one place: the `.top` bar in the carousel HTML.

Maz posts by hand. Agents draft only. Posting rules still apply: `manazoid4/unified-memory-database` → `spine/projects/mazworks-site/POSTING-RULES.md` (code block, no dashes, link in the first comment, 3 hashtags).

## Hard rules
- AI is a topic, never an offer. Do not sell, advertise or imply Maz Works sells AI. The only Maz Works link is the plain enquiry page in the first comment.
- The story must be dated inside the last 7 days and checked against a primary source (the researcher, vendor, regulator or the NCSC). If only a secondary report is readable, say so in the audit.
- Do not cover the exact story a competitor posted that week. Pick another.
- No invented numbers, clients or results. No location beyond "UK".
- Link tag: `?src=li-brief<N>` (the tag must match `^li-[a-z0-9]{1,16}$`, see `app/linkedin-source.ts`).

## Post template
Hook, 2 lines, under 140 characters. Never start with "I".
1. Hook: the news in one line, then the correction in one line ("Nobody broke in. The door was open.")
2. "Here is the plain English version."
3. What it is, in one line each, no jargon. 3 to 5 short lines of facts, each with a number or date from the source.
4. What is not true or not known ("They found no sign anyone downloaded it.")
5. Calm line: "So don't panic. But do ask one question." (or "Just patch it.")
6. One copy-paste message in quotes the reader can send their team, web person or supplier.
7. Good answer vs red flag, one line each.
8. One ask: "Send it today, then tell me what they said."
9. 3 hashtags. About 1,000 to 1,400 characters.

First comment: the primary source link, a blank line, then the enquiry link: `https://www.mazworks.uk/contact?src=li-brief<N>`.

## Carousel spec (8 pages, 1080 x 1350, upload as a PDF document)
Look: Maz Works banner. Flat deep green `#0e3a2c`, cream `#f6efdf`, gold `#d9b864`. Big Shoulders Display 800 uppercase for headings, Manrope for everything else. Square corners, 4px solid outlines, hairline rules. Alternate green and cream pages.
Banned (Maz said "too AI"): purple, gradients, tile or dot patterns, italic serif, emoji, icons in circles, glow, drop shadows, side stripes on cards, news-anchor or raccoon-style mascots.
Header on every page: series name and issue number left, page count right, gold on green or green on cream. Footer: Maz Works left, mazworks.uk right.

| Page | Background | Content |
|---|---|---|
| 1 | green | Kicker "This week in tech, in plain English". Headline as a number or short claim at about 200px, one gold word. One line under it. |
| 2 | cream | "The headline vs the facts": outlined card with a real quoted headline, filled card with what the source says. |
| 3 | green | "What was sitting there": three giant gold figures with one-line labels, then one line of dates. |
| 4 | cream | "Jargon, translated": two cards, term in quotes, plain meaning. |
| 5 | green | "Why you should care": 3 short lines, the last a question to the reader. |
| 6 | cream | "Don't panic. Do three things.": three numbered steps, each with a one line why. |
| 7 | green | "One message to your team": the copy-paste message in a cream box. |
| 8 | cream | "Good answer. Red flag.": two cards, then a small source line with date. |

Source of truth: `assets/brand/linkedin/tuesday-brief/01-302ai/carousel.html`. For the next issue, copy that folder to `NN-slug/`, change the text only, then render:

```
node scripts/render-carousel.mjs assets/brand/linkedin/tuesday-brief/NN-slug/carousel.html
```

It writes `slide-1.png` to `slide-8.png` and `carousel.pdf` next to the HTML. Look at every page once at full size before handing over: nothing may overflow the footer, no text under 24px.

## Weekly routine (about 30 minutes, Monday)
1. Search the last 7 days for 5 candidate stories (NCSC, ICO, Google, Microsoft, Action Fraud, security vendors, UK press). Drop anything a competitor already posted.
2. Pick the one a manager can act on. Read the primary source. Note date, numbers, what is confirmed and what is not.
3. Write the post from the template and fill the carousel text.
4. Render, check, and write the claim audit table (claim, source, status) in `post.md`.
5. Hand Maz: post text in a code block, first comment in a code block, PDF, PNGs, audit. He posts Tuesday morning.
