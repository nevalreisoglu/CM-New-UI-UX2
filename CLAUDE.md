# CM New UI/UX — project memory

Read this before touching anything. It carries the decisions and constraints from the
UX/UI redesign sessions so you do not have to rediscover (or accidentally undo) them.

Related reading, load when relevant:
- @docs/decisions.md — every product decision, with the reason behind it
- @docs/product-description.md — what the prototype is, module by module
- @docs/user-manual.md — the click-through walkthrough
- @docs/meetings/ — the source meeting notes (Turkish)
- @CHANGELOG.md — version history

## What this is

A **click-through prototype** of Etya's Campaign Management (ECM) product — a single
self-contained `index.html` (HTML + CSS + vanilla JS, ~380 KB). It exists to align the
team and the customer on the new UX before development starts. The code is a reference
for the development team, not the product itself.

Owner: Neval Reisoğlu (Senior PM, ECM). Reviewer: Fahri Kerçek. Audience after sign-off:
Olgay Bey, then the customer.

## Hard constraints

- **One file.** Everything lives in `index.html`. No build step, no bundler, no framework.
- **No external requests** except the Google Fonts stylesheet. It must render correctly
  from a `file://` URL, offline, weeks from now. One exception (decisions X9, X10): served by the
  sender app, activating a journey posts to the app's own `/api/send`. Never add another, and never put a key or a real recipient in the repo.
- **No browser storage** (`localStorage` and friends). State lives in JS variables.
- **Do not rename ids, classes or `data-*` hooks.** The Playwright scripts in `tests/`
  select on them. If a rename is genuinely necessary, update the scripts in the same commit.
- **The brand is "Etya", never "Etiya".** Check before committing.
- **Demo data carries no real person, customer or employee names.** Fictional names,
  masked ids (`CUS-****4821`), `@example.com`, `+90 5XX …`.
- **This is not a BI product.** Dashboard panels come from a fixed set of templates.
  Do not build a chart designer, a query builder for panels, or multiple boards.

## Architecture in one page

- **Views** are switched by `data-view` on the left nav: `dashboard`, `programs`,
  `campaigns`, `journeys`, `monitor`, `segmentation`, `offers`, `reports`,
  `opsan` (Operation analysis), `policies`, `parameters`, `about`. There is no Decision API page (X13) and no Surveys menu entry (SV8: the `surveys` view is opened by `srvOpen` from a campaign or a journey, never from the menu); there is no Templates page either (T6): templates are created and edited inside the campaign.
  Parameters is four sections, one shown at a time (`parSec`, `parGo`, `#par-subnav [data-sec]`, P3); Category and Sub Category are `CAMP_CFG` switches (`cfgCat`, `cfgSub`, C39). Each has a `render<View>()` function.
- **Roles** — `marketer`, `approver`, `admin`, `cmo` — are applied by `applyRole()`
  reading `data-roles` attributes. Every new screen or control must declare its roles.
- **Campaign editor** is a stepper:
  `CAMP_STEPS = ['Info','Targeting','Offer','Channel & content','Communication rules','Schedule','Approval','Summary']`,
  filtered per campaign by `campStepsFor()`. Readiness is computed by `campReady()` and is
  **advisory** — it never blocks navigation between steps. The stepper's colours come from
  `campReady()` (`campStepperHtml`, refreshed in place by `campStepSync`). Campaign types are
  `Offer`, `Information` (never "Info" — that is the step), `Loyalty`, `Universal`, `Event` and `Survey` (C25, C38: the goal
  pre-fills the type, `#camp-typechip` changes it; every type shows all eight steps — `campOffers` / `campTargets` say whether Offer / Targeting is *required*, an optional step is not counted; Event adds the `sched.trigger==='Event'` choice, Survey needs a survey on a channel); a campaign may mix push and pull
  channels (C23), and the Order channel is a third kind, `action`, with a product and a discount instead of content (`ordOf`, C31); on the creation screen only the name is required (C24); the goal is a header chip
  (`#camp-goalchip`), not a form field.
  Readiness is "ready to submit" (six items, five when the type makes the offer or the target optional); approval is a state
  (`campApproval`), not an item. Rules and Schedule need an explicit choice (`rulesMode`,
  `sched.trigger`), never a default. There is no readiness side panel.
- **Offer step** (C42): manual selection is a table of offer × benefit rows (`ofCatalog`, `ofManualHtml`, `ofBind`, `#of-table`, `[data-ofrow]`);
  `c.offerRows` is the ticked rows in rank order and `c.offers` follows it (`ofSync`). Targeting's Calculate writes its result into `#tg-result` (C41), never a toast.
- **Templates vs content**: `SLOT_DEFS` / `TEMPLATES` define the *design* (slot structure per channel; created with
  `tplDlg` from *+ New template* in Channel & content and *Edit* beside the list, T4, T6). `CONTENT_ITEMS` and the per-delivery slot values are the
  *text*. `tplFor` / `slotsFor` / `planPreviewHtml` bind them.
- **Channel & content is tabbed** (C40): one `[data-chpanel]` per channel, `#camp-chtabs [data-chtab]` switches (`c.chTab`); inactive panels are hidden, not removed.
- **Email designer** (`emlMount`, `#eml-dlg`, state `EM`, classes `emx-*`, E1/E2): mounted inside the e-mail tab, live on the draft
  (`emlCommit` writes `plan.design` and the slots on every change; no Save of its own). `plan.design` is rows › cells › blocks,
  `emlBodyHtml` renders it everywhere; a block's `bind` ties a text to a slot. `EML_KITS` are Brand kits, `EML_STARTERS` the starters.
- **Segments** live inside segment groups (created in Segments › Groups, `segGroupDlg`, S6); the query builder nests
  groups with NOT / AND / OR (`isGrp`, `evalGroup`, paths like `1.0` in `data-i`, S5); the create screen is a workbench
  (`#segsplit`) with live result charts (`renderSegInsight()`). There is no
  natural-language assistant (removed, S7).
- **Exclusions are channel-scoped** (`exclApplies`, `excludedCids`).
- **Operation analysis** (`renderOpsan`) is the row-level view: one scope bar, four tabs, one
  grid (`OPS_COLS`, `opsGridHtml`). Its rows come from `opsData()`, a seeded 90-day history.
  Elimination reasons are `ELIM_REASONS`, shared with the dashboard funnel.
- **Surveys** are content: attached per channel as `plan.survey` or on a journey
  Delivery step (`cfg.survey`). The survey editor is a self-contained module in a shadow root on
  `#srv-card` (`window.SRVX`, template `#srvx-tpl`, second `<script>`; decision SV7) — tests reach
  it with `#srv-card …` selectors. It has no menu entry (SV8): `srvOpen({from,id,what,target,done})` shows it with the `#srvx-top` bar
  (Back · Cancel · Add), `srvAdd` hands the saved survey back through `done(id)`. It rebuilds the app's `SURVEYS` on save (`sync`); results are in
  the module and in the Surveys tab of Operation analysis.
- **Journey Builder** is a self-contained module in a shadow root on `#jbx-host` (`window.JBX`, template `#jbx-tpl`,
  last `<script>`; decision X15) — tests reach it with `#jbx-host …` selectors and `JBX.state()` / `JBX.cur()` / `JBX.select(id)`.
  Journeys have versions (draft · pending · active · closing · closed) and a tree of steps. A bridge (`BR` inside the module)
  rebuilds the app's `JOURNEYS` on every change (`BR.sync`), which Monitor, Operation analysis, Programs, Send test and the
  live send read. `jOpen(id)`, `jCreate()` and `jToList()` forward to it. A Delivery step's content is created on the journey
  content page (`jMode==='content'`, `jctOpen({...})`, `renderJContent`, `#jct-card`, J4) and handed back with `done(p)`.
  The old list / create / canvas code (`#jl-card`, `#jsplit`) is still in the file but never shown. Only one `#eml-dlg` is mounted at a time.
- **Programs** are business initiatives with a goal, a contact cap, member campaigns and
  journeys, and a Gantt timeline (`.gantt`).
- **Send test** (`tsOpen`, `tsFromCampaign`, `tsFromJourney`) draws what a test recipient gets on four
  surfaces. **Live send** (`LIVE_KEY`, `liveSend`, `liveSendPackage`) is the hosted sender in
  `api/send.js` + `api/site.js` + `vercel.json` + `sender/` (incl. the Demo Telco site, `sender/site/telco/`, X11) — see `sender/README.md`; test with `node tests/sender.js`.
- Design tokens are CSS custom properties in `:root`. Some names are historical
  (`--green` is the primary, not a green) — change values, keep names.

## Working method

1. Make the change in `index.html`.
2. Run the regression scripts and **look at the screenshots** — they catch what the
   console does not (invisible text, collapsed columns, overflowing tiles):
   ```
   cd tests && npm install && npx playwright install chromium && npm run check
   ```
   Also run `camp2.js`, `seg4.js`, `dash.js`, `prg.js`, `eml.js`, `ops.js`, `srv.js`, `tour.js`, `tour-program.js`. An empty error list is
   the pass condition. Check 1280 px and 1440 px, menu open and collapsed.
3. Commit in logical steps with a clear message; add a `CHANGELOG.md` entry per version.
4. If a decision was made along the way, append it to `docs/decisions.md`.

## Do not

- Do not restructure the flow, rename steps, or add/remove fields without an explicit ask —
  the current flow is the outcome of four review rounds.
- Do not "tidy" the layout while doing a colour or copy task.
- Do not add dependencies, a router, or a component framework.
- Do not put operational detail on the executive dashboard's top strip (see decisions).
- Do not reintroduce a separate Delivery module — delivery lives inside the campaign.
