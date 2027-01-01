# lewisbroome.com and TrueShipping.us — the marketing and quoting site

Lewis Broome's public site for Stateside International Logistics, Landstar Agency LBR.
Static HTML on Vercel, deployed from `main`. The CRM is a separate repo
(`beacon-harmony-grid`, live at `broome-crm.vercel.app`); read ITS `CLAUDE.md` first — it
holds the laws that cost money, and most work here touches both.

---

## The rules

**The root and every page here always win.** `vercel.json` is filesystem-first: the site's
own pages serve from this repo, the CRM is mounted at `/x` (never printed anywhere public),
and targeted rewrites proxy only what the CRM must serve under this host: `/api/*`,
`/assets/*`, `/track`, `/dispatch*`, `/meet`, `/team`, `/portal`, `/j/:token`, `/rc/:token`
and the rest listed in that file. NEVER a blanket catch-all — one once put the CRM login
on the marketing root (8/13) and Lewis caught it in production.

**Every page needs a clean URL.** Pages are `name.html`; a rewrite in `vercel.json` makes
`/name` serve it (`/truckload`, `/BCOonboarding`, `/fireworks-import`, `/loads`, `/trucks`,
`/week`…). A new page without its rewrite is a page whose link 404s in a Facebook post.
Add it to `sitemap.xml` too.

**Every page goes into its site's llms.txt the same day** (Lewis, 12/18: "That's very important"). Each host
serves its own `/llms.txt`, which points AI search tools to that site's main pages: `llms.txt` (lewisbroome.com),
`llms-trueshipping.txt` (TrueShipping.us; `middleware.js` serves it at `/llms.txt` on that host) and
`surrogate-funding/llms.txt` (surrogatefunding.org). GPT Marketing's is `llms.txt` in the `gpt-marketing-site`
repo. A new public page gets a line (link plus one sentence from its own description) in its host's file, the
same day it goes into the sitemap; a page that is removed comes out. Never list a private page, a price or a rate.

**Read the shared notebook first, and file what you learn** (Lewis, 1/1/2027: "This is what I want
with you Muse and Grok"). The CRM holds one list of lessons that Claude, Muse and Grok all write to
(`/lessons` in the CRM, `GET https://www.lewisbroome.com/api/lessons?format=text` with the letter
token, or the `/lessons` skill in the CRM repo's agency-lbr plugin). Read the approved rules before
you start and follow them like this file; when Lewis corrects you or a fix ships, file the lesson.
Only Lewis approves a lesson.

**Lewis is told the moment anyone starts any form.** `engage.js` is included on all seven
form pages (`<script src="/engage.js" data-form="…" defer>`): four seconds after the first
keystroke it posts `{stage:"engaged", form, fields}` to `/api/web-lead`, once per page
load. `truckload.html` also posts `{stage:"requested"}` the instant Request a Truck is
pressed. The CRM pushes and mails him so he can open the site chat with the visitor.
Lewis, 9/25: "I can't miss an opportunity to retain a customer." Any new form gets the
same script and the same `data-form` name.

**Every form carries the bot trap.** A hidden `company_website` field (or `.hp` on the
driver pages) and a `fill_ms` timer go with every submission; the CRM refuses anything
that fills the trap or submits in under a few seconds. Never remove them, never make the
trap visible, never autofill it in a test.

**Every freight form opens the face scan before it sends.** `facescan.js` sits beside `engage.js`
on the six freight form pages and the CRM's portal request page (`<script src="/facescan.js"
data-form="…" defer>`; truckload adds `data-click="#saSubmit"` because Create account has no
`<form>`). Lewis, 11/16: "add it to the other sites minus the drivers licences … it makes it super
bot proof" / "i want this video". Pressing Send opens a nine-second scan (video plus three photos,
no license), posts it to `/api/face-scan`, then lets the page's own submit run. The CRM keeps the
video in a private bucket, pushes Lewis labeled by site, and adds the link to the lead's notes.
It FAILS OPEN: any error, or a device with no camera, lets the form send (flagged "no camera").
There is NO Cancel button (Lewis, 12/1: "Canceling is not allowed. This is how spam reaches me"). Someone who
refuses the camera or leaves is kept quietly in the Face Scans list, never pushed; once the camera is on, what
has been captured is uploaded every few seconds, so a visitor who leaves mid-scan still leaves their video (12/1). It captures; it does not detect a face or match an ID, so never
call it identity verification on a page. The notice on its first screen (what is recorded, who
gets it) stays. Not on `bath.html`. Surrogate Funding (Lewis, 11/16: "add Surrogate Funding"): on the
bail request form only, with the Foundation's own logo and name (`data-logo`, `data-org`, set in
`scripts/make-surrogate.py`, which needs Python 3.12). NOT on `reach-out`: that form takes nicknames
and minors; do not add a face recording there without Lewis saying so for that form.

**No physical address.** Lewis, 9/25: "I don't have a physical address anymore. Just use
Myrtle Beach SC." Every page, the structured-data address, the geo tags, the email signature and the
Gizmo knowledge base say "Myrtle Beach, SC" with no street and no ZIP (changed 10/3 on his
word). Never put a street address back.
The one exception is the Surrogate Funding Foundation's office (Lewis, 12/6: "Update the address on google and
the website"): 1000 Sea Mountain Hwy, Unit 100, North Myrtle Beach, SC 29582, its registered agent's office
(Steven Batts), in the Surrogate pages' footer and JSON-LD via `scripts/make-surrogate.py`. It must match the
Foundation's Google Business Profile exactly. Lewis's home address never goes on any page.

**Nothing public names a customer, a rate, a driver or a load id.** `/loads`, `/trucks` and
`/week` read `GET /api/public-board` (same-origin via the `/api/*` rewrite), which the CRM
serves as a whitelist: lanes, days, equipment, counts. Keep it that way on any page that
shows live freight.

---

## The pages

| Page | URL | What it is |
|---|---|---|
| `index.html` | `/` | Home. Footer links every page and the Facebook page; JSON-LD `sameAs` names it too. |
| `truckload.html` | `/truckload` | Request a Truck — the form every social post sends shippers to. |
| `quote.html` | `/quote` | Container quote. |
| `fireworks-import.html` | `/fireworks-import` | Importers, dock to dock. Wednesday's post. |
| `cross-border.html` | `/cross-border` | Canada and Mexico freight, door to door (Muse's request, built on Lewis's word 11/27): crossings, how it works, paperwork, quote form (source "Cross-Border (Website)"). Customs clearance is the customer's broker; never say we clear customs. The push Muse's videos point at. |
| `customs-bond.html` | `/customs-bond` | Continuous and single-entry bonds through partners. |
| `BCOonboarding.html` | `/BCOonboarding` | Lease on with Landstar. Tuesday's post. |
| `2seats.html` | `/2seats` | Two company trucks, two seats. Driver application. |
| `portal.html` | `/portal` → CRM | Client account setup (the HTML here is a fallback; `/portal` is proxied). |
| (CRM page) | `/agent-onboarding/:token` → CRM | A satellite agent's private onboarding link (Lewis, 11/16): information, pay, agreement, W-9, face scan, signature. Served by the CRM's `api/agent-onboard.js`; `/agent-onboarding/preview` shows it with sample data and records nothing. Not in the sitemap, noindex. |
| (CRM page) | `/shift` → CRM | The Off-Season Shift sign-up (Lewis, 11/17): Myron's onboarding opened to the public for Myrtle Beach bartenders and servers who answer the recruiting ad. Information, pay, Logistics Coordinator agreement, W-9, license, face scan, signature. Served by the CRM's `api/agent-onboard.js` (`?t=shift`); `/shift/preview` shows it with sample data and records nothing. The face scan is REQUIRED here, no skip (Lewis: "That's an absolute must"). Commission only: "Not a guarantee of earnings" stays, and no earnings figure goes on it beyond the one worked example. Noindex, not in the sitemap. |
| `loads.html` | `/loads` | Open loads this week, live from the public board. Monday's post. |
| `trucks.html` | `/trucks` | Trucks empty today and capacity. Thursday's post. |
| `week.html` | `/week` | Loads, miles, states since Monday. Friday's post. |
| `bath.html` | `/Bath` | Bath remodel visualizer: Bella Stone walls and fixtures on the visitor's own photo, no prices anywhere (Lewis, 10/20: "remove all prices"; pricing is done at the in-home measure), books a measure through `/api/web-lead` (source "Bath Visualizer (Website)"). Built from the project's `bath-site/visualizer-prototype.html` by `bath-site/make-public.py`, which strips every price: never ship a cost, price or Dealer view. |
| `videos.html` | `/videos` | The promo videos, downloadable. |
| `bco-dispatch.html` | `/bco-dispatch` | The 3%-of-linehaul dispatch offer for BCOs. |
| `partner.html` | `/partner` | The partner load portal for 3PLs and freight forwarders (Lewis, 11/20–21; first partner Patrick Hall, Red Wolf): sign up once (business name, address, DOT, MC, password, face scan; no W-9 or contract questions), then add, speak or bulk-upload loads, and delete them when they move. API is the CRM's `api/partner-portal.js`. Loads land in the Tenders queue as `staged` (source `partner`) and are NEVER posted to the Landstar board or deleted at Landstar from partner input. A sign-up becomes a CRM lead ("Partner Portal (TrueShipping.us)") with its face scan linked. BOT-PROOF (Lewis, 11/21): the server requires a real `fill_ms`, a face scan from the same email/phone in the last 30 minutes, the empty trap, and per-address limits (3 sign-ups/hour, 8 wrong passwords/15 min); never loosen these. Carries the Highway option (Landstar uses Highway: Landstar Ranger, Inc., USDOT 241572 · MC 166960) and the how-it-works video (`assets/videos/partner-portal-*.mp4`). Opens with a once-per-visit "wow" intro (Lewis, 11/21: lanes stream into the Myrtle Beach desk, trucks fan out; skippable, off for reduced motion and signed-in partners). After the intro, Lewis appears as a hologram (`holo.js` + `assets/holo/lewis-holo.mp4`, his Grok clip with its cut-out mask stacked underneath so every browser keys him out): he rises from a projector base bottom-right, speaks with captions (muted until tapped), then folds into "▶ Hear Lewis". Once per visit. Lewis's page also has a heartbeat (lub-dub heart in the gold core of the hero globe, Lewis 11/21) and a fourth orbit, "⚡ Zeus War Room" → `/zeus`; the orbit labels are links. The home page (trueshipping.us) and Lewis's page (lewisbroome.com) carry the second hologram, `assets/holo/lewis-holo-dispatch.mp4` ("Welcome to immersive trucking dispatch…", his floating trucks and maps kept as see-through light), with its captions in `data-caps`; each clip remembers its own visit. "Snap the bill of lading" is COMING SOON: never call it live until it is built. TEST Claude Live Check accounts/loads/leads are left as placeholders on Lewis's word (11/21). |
| `zeus.html` | `/zeus` | The Zeus War Room page (Lewis, 11/21: "super gadgety … fully immersive with your iPhone … like you're inside of a server"), linked from the Zeus card, the hero chip and the fourth orbit on the globe of `/lewis-broome`. Boot screen → tap Enter (unlocks sound and iPhone tilt) → the team intro (`assets/zeus/zeus-intro.mp4`: Zeus beams the glow into Lewis; cut before "I'm the AI master" on Lewis's word, 11/21) → "How Zeus trades" (`assets/zeus/how-zeus-trades.mp4`, rendered from the Zeus Login Intro artifact with every dollar/percent P&L figure, the profit shading and the entry price taken out; Lewis 11/21: "That's the video that needs to be on the site") → a three.js fly-through of the Zeus server (rack row, the Zeus chip, fans, liquid cooling, the core) narrated in Lewis's cloned voice (`assets/zeus/zeus-tour-vo.mp3`, captions timed to his words) on how the team trades every morning (prep 9:00, SPY live at the 9:30 ET open) → "call for details" 706-417-9097. Zeus's face is the gold robot in sunglasses, "the ultimate trader" (Lewis, 11/21: "Use this as Zeus"; files `assets/zeus/cronin-*`): on the boot screen, materializes as a hologram inside the core, and sits on the Call panel. NO membership fees anywhere (Lewis, 11/21: "Don't post any membership fees"); no P&L, trades, members or Zeus data; the not-advice line stays. Stays on `www.lewisbroome.com` (trueshipping.us forwards it). |
| `home-classic.html` | — | The older long-form home page, linked as "More information". |
| `ours.html` | `/ours` | A countdown page. |
| `az-es*.html` | `/az/es`, `/az/es/power-outage-kit`, `/az/es/dji-power-1000` | Spanish store pages, GENERATED by `scripts/make-az-es.py` from the English `az*.html`. Edit the English page, rerun the script, commit both. Never hand-edit an `az-es` file. |
| `az-hot-picks.html`, `az-es-hot-picks.html` | `/az/hot-picks`, `/az/es/hot-picks` | Kaylah's 3 Hot Picks for Women: each day's top 3 Amazon best sellers for women on top, earlier days below (a running list). GENERATED by `scripts/make-az-hot3.py` from `az-hot3.js` (newest day first; today's three also drawn as a section on `/az`). Refresh = add the day on top of `az-hot3.js`, rerun `make-az-es.py` (it runs make-az-hot3.py, which also moves the sitemap-az.xml lastmod). The name lives in `NAME` in that script. Amazon named only as the ranking's source; no claim that Kaylah owns or recommends an item. |
| (store SEO) | all six store pages | `scripts/make-az-seo.py` (run by `make-az-es.py`) writes the Twitter/OG tags, x-default hreflang, JSON-LD and the A-to-Z gadget list between `seo:head` / `seo:index` markers. No prices, ratings or reviews in the structured data. Edit the script, not the blocks. |

**Every page has the Share button.** `share.js` (`<script src="/share.js" defer>` before
`</body>` on every page except `email-signature.html`) adds a floating "📤 Share" pill,
bottom-left, that shares the page's canonical URL: the phone's own share sheet, or Copy /
Text / Email / X / Facebook on a computer. Store links (`/az…`) get `?v=share` so shares show
in Gadget Analytics. Lewis, 10/21: "This share button is for the entire website." A new page
gets the same tag. (`bath.html` is generated by `bath-site/make-public.py`; re-add the tag if
it is regenerated.)
On the store (`/az…` paths) the same script adds "📲 Add to Home Screen" bottom-right, on the
Share pill's line: Android gets the browser's install prompt, iPhone gets the Safari steps
(iOS cannot add from code). It injects `az.webmanifest` and the `az-media/app/` icons ("LB
Picks"). Both pills lift above the /az kit bar by its real height, and fade out while they
would sit on the Amazon Coupons / Today's Deals buttons, a `.btn` or the search box (Lewis,
10/21: never block them on first load); they show once the page scrolls them clear.

**The site speaks as the team, not as Lewis** (Lewis, 11/18: "I'm no longer a one-man show" / "Contact the team" /
"let them know it's a combination of autonomous agents and humans, actual personnel"). The home page's `#team` block
(and the long-form page's `#about`) shows the people with their titles (Lewis Broome III, Director of Autonomous Super
Intelligence Freight Operations; Kaylah Broome, Director of Operations / CFO; Myron Chinn left 12/10) and one card for the
agency's own autonomous agents. Copy says "the team" / "our team" / "Contact the team", never "Call Lewis". His name
stays on his own page (`/lewis-broome`), in the URL, in structured data and on his card in the team block. The
recorded narration (`data-narr`, `assets/vo*`) is his voice and was left as recorded. The autonomous-agents card and the chat's Assistant use Zeus's face, `assets/team/sm/zeus-ai.jpg` (Lewis, 11/21: "Replace staff photo and Chat photo"). A new team member gets a card
and a photo under `assets/team/`; publish only a title and a photo, never a personal phone unless Lewis says so for that person (Kaylah has no phone). Myron Chinn resigned 12/10 (Lewis, via Muse): his card, "Call Myron", his photos and his place in the site chat are gone; never put him back.

The contact line is **706-417-9097**, everywhere: pages, navs, structured data, posts, the CRM's
signature cards and letters (Lewis, 11/19: "Update that phone number everywhere"; it replaced 803-361-1303,
which was the one number from 10/7 to 11/19). 803-361-1303 must not come back on any page. Lewis changed his
Google listing himself; never log in to a listing or account to change it (11/19: "some of those places I
don't have access to anymore, I don't want to get blocked"). The Amazon store pages' "📞 Customer service:
706-417-9097" footer (Lewis, 10/21) is the same number; it lives in the English store pages,
`make-az-hot3.py` (`cs_block`) and the Spanish pairs in `make-az-es.py`. The recorded narration
(`assets/vo*`) and images made before 11/19 may still say 803; remake an image when it is touched.

**TrueShipping.us is the trucking site's address** (Lewis, 11/17: "i want to start pushing Trueshipping.us" /
"Everything trucking related to trueshipping.us"). Since 11/18 it is a real host on this project (GoDaddy DNS
points at Vercel; `trueshipping.us` forwards to `www.trueshipping.us`). The trucking pages (home, truckload, quote,
fireworks-import, cross-border, customs-bond, BCOonboarding, 2seats, loads, trucks, week, videos, bco-dispatch) carry
`https://www.trueshipping.us/...` in their canonical, og:url and structured data, and are listed in
`sitemap-trucking.xml`. In `vercel.json`, host rules do the rest: on `www.lewisbroome.com` those paths 301 to the
same path on TrueShipping.us and `/` opens Lewis's own page (`/lewis-broome`); on `www.trueshipping.us` `/` is
the home page (Lewis, 11/17, when the bare name still opened Request a Truck: "still goes to this page first"), and the store, bath, Surrogate Funding and Lewis's page forward back to
`www.lewisbroome.com`. Everything else stays `www.lewisbroome.com`: the store, bath, Surrogate Funding, `/shift`,
and every CRM link already in someone's inbox (`/j/`, `/rc/`, `/track`, `/portal`, `/agent-onboarding`, `/api`).
A new trucking page gets its TrueShipping.us canonical, a line in `sitemap-trucking.xml` and a host redirect.
`share.js` draws the gold "TrueShipping.us" pill beside the Facebook button on the trucking pages.

The Facebook page (`https://www.facebook.com/profile.php?id=100063503293306`) is linked
from every page's footer or trust row, drawn as the blue "Follow us on Facebook" button by
`share.js` (it restyles a page's own link, or adds the button when a page has none; Lewis,
10/24). It is managed by Muse, Lewis's Meta assistant; the
CRM's `api/_muse.js` drafts the posts and every post links back to a page here.

The site chat is our own bot (it replaced Tawk.to on 10/15): the same one-line embed on the form
pages, the three live-board pages and Lewis's own page (`lewis-broome.html`, added 11/21 when he noticed it missing), `<script src="https://gptmarketing.us/w/gm.js"
data-site="stateside" defer>`. It answers from the agency's facts in the CRM's
`api/gm-chat.js` (never a rate, never a promised truck), turns a name plus a phone or email
into a "lewisbroome.com · Chat" lead, and Lewis answers live from the CRM's `/site-chat`,
which is also where the early alert opens.
The Surrogate Funding pages carry the same embed with `data-site="surrogate"` (added in
`scripts/make-surrogate.py`, 11/5): their visitors push to Lewis as "Surrogate Funding" and their
chats land in their own inbox (GPT Analytics `#sf-chat`, `#sf-traffic`), never mixed with freight.

**Surrogate Funding lives on surrogatefunding.org** (Lewis, 12/12: "change it all the way to surrogate funding").
The domain was bought in Vercel (team DNS: Google Workspace MX/SPF/DMARC and verification TXT live there) and is
on this project; `www.` forwards to the bare name. The pages' files stay under `surrogate-funding/`, but they are
served at the root of the new host: `middleware.js` (matcher `/`, `/robots.txt`, `/sitemap.xml`, that host only)
serves the home page, robots and sitemap, because vercel.json is filesystem-first and can never take `/` from
`index.html`; host rewrites serve `/mission`, `/give`, … On `www.lewisbroome.com`, `lewisbroome.com` and
`www.trueshipping.us`, every old `/surrogate-funding[/page]` link 308s to the same page on surrogatefunding.org.
`scripts/make-surrogate.py` writes `https://surrogatefunding.org/...` canonicals and root-relative links; media
stays at `/surrogate-funding/media/`. Its own sitemap is `surrogate-funding/sitemap.xml` (not in `sitemap.xml`).

---

## Shipping

There is no build and no test suite in this repo. Deploys are driven from the chat, the
way the Zeus desk does it (Lewis, 10/4): never through Gizmo, never on a visible screen,
and a build is not done until it is verified.

```bash
git push -u origin claude/ai-chatbox-name-p3fpjk && git push origin HEAD:main   # 1. push
```

2. Create the production deployment yourself, by the FULL 40-character SHA:
   `create_deployment` on project `prj_Wf9Ly1On5c56ZO8a6gZCr493AOjg` (team
   `team_wyD898mIe3j026B5el9MGc8x`), `target: "production"`,
   `gitSource: { type: "github", org: "lbroome3", repo: "stateside-freight", ref: "main", sha }`.
3. Poll `get_deployment` until `readyState` is `READY` and `www.lewisbroome.com` is in its
   `alias` list.
4. Verify from the outside. A static site carries no SHA, but Vercel's `etag` on a static
   file is the MD5 of its content (proven 10/4), so prove the live host serves the files AT
   THAT SHA. The deployment's own URL is behind deployment protection and 302s; use the
   live host only:

```bash
SHA=<the 40-character sha>
for f in index.html <each changed page>; do
  printf "%-22s repo %s  live %s\n" "$f" \
    "$(git show $SHA:$f | md5sum | cut -c1-32)" \
    "$(curl -sSI -L https://www.lewisbroome.com/$f | grep -i '^etag' | sed 's/.*"\([0-9a-f]*\)".*/\1/')"
done
curl -sS -L https://www.lewisbroome.com/<page> | grep -c "<something the change added>"
```

Report the deployment id, the SHA it was built from, and that the MD5s match. Secrets are
names only; Lewis pastes values into Vercel himself. On a Vercel toast: Dismiss, never
Redeploy. Gizmo stays only for what the chat cannot reach: clicks inside a UI, DNS in a
signed-in tab. Gizmo works in the browser only (Lewis, 10/19): Gizmo has the same connectors
the chat has, so an instruction that needs a connector which failed here will fail there too.
Name the page to open and the clicks to make; never "use the integration".

For anything interactive (a form, a script that posts to the CRM) the pattern that has
worked is Playwright against the live site from the sandbox, with Node `fetch` fulfilling
the routes the browser cannot reach directly. Never submit a real form from a test with a
real-looking name; use the trap fields' absence and a `fill_ms` the screen accepts.

The site repo is pushed to BOTH the designated branch and `main`. The CRM repo is pushed
to `main` only.

---

## How Lewis works

He reads on a phone, often while driving. Lead with what changed and what he has to tap.
"I don't care how it looks on the page, the content just needs to be there" (10/3) is the
standard for a landing page: plain, fast, the call and text buttons present, the content
true. He is usually right about his own freight; when a page says something a record does
not support, say so before it goes live.
