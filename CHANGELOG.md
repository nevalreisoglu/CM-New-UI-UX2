# Changelog

Version numbers follow the published artifact versions.

## v85 — 21 Dec 2026
**Calculate in place; offer selection as in the current ECM** (decisions C41, C42).
- **Targeting**: *Calculate* shows its result inside the Target audience box — customers reached, when it was calculated, the send order and the arithmetic (included, removed by your excludes, removed by global exclusion lists) — instead of a toast. A changed target marks the result as out of date.
- **Offer**: manual selection is the current ECM's screen — *Campaign Offers* with a counter and **Done**, **Search & Select** (brand, category, search, a tick per offer-and-benefit row, select-all) and **Paste IDs**; Done shows the ranked list with ↑, Remove and **Edit selection**.
- Tests: two new specs in `campaign.spec.js` (the old benefit spec is replaced); the brand audit adds both states.

## v84 — 18 Dec 2026
**No Surveys page** (decision SV8). The Surveys menu entry is removed. **+ New survey** and **Edit** beside *Attach survey* in a campaign's Channel & content step, and under *Survey* on a journey Delivery step, open the survey editor as a page of that campaign or journey, with **Add to campaign** / **Add to journey**, Cancel and a way back. *Open survey ›* in Operation analysis opens the same page. Tests: `tests/srv.js` covers the new flow; the navigation spec and the brand audit follow.

## v83 — 18 Dec 2026
**Journey tab replaced by Journey Builder V2** (decision X15). The Journey Builder page is the journey team's builder, embedded in a shadow root on `#jbx-host` (`window.JBX`): versions with an approval flow, a step tree with **+** on every connection, three start types with recipes, Email / SMS / Push, Duration wait, Segment / Engagement / Shuffle split, Control group, Journey settings, Test send, history, undo / redo, minimap, full screen; **Journeys** and **Create journey** are dialogs.
- Added to it: the steps **Offer**, **Next best offer**, **Parallel**, **External call** and **Call journey**; the channels **Web push** and **Web self-care**; **Approve & activate** / **Reject** for approvers; **Monitor**; **Create content** / **Edit content** (the journey content page, now with a content name); a survey on a Delivery step; **Preview on devices** in Test send.
- A bridge rebuilds the app's `JOURNEYS` from the builder, so Journey Monitor, Operation analysis, Programs and the live send keep working; the three seeded journeys open in the builder.
- Removed from the screen: the Journey List, *Create your journey* and the old canvas (code still in the file); the *Build your first journey* tour.
- Tests: `journey.spec.js` and `journeycontent.spec.js` rewritten for the module; `tests/jlist.js` and `tests/tour-journey.js` deleted; the brand audit adds eleven builder states (9,749 text nodes, all AA).

## v82 — 18 Dec 2026
**Journey content on its own page** (decision J4). A Delivery step's panel has **Create content** / **Edit content** instead of the Template select and the text box. It opens a content page for that step — template, fields, placeholder chips and a live preview; the email designer for an e-mail step — and **Add to journey** puts the content on the step. Send test shows it. The first-journey tour follows. Tests: `tests/specs/journeycontent.spec.js`; the brand audit adds the content page.

## v81 — 18 Dec 2026
**Content per channel in tabs; the e-mail is designed in the step** (decisions C40, E2). *Channel & content* shows one channel at a time, with a tab per channel and a ready dot. The email designer is the e-mail tab itself: no separate window, no Save of its own, no slot form — every change is the campaign's content at once. A new e-mail starts on an empty canvas.

## v80 — 18 Dec 2026
**Templates page removed** (decision T6). Templates are created (**+ New template**) and changed (**Edit** beside the list) in a campaign's Channel & content step; the menu entry, the page and the admin-tour step are gone.

## v79 — 18 Dec 2026
**Email designer** (decision E1). The e-mail card of a campaign's *Channel & content* step has **Open email designer**: the current ECM's e-mail editor, full screen — Subject and Preheader with counters, the inbox line, **Design** (blocks by drag or click: saved blocks, layouts, basic and rich content; block and email settings), **Code** (JSON editable, MJML and HTML generated, live preview), **Preview** (eight screen sizes, rotate, zoom), **Templates** (gallery with starters, *Use template*, *Save as template*) and **Brand kit** (header and footer pairs). Blocks bound to slots keep the card's fields and the design in step; the card preview, Send test and readiness follow a saved design. Tests: `tests/specs/emaildesigner.spec.js`; the brand audit adds four designer states.

## v78 — 18 Dec 2026
**Templates page under Audience & content** (decision T5). The template list moves out of Parameters to its own **Templates** page after Surveys, open to marketers and admins: channel filter, slots, where used, Edit, Copy and **+ New template**. *+ New template* in a campaign's Channel & content step is unchanged. Parameters has four sections. The admin-setup tour and Getting started follow; specs, the screenshot list and the brand audit cover the new page.

## v77 — 18 Dec 2026
**Net changes after the customer review** (decisions X13, S7, T4, C39, P3, C38).
- **Decision API removed**: the page, its menu entry and its mentions on the pull channels and the journey NBO step.
- **Segments: no Assistant** — the button, the dialog and its section of the manual are gone.
- **Templates have no page**: *+ New template* in a campaign's Channel & content step opens the template dialog and selects the new design; the full list is in Parameters › Templates.
- **Category and Sub Category are optional**: two switches in Parameters › Campaign form; on, they are in the Info step, the list and the filters; off, in none of them. The category list is managed under the switches.
- **Parameters rebuilt** as five sections with a working menu: Campaign form · Templates · Communication rules · Channels & senders · Segment groups.
- **Campaign types**: Event and Survey are types again (six in all) and every type shows all eight steps; a type only makes a step optional. Event campaigns can go out *when an event happens*; Survey campaigns need a survey on a channel.
- Tests: new specs for the template dialog, the category switches, the types and the Parameters sections; the assistant specs are replaced; the brand audit drops the two removed pages.
- **Release & licences stays** in every release (X14); its third-party components table and the Stripo editor button are removed.
- Not built, waiting for a decision: the Journey Builder / Monitor changes, and the UX approach for Segmentation, Survey, Getting started and the User manual.

## v76 — 11 Dec 2026
**Segment groups in Segments; a richer query builder** (decisions S5, S6).
- **Segments › Groups**: a second tab on the Segments list with every group, **+ New group** (name and description), Edit and Delete (when empty). **+ New** beside the *Segment Group* field creates one from the editor. Parameters shows the same list.
- **Query builder**: NOT and AND / OR on every group, nested groups (**+ Add group**), a drag handle to reorder (arrow keys too) and **Duplicate** per filter. The query text and the live count follow.
- Tests: two new specs in `segments.spec.js`.

## v75 — 11 Dec 2026
**Quantity on generic promo codes** (decision C37). With a Generic code the Offer step has an optional **Quantity** — how many times this campaign may use the code. The usage-limit line shows the uses left; a quantity above them is flagged and listed in *Before you can submit*. Summary shows the quantity.

## v74 — 11 Dec 2026
**Send calendar in the Schedule step** (decision C36). Beside the schedule form: a monthly or weekly calendar with this campaign's sends and the other campaigns' sends, ‹ Today ›, and a channel filter; a click on a day sets the date of a one-off send. Demo campaigns have varied schedules. New spec in `campaign.spec.js`.

## v73 — 11 Dec 2026
**Promo code: Personal, Generic, Hybrid** (decision C35). The Offer step's promo code is a switch, three kinds as cards, and a code picked from defined codes: a code pool with *n codes ready* against the target (warning when too few), a generic code with its usage limit and a **Manage codes** dialog (add, change the limit, delete when unused), or a hybrid code. A switched-on promo without a usable code is listed in *Before you can submit*. New spec in `campaign.spec.js`.

## v72 — 11 Dec 2026
**No promo code with Next Best Offer** (decision C34). The Offer step shows the Promo code block only with *Manual offer setup*; Summary follows. Demo campaign 3310 (it prints a promo code) is a Manual campaign. A new spec in `campaign.spec.js`.

## v71 — 11 Dec 2026
**Survey module replaced by the survey team's prototype** (decision SV7).
- **Surveys** is now the full module: cards / table list, Templates, create from scratch or from a template, an editor with pages, content and question blocks (single, multiple, dropdown, short and long answer, rating, NPS, matrix), display logic, Style, Settings, respondent Preview, Results and CSV Export.
- Embedded in a shadow root on `#srv-card` (`window.SRVX`); no browser storage, no font download, sample data without real names. Buttons and accent follow the Etya palette.
- Attach survey in campaigns and journeys and Operation analysis › Surveys keep working through `SURVEYS`, which the module rebuilds on save. The old six-type builder is removed.
- Tests: `tests/srv.js` rewritten for the module; the brand audit walks shadow roots and adds eight survey states; `demo-data.spec.js` guards the removed names.

## v70 — 11 Dec 2026
**Telemarketing is a pull channel** (decision C33). It moves from the Push group to the Pull group in Info; the schedule note, the Priority hint, the creation-screen cards, the tour text and Parameters follow.

## v69 — 11 Dec 2026
**Second group of gaps against the current ECM: WhatsApp, Order, Benefit** (decisions C30–C32).
- **WhatsApp** is a campaign channel (push): own template, content card with a button slot, preview, Parameters row, and it shows on *Messages* in Send test.
- **Order** is a campaign channel of a new kind, *action*: no content — the card asks for a product and a discount, and the order is placed on the schedule. Info shows it in its own group.
- The Offer step shows each offer's **Benefit** (its discount, bonus or gift); no separate benefit picker.
- Tests: three new specs in `campaign.spec.js`.

## v68 — 11 Dec 2026
**First group of gaps against the current ECM** (decisions C26–C29).
- **Universal** campaigns have no Targeting step: open to every customer, minus global exclusions (seven steps, five readiness items).
- Campaign list **More** menu: Copy, **Stop campaign** (approvers and admins, with a confirmation) and **Delete campaign** (drafts only). New status **Waiting for start date** for a campaign approved before its start date; Status chips gain it and *Stopped*.
- **Tags**: up to ten per campaign in Info, shown in Summary, filterable in the list.
- **Export PDF** on Summary, through the print dialog.
- Tests: four new specs in `campaign.spec.js`.

## v67 — 11 Dec 2026
**Real operator name removed from the demo data** (X5). The campaign brand label and the prospects datamart carried a real operator's name; they are now `DEMO-TELCO` and `DEMO TELCO PROSPECTS`, matching the fictional *Demo Telco* site. `demo-data.spec.js` guards it.

## v66 — 11 Dec 2026
**Campaign type on the creation screen; Loyalty and Universal** (decision C25).
- Campaign types are **Offer, Information, Loyalty, Universal**. *Create your campaign* has an optional **Campaign type** row; a goal selects the type and the marketer can pick another.
- The type chip in the editor header is a button that opens the four types. Only Information skips the Offer step. The campaign list's Type filter shows all four.
- Survey and Event stay out as types (a survey is content, an event starts a journey).
- Tests: a new spec in `campaign.spec.js`. Manual, product description and decisions updated.

## v65 — 11 Dec 2026
**Optional goal and reach; push and pull in one campaign** (decisions C23, C24).
- *Create your campaign*: only the name is required. *What is it for?* and *How will it reach people?* are marked optional, no reach card is preselected, a second click clears a card, and both reach cards can be chosen.
- A campaign can use push and pull channels together: both groups in Info are selectable and the *Push and pull don't mix* refusal is gone. The Schedule step says the schedule applies to the push channels and that pull channels are shown for the whole campaign period.
- The first-campaign tour, the user manual and the product description are reworded to match. Tests: a new spec in `campaign.spec.js`; `tests/srv.js` no longer relies on push being preselected.

## v64 — 9 Dec 2026
**Concept and demo labels removed from Dashboard and Reports** (decision X12). The *Demo figures at operator scale* pill (both pages), the *concept* pill and the "Concept for the flexible dashboard…" sentence on Reports, "(concept)" on the dashboard intro, the "Concept" tooltips on the disabled buttons and ", demo" after *BSS feed* are gone. The figures themselves are unchanged. The user manual is reworded to match; `dashboard.spec.js` now asserts the pill is absent.

## v63 — 18 Nov 2026
**Demo Telco: a sample operator website for web self-care and web push** (decision X11).
- The sender site serves a fictional operator's website at `/telco/`: a home page with a plan builder, ready-made plans and perks, and **My account** with a one-button test sign-in (no credentials).
- **Web self-care**: on a live send, the journey's first *WSC* delivery becomes the banner that slides in after signing in to My account, with the journey's offer below it.
- **Web push**: the journey's first *Web Push* delivery shows as a browser notification from the site while it is open (and as a card on the page). The journey Delivery step's channel list gains **webpush**.
- No database: the last activation's content is kept 12 hours in a second ntfy topic and read through `GET /api/site`. Both channels need only `NTFY_TOPIC`.
- The *Sent for real* line reports **Web push** and **Web self-care**; Twilio's 572006 (trial accounts cannot send their own text) is explained in plain words.
- Tests: `tests/sender.js` covers the site store, `/api/site`, the banner after sign-in, the notification card and the plan builder.

## v62 — 18 Nov 2026
**The live send says what became of the SMS.** The sender asks Twilio for the message's status for a few seconds after sending: *delivered*, *accepted, delivery not confirmed yet*, or failed with Twilio's error code and what it means in plain words (unverified trial number, country switched off, filtered by the operator…). A refused request shows its code the same way. No recipient or key appears in the text.

## v61 — 18 Nov 2026
**Live send without a special link** (decision X10). On the sender site, **Activate** sends from the plain address; `DEMO_SEND_KEY` is optional and, when set, still requires `?live=<key>`. The function refuses requests from another site's page. A page served without `/api/send`, or by a keyed site without the key, stays quiet. `tests/sender.js` covers both modes.

## v60 — 18 Nov 2026
**Live send: a hosted sender app beside the prototype** (decision X9).
- `vercel.json`, `api/send.js` and `sender/site/offer/` turn the existing Vercel project into a small site that serves the prototype and a *Demo Telco* offer page and sends through Resend (e-mail), Twilio (SMS) and ntfy (mobile push). Set-up is in `sender/README.md`.
- Opened from that site with `?live=<key>`, **Activate** on a journey sends one real message per channel the journey uses — the first SMS, e-mail and push delivery, personalised for the test recipient, the e-mail exactly as the preview draws it — and the links open the offer page. The Send test dialog opens with **Sent for real** and the result per channel.
- Recipients and keys are only in the site's environment; the page cannot name a recipient, results are masked, a wrong or missing key is refused. From a file, or without the key, the prototype still requests nothing.
- Tests: `tests/sender.js` — the function alone and end to end with the services stubbed.

## v59 — 18 Nov 2026
**Send test on four surfaces** (decisions C21, J3, C22), for showing a campaign or a journey end to end in a customer demo.
- **Send test** in the campaign header and in the Journey Builder toolbar opens one dialog with four surfaces side by side: **Messages** (SMS, Interactive SMS, MMS on a phone), **Mobile push & app** (lock-screen notification, in-app card), **Email** (inbox with the mail opened) and **Website** (`www.example.com` self-care with *Offers for you*, and web push).
- A campaign fills the surfaces of its channels; an **Offer campaign's offer also shows on the website** (NBO picks one per recipient); an Information campaign shows nothing there. A journey sends every Delivery step in canvas order and shows the offers of its Offer and NBO steps; a *Preferred cascade* step lands on the recipient's first reachable channel.
- Surfaces fill one after another with a delivered time and the destination; a send log sums up; **Send again** replays it. **Test recipient** switches the sample customer — name, plan, language variant and cascade follow; a recipient without the app gets no push and the surface says why.
- The channel cards' and the Delivery step's **Send test** buttons open the same dialog with their surface highlighted, instead of a toast.
- Fixed: personalised values in a push preview no longer break onto their own lines, and the push card's app line no longer stretches to the window height. The e-mail template's button is turquoise (`--cta`, 4.63:1) instead of white on orange (2.59:1), as V3/V4 require.
- Tests: `tests/specs/testsend.spec.js` (5 specs); the brand audit adds the campaign, journey and no-app test sends.

## v58 — 23 Oct 2026
**Prototype wording removed** (decision X8). The *Prototype* pill in the top bar and on the user manual, the *⚗ Simulation · demo only* badge and its dashed strip on the Journey Builder and Journey Monitor, and every on-screen "prototype" sentence (hints, toasts, tour notes, Release & licences, the embedded manual) are gone. The event and clock controls (Send event, Advance 1 day / 5 days, Reset, Day n) stay as a plain toolbar row. Ids, classes and `data-tour` hooks are unchanged; `tests/specs/journey.spec.js` and `manual.spec.js` now assert the absence of the badge and the word.

## v57 — 24 Sept 2026
**Guided tours for Journey and Program** (decision X7).
- **Build your first journey** (marketer, admin; 15 steps): *Create your journey* with `balance_low` → the canvas → a Delivery with the journey's own SMS text → a Wait for event (`offer_accepted`, 1 day) → an *accepted* branch to the goal and a *timeout* branch to a push reminder → Validate → Activate → a test event in the simulation strip → Journey Monitor.
- **Group work in a program** (marketer, admin; 9 steps): *Q4 Retention push* with owner, period, a 5,000-conversion goal and a 2-per-week contact cap → Save → members → Timeline → Overview.
- **Follow a program** (CMO, approver; 4 read-only steps): dashboard → program list → goal progress → timeline.
- Getting started: *Build a journey* and *Group work in a program* are live for marketers (no longer *coming soon*); *Follow a program* replaces *Program results* for the CMO and joins the approver's list. All three tick from app state. The ? menu lists the new tours with their status.
- Same engine: one optional `resume(step)` hook lets a tour restart at *New journey* / *New program* after a reload. `data-tour` hooks on the palette buttons, the simulation strip and the program's goal tile.
- Tests: `tests/tour-journey.js` and `tests/tour-program.js` — end to end with *Do it for me* / *Next*, by hand, resume, the ? menu, roles; screenshots in `tests/shots/`.

## v56 — 24 Sept 2026
**Campaign readiness: ready to submit** (decisions C17–C20). The type rename, the goal chip and the connected stepper of the same brief shipped in v55.
- **Ready to submit: n of 6** (5 for Information) replaces *readiness n/7*. Approval is no longer an item; the Approval step shows the approval state — grey not submitted, amber pending, green approved, red rejected.
- **Communication rules** and **Schedule** start with no option chosen: *Apply the standard rules* / *Customise for this campaign*, and *Run now* / *Schedule*. Ever-submitted demo campaigns keep their values.
- **The readiness side panel is gone**; step content uses the width. A step's tooltip lists what is missing; empty required fields are marked once the step has been left; Summary opens with *Before you can submit* with links to the step and field; *Submit for approval* with anything missing opens that list as a dialog. Save is never blocked.
- Content readiness checks every required slot (subject for e-mail, title for push and pull cards, the body everywhere) and variant B.
- **Target audience** counts only the segments you added; global exclusion lists get their own line.
- Tests: campaign.spec replaces the panel specs with readiness, explicit-choice, missing-marks, Summary/dialog and jump specs; the first-campaign tour's rules and schedule steps wait for the choice (and *Do it for me* makes it); the brand audit adds the rules, schedule, Summary and dialog states.

## v55 — 24 Sept 2026
**Campaign editor: Information type, goal chip, connected stepper** (decisions C14–C16).
- The campaign type **Info** is now **Information** everywhere it is shown — type chips, the list's Type filter, the editor header, Summary, tooltips, the readiness panel, Parameters' overlap rule. The **Info** step keeps its name. Demo data migrated.
- The Goal field is gone from the Info step. The goal is a **header chip** (*Goal: Retention*) that opens a popover of the five goals; *Skip* campaigns read *Set goal*. Summary shows it.
- The **stepper is one connected path**: green ✓ and a green connector for steps whose readiness item is met (Summary when all are), orange for the current step, amber for a visited step that still needs something, grey otherwise. It refreshes as you type, with the readiness panel. An Information campaign shows seven steps. The stepper fits one line at 1280 px with the menu open.
- Fixed: opening Summary on a new campaign before Schedule threw an error.
- Tests: campaign.spec picks goals from the header chip, checks the Information stepper and a new spec for the stepper colours; the brand audit adds the stepper states and the goal popover (8,075 text nodes, all AA).

## v54 — 24 Sept 2026
**The goal replaces Campaign Type, Category and Sub Category in Info** (decision C13). The objective picked on *Create your campaign* now sets all three (`CAMP_GOAL`; Acquisition files under Onboarding); the Info step shows it as one Goal chip row, changeable there. Summary shows Goal. The first-campaign tour's type step points at the goal. Tests: campaign.spec selects goals instead of the type select and checks the three selects are gone.

## v53 — 24 Sept 2026
**User manual brought up to date** with v45–v52. The role table lists what each role actually sees (Getting started, Journey Monitor for executives, approvers without Segments and Surveys, Decision API for admins; Offers and Policies hidden). The campaign list, Targeting (Include / Exclude), Channel & content (cards, placeholder chips, Attach survey, Send test, Variants), Communication rules (override, Use it / Log it), Schedule, Approval, Segments (Preview rows, Save & new, exclusion lists), Journey Builder toolbar and panel, Journey Monitor, Reports, Operation analysis's Source filter and journey links, and the Parameters page now match the screens. Dashboard presets per role are stated. Re-embedded in `index.html`.

## v52 — 24 Sept 2026
**Journey list and "Create your journey"** (decisions J1, J2, O12).
- **Journey Builder opens on a Journey List** built from the campaign list's components: search, status chips, Advanced filters (program, trigger type, delivery channel, owner, datamart, updated range), a validation indicator per row, trigger with its event or segment, steps, version, inside / entered / converted / conversion rate, updated and owner; Open plus Monitor · Execution report · Copy · Pause / Resume.
- **Create your journey**: a centred screen like the campaign one — name, description, three trigger cards each revealing its follow-up field, Start building (a Draft with the entry step on the canvas), and a template strip.
- The canvas gets **‹ Journey list**; the dropdown stays as a quick switcher; the journey-list modal, its *List* button and the create modal are gone. Breadcrumbs follow the list and the open journey.
- **Operation analysis** shows journey deliveries: a Source column (Campaign / Journey), a Source filter, journeys in the picker, links to the journey.
- Tests: `tests/jlist.js` (new); journey.spec, srv.js, ops.js, the screenshot spec and the brand audit follow the list.

## v51 — 24 Sept 2026
**Offers and Policies hidden from every role** (decision X6). Their menu entries are hidden by one `HIDDEN_VIEWS` set in `applyRole()`; the pages, their render functions and their `data-roles` stay in the file, so taking a name out of the set brings a page back. The journey Offer step's *Open offer* link is hidden with it; the campaign Offer step is unchanged. The menu is two entries shorter.

## v50 — 24 Sept 2026
**Demo campaigns in the approval loop.** Two seeded campaigns so the Marketer strip, Needs attention and the approver tour are not empty in a demo: **2004 · 5G upgrade reminder — e-mail** (Pending approval, submitted by another marketer, waiting 3 days) and **2613 · Win-back 15 % — autumn** (sent back by the approver with a note, back in Draft). The marketer's *Needs your action* now reads "1 draft · 1 rejected" and *Waiting for approval* "1 · oldest waiting 3 days"; the approver can run *Review and approve a campaign* without first running the marketer tour. Neither campaign has sent, so no aggregate figure changes.

## v49 — 24 Sept 2026
**Dashboard KPIs readable at operator scale** (decisions D13, D14).
- Aggregate figures on the dashboard (strip and panels) and on Reports go through one `scaleRows()` with `DEMO_SCALE = 1900`: ≈ 2.4M delivered, 55K converted customers (2.3 %), 19K extra conversions (35 %), ₴ 40M revenue, ₴ 2.7M spend, ROI 4.1x over 30 days. Row-level screens keep the 30-customer demo set. A *Demo figures at operator scale* pill sits next to *as of*. Unit economics: ₴ 720 per conversion, ₴ 1.10 per message; ROI = net ÷ spend.
- **Converted customers** replaces *Conversions*: the unit after the number, "2.3 % of delivered · 2.4M delivered" underneath, a tooltip saying what is counted. **Extra conversions from campaigns** replaces *Incremental*: a two-segment bar (baseline grey, incremental turquoise) summing to the converted total, "n would have converted anyway · n thanks to campaigns", the share of all conversions, and a computed control-group tooltip. Revenue shows the average per conversion, ROI shows net and spend; every tile's second line carries a denominator or a comparison.
- **Delta**: a zero change renders "no change vs prev. N d" in muted text with no arrow; a change that rounds to 0.0 % shows two decimals. Previous-period seeds no longer collide, so a ratio never reports a false "no change".
- `tests/specs/dashboard.spec.js` covers the executive strip, the bar, the scale pill and the no-arrow rule; the brand audit adds the executive dashboard.

## v48 — 24 Sept 2026
**Light chrome** (decision V7). The left menu, top bar and footer drop the solid navy / lilac fill for a translucent lilac wash over the page (menu 8 %, bars 14 %, active row 22 % with the orange bar), with dark ink text and white controls. No colour token changed value; `--bar-bg`, `--nav-bg`, `--nav-hover`, `--nav-active` and `--chrome-line` are new. The brand audit now composites translucent backgrounds before measuring.

## v47 — 24 Sept 2026
**Marketer dashboard strip** (decisions D11, D12). The Marketer preset's headline tiles are the state of the marketer's work instead of portfolio totals: **Needs your action** (drafts, rejected, without content, ending within 7 days), **Waiting for approval** (oldest wait), **Going out this week** (scheduled sends, next one named), **Live**, **Top campaign** (best conversion rate; flags campaigns below average). Every tile opens what it counts. Campaign performance — where opened and clicked live, per campaign — is now the marketer's first panel. Ops and Executive strips are unchanged. `tests/specs/dashboard.spec.js` guards the three presets.

## v46 — 23 Sept 2026
**Operation analysis and Surveys.** Two modules of the current product brought into the redesign, one commit each.
- **Operation analysis** (Operate, after Reports): one screen instead of the five report grids (Delivery, Elimination, Promotion, Active Promotions, Survey Result). A scope bar — period, searchable campaign picker, channel, campaign status, Reset — filters all four tabs and survives tab switching; each tab has a summary strip on the dashboard's tile markup.
  - **Deliveries**: one row per execution; technical ids hidden until *Show technical IDs* or the column chooser. **Eliminations**: a breakdown by rule that shares `ELIM_REASONS` with the dashboard funnel; a bar filters the grid. **Promotions**: *Active only* replaces the Active Promotions screen; recipient details masked unless an admin reveals them.
  - One grid for every tab: column chooser with reorder, sort, resizable columns, sticky header, the NOT/AND/OR builder behind *Advanced filter* with a chip per condition, CSV export of what is on screen, Excel as a disabled concept, in-memory saved views, 50-row pages, a side panel with every field and links to the campaign, and an empty state per tab.
  - **Results** on the campaign list and the editor header opens it pre-filtered to that campaign. Reports and Operation analysis each say which is the aggregated and which the row-level view.
- **Surveys** (Audience & content, after Segments): a narrow native module instead of LimeSurvey. List, and a workbench editor with definition, up to ten questions of six types (NPS, CSAT, Rating, Single, Multiple, Free text), per-option scores, one branching rule per question, a second language, and a customer preview on mobile or Web Self Care.
  - **Attach survey** on every campaign channel card and on the journey Delivery step: `{{SURVEY_LINK}}` for SMS, e-mail and push; rendered in the card for In-App, Web Self Care and Chatbot.
  - **Results** in Operation analysis › Surveys: responses, response rate, average score, completion, an NPS panel with the split and the trend, one chart per question, the latest free-text answers, and the response grid with the full answer set.
- Demo data: a seeded 90-day execution history from the campaigns' 90-day totals; eliminated customers over the dashboard's reasons; promotion codes on five Offer campaigns; an NPS after the renewal offer and a three-question CSAT after service messages, with 287 generated responses; nothing names a real person.
- Tests: `tests/ops.js` and `tests/srv.js` walk the two modules; navigation and screenshot specs cover them; the brand audit adds both views and seven deep states, skips text scrolled out of a scrolling container and measures text on gradient surfaces (8,053 text nodes, all AA).

## v45 — 23 Sept 2026
**Review round 4 (Toplantı 4).** Six changes, one commit each.
- **Dashboard headline strip — business outcome only.** Executive: Campaigns (active · ended), Conversions (rate), Revenue, ROI (net contribution) and Incremental (vs control group, share of total), each with a sparkline of the period and the vs-previous delta. Revenue and ROI are demo figures derived from the conversions and say *BSS feed, demo*. Marketer and Ops come down to five tiles; no preset shows Delivered, Opened or Clicked totals.
- **Campaign performance** replaces Top campaigns: every campaign in the period with Status, Targeted, Delivered, Opened, Clicked, Conversions, Conv. rate and Revenue, sortable. A row opens that campaign's funnel, eliminations, channel split and control-group uplift inside the panel; × returns to the table.
- **Live now** reads at a glance: a status bar, dot and icon per counter, with a word for what the colour means. Numbers stay dark; amber and red appear only above zero.
- **Create your campaign**: + New campaign opens a centred creation screen (name, objective cards, push or pull, Start building, a template strip of the three most recent campaigns, and a skip link). The stepper appears once the draft exists. The first-campaign tour gains a step for it (17 steps).
- **Marketing-toned copy**: a heading per editor step (*Tell us about your campaign* … *Ready to launch*) and warmer empty states. Stepper labels, field labels and `CAMP_STEPS` are unchanged.
- **Demo data without real names**: one `DEMO_USERS` constant of fictional users; sample customers with masked ids, `+90 5XX` numbers and `@example.com` addresses.
- Tests: three creation-screen specs, a step-heading spec and `demo-data.spec.js`; the brand audit now also measures the creation screen, the empty campaign list and the dashboard's campaign detail (8,958 text nodes, all AA).

## Unreleased — 22 Sept 2026
- **User manual in the prototype**: a button in the top right opens `docs/user-manual.md`, rendered in a dialog with a contents list. The markdown is embedded in `index.html`, so a downloaded single file carries its manual with no server and no network. `tools/embed-manual.js` re-embeds it after an edit and the test suite fails if the two drift apart.
- `docs/`: product description, user manual, and the meeting notes (Turkish) behind each iteration.
- `tests/`: Playwright regression suite (56 specs) over `index.html` plus reference screenshots of the main screens.

### Fixed
- The prototype opens on the **Dashboard** instead of the Journey Builder, matching how the Dashboard is described everywhere else. The journey canvas is now fitted the first time the builder is opened rather than at boot, because `fitView` measures the SVG and it is 0x0 while the view is hidden; later visits keep the pan and zoom the user left behind.
- **Escape** now closes the segment assistant dialog, like every other dialog in the prototype.

## v44 — 23 Sept 2026
**Etiya brand kit applied.** A visual re-skin through the CSS custom properties: no layout, wording, flow or behaviour changed.
- **Colour**: primary navy `#242441` and lilac `#5D5D8D`, secondary orange `#F58220`, complimentary turquoise, and the kit's grey family. The top bar and footer are lilac, the left menu is navy with a lilac active row and an orange left bar. **Orange is accent, turquoise is action** — orange never carries white text, turquoise backgrounds only in the darkened CTA shades.
- **Type**: Roboto 400/500/700 replaces Open Sans, on the kit's scale (body 14/20, card titles 22/28 medium, section headings 16/24 medium, labels 12–14 medium, 700 only for numbers that must dominate).
- Journey step tints, chart series, the Gantt, e-mail and phone previews, code blocks and the simulation strip were all re-toned into the palette; no old palette value survives anywhere in the file.
- **Three kit values were darkened** because they do not reach AA as text backgrounds: the CTA `#00879A` → `#00818F` (4.26 → 4.63:1), the orange ink `#B3610F` → `#9E560D` (4.04 → 4.94:1), and status ok `#2E7D32` → `#2A7230`.
- `tests/brand-audit.js` measures the rendered contrast of every text node across every page at two widths with the menu open and collapsed: 8047 nodes, all AA.
- See `docs/brand.md` for the palette, the token map and the type scale.

## v43 — 22 Sept 2026
**Datamart catalogue.** Administration › Datamart was a disabled placeholder; it is now a data catalogue rather than a table-settings screen.
- **List** of every datamart with type, key column, size, last load and a health pill (fresh / stale / failed), what uses it, and its relationships in plain words. Labelled actions; Delete is disabled with the reason when something depends on it.
- **Overview** — KPIs, the editable description, "used by" links into the real segments, campaigns and journeys, and a small relationship diagram.
- **Columns** — the core screen. One row per attribute, grouped and collapsible, with label, type, roles, privacy, fill rate, distinct count and usage. A side drawer documents one column: labels EN/TR, group, type, predefined mapping, roles, category + allowed values, privacy and masking with a live example, a profile computed from the rows, and who filters on it. Bulk edit for group, privacy, masking and category.
- **Data** — preview with a column profile, search and filter. Masking follows each column's privacy, with a "View as marketer" toggle; the admin otherwise sees values unmasked.
- **Relationships** — defined here and validated on type; segments can only join through them.
- **Load & refresh** (concept) — source, schedule, simulated run, load history with schema-change notes, and a danger zone that needs the datamart name typed and is blocked on the default main.
- **Segments read the catalogue**: the filter column picker is grouped by attribute group, shows the label with the technical name, marks personal columns and keeps a "recently used" group, so it stays usable at 500 columns. A column marked as a category switches its filter to `in` with a value list.
- **Dashboard**: the admin preset lists stale or failed datamarts under "Needs attention", linking to their Load & refresh tab.
- Profiles (fill %, distinct, top values, min/max/mean) are computed from the demo rows, not hard-coded. `DM_COLS` / `EVENT_DM_COLS` / `colsOf()` are now derived from the catalogue.

## v42 — 22 Sept 2026
**Guided tours + Getting started.** An onboarding layer over the existing screens; nothing about the product itself changed.
- **Getting started** page under Home, per role, with a progress bar. Items tick themselves off from real app state — a segment you actually saved, a campaign that actually reached *Pending approval* — not merely from having watched a tour. Journey and Program items are listed as "coming soon".
- **Guided tours**: a dimmed page, a spotlight on the element, and a dark card with the explanation, a step counter and a progress bar. Tours are interactive — they move on when you do the step, not when you press Next. On a waiting step the primary button is **Do it for me** and performs the step, so the whole tour can be demoed end to end; **Show me where** flashes the control instead.
- Five tours: *Create your first campaign* (16 steps, marketer), *Create a segment*, *Review and approve a campaign* (approver), *Read the dashboard*, *Admin setup*.
- **?** button in the top bar: tour list with status and restart, Getting started, the user manual, and a "Show tips on first visit" switch.
- First visit per role shows a welcome card; a tour left halfway offers to resume. Progress is kept in `localStorage` under `ecm-tours-v1`, with an in-memory fallback when storage is unavailable.
- `?notour` in the URL suppresses everything that starts on its own; so does `navigator.webdriver`, which keeps the test suite clean.

## v41 — 22 Sept 2026
- Brand name corrected to ETIYA everywhere (logo, footer, campaign labels, role names).
- Journey Builder and Journey Monitor: simulation controls moved into a marked "Simulation · demo only" strip so demo clock/event controls are not mistaken for product features.

## v40 — 21 Sept 2026
- Program module: list, Overview, Timeline (Gantt), Members picker, Settings (goal, contact cap, summary report).
- Dashboard: Opened / Clicked headline KPIs (8-tile strip).

## v38–39 — 21 Sept 2026
- Dashboard (Home) with role presets, live counters, needs-attention list, trend, funnel & eliminations, channel/category breakdowns, top campaigns/journeys, control-group uplift.

## v37 — 21 Sept 2026
- Visual pass: stronger type scale, two greys, bordered cards with tinted section headers, 36px inputs, table headers, 8-pt spacing.

## v35–36 — 21 Sept 2026
- Segment editor rebuilt as a workbench (definition left, audience right) with live Audience insight charts; assistant moved to a dialog; result rows on demand.

## v33–34 — 21 Sept 2026
- Template = design / content = text: Templates module moved to Administration; slots per channel; content written per delivery with live render; copy content from campaign.
- Segment result panel opens only after Search (superseded by v35).

## v31–32 — 21 Sept 2026 (meeting 3)
- Info: configurable Objective/Description/Brand, push/pull channel groups + MMS, priority for pull/TM only, pre-sent period moved to Parameters.
- Targeting redesign; A/B and Dynamic as independent switches; Approval as its own step; Reports page; status colours; tooltips everywhere.

## v29–30 — 18 Sept 2026 (meeting 2)
- Segments two-screen; groups in Parameters; campaign flow flattened (Channel & content · Rules · Schedule as steps); Offer skipped for Info; promo code; execution log removed; Copy-target and event-triggered removed from campaign.

## v20s — 16–17 Sept 2026 (meeting 1)
- Role views, collapsible menu and panels, breadcrumb, labelled actions, readiness layer, Etiya palette, exclusion redesign, NL filter assistant.
