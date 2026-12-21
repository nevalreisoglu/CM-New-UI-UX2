# Decision log

Every product decision behind the prototype, with the reason. Newest section last.
Source meeting notes are in `docs/meetings/`. When a new decision is taken, append it
here with its date and source — this file is the project's memory.

Status: **Settled** = do not reopen without an explicit ask · **Open** = still to be decided.

---

## Campaign model

| # | Decision | Why | Status |
|---|---|---|---|
| C1 | **Delivery is not a separate module.** It lives inside the campaign, as the "Channel & content" step. | Users were creating a campaign and then hunting for a second object to make it actually send. One object, one flow. | Settled |
| C2 | **Push and pull channels cannot be mixed in one campaign** (`CH_KIND`). | They have different rules, different timing and different success metrics; mixing them made the rules step incoherent. | Superseded by C23 |
| C3 | The campaign editor is a **stepper with all stages visible**: Info · Targeting · Offer · Channel & content · Communication rules · Schedule · Approval · Summary. | Reviewed positively in every session — the marketer sees the whole path from the first screen. | Settled |
| C4 | **Readiness is advisory, never blocking.** `campReady()` shows what is missing; the user can still move between steps and save a draft. | Campaign setup is not linear in real life; hard gates force fake data entry. | Settled |
| C5 | **Approval is its own step**, with an approver list (`APPROVERS`) and a visible approval history. | Maker/checker is a compliance requirement at operators; burying it in Summary hid it. | Settled |
| C6 | Objective, Description and multi-brand are **configurable** (`CAMP_CFG`) — switched on per installation in Parameters. | Operators differ in how much they capture up front. | Settled |
| C7 | Rule defaults (`RULE_DEFAULTS`), sender/gateway settings and the campaign-form switches live in **Parameters**, not in the campaign. | They are administration, set once, not per-campaign choices. | Settled |
| C8 | "Campaign pre-sent period" moved out of Info into **Parameters**. | It is a system-wide setting, not a campaign attribute. | Settled |
| C9 | The **new-campaign screen is centred and minimal** (max ~720 px, one column): name, objective cards, push/pull, one CTA. The stepper appears only after the campaign exists. | Toplantı 4 — the left-aligned form felt unfocused; agent-creation screens were the reference. | Settled |
| C10 | Product copy moves toward **marketing language** — "Create your campaign" rather than "New campaign"; step headings phrased as questions. Stepper labels stay short. | Toplantı 4 — the audience is marketers, not operators. | Settled |

## Templates and content

| # | Decision | Why | Status |
|---|---|---|---|
| T1 | **Template = design, content = text.** A template defines the slot structure and layout for a channel and is admin-owned; the text that fills the slots belongs to the delivery. | The earlier version mixed the two, so every copy change meant a new template. | Settled |
| T2 | Slots are defined per channel (`SLOT_DEFS`); a delivery fills them (`slotsFor`), with an A/B variant (`slotsB`, `bodyAlt`) and dynamic content (`dynOn`) as options on the same structure. | Keeps A/B and personalisation inside one object instead of duplicating deliveries. | Settled |
| T3 | Templates show **where they are used** (`tplUsedBy`) before they can be changed. | Admin-owned assets need an impact view. | Settled |

## Targeting and segments

| # | Decision | Why | Status |
|---|---|---|---|
| S1 | Segments belong to **segment groups**. | Mirrors how operators organise their audience library. | Settled |
| S2 | The segment create screen is a **workbench**: criteria on the left, live results and charts on the right (`renderSegInsight()`), not an empty result panel waiting for a run. | The split screen wasted half the viewport on first open; results now teach while you build. | Settled |
| S3 | **No text/assistant input inside the audience column.** The natural-language assistant is a dialog (`#seg-nl-modal`) launched from a button. | Two input surfaces for the same thing confused the screen; name/description were duplicated. | Settled |
| S4 | **Exclusions are channel-scoped.** | A do-not-contact rule for SMS should not silently remove the customer from an e-mail campaign. | Settled |

## Dashboard (executive / CMO)

| # | Decision | Why | Status |
|---|---|---|---|
| D1 | The top strip carries **4–5 high-level metrics only**: campaign count · conversion (and rate) · revenue · ROI · incremental. | Toplantı 4 — "seeing total clicks across all campaigns is no use to me; it is just clutter." | Settled |
| D2 | **Delivered · Opened · Clicked and other operational metrics move to the per-campaign breakdown** — columns in the campaign table, detail panel on selection. | Same reason; they are meaningful per campaign, meaningless summed. | Settled |
| D3 | **Incremental and ROI are the headline value metrics**, computed against the control group and labelled as such. | They answer "what did you actually achieve". | Settled |
| D4 | "Live now" uses **status colour and a dot/icon per row** — delivered green, in progress turquoise, queued amber, failed red. | Toplantı 4 — the panel was uniformly navy and unreadable at a glance. | Settled |
| D5 | Panels can be **hidden and re-added**, from a fixed set of templates. No free-form panel builder, no multiple boards. | Liked in review, but the product must not drift into BI. No further work planned on this. | Settled |
| D6 | Panel presets differ by role (`dbPreset()`). | A CMO and a marketer open the same view expecting different things. | Settled |

## Programs

| # | Decision | Why | Status |
|---|---|---|---|
| P1 | A **Program is a business initiative**, not a folder: it has a goal with a target metric, a contact cap, member campaigns and journeys, and a Gantt timeline. | Operators plan by initiative and need to see overlap and contact pressure across it. | Settled |
| P2 | Goal progress is computed against the goal's own metric (rate metrics as rates, absolute metrics as totals). | An early version divided a rate by a count. | Settled |

## Visual design

| # | Decision | Why | Status |
|---|---|---|---|
| V1 | The **Etya brand kit** is the palette: Primary `#242441` / `#5D5D8D`, Secondary orange `#F58220` / `#F9AA56`, Complimentary turquoise `#00B5CB` / `#37DBDF`, Greys `#DFE1DF` / `#EBECEB`. Roboto. | Doğukan's brand kit, adopted in Toplantı 4. | Settled |
| V2 | **Header and footer use Primary Light** `#5D5D8D`; the left menu is Primary Dark with a lilac active row and an orange left bar. | Decided with the kit; the white header read as unfinished. | Superseded by V7 |
| V3 | **Primary buttons are turquoise** (`#00879A`, hover `#00707E`, white text). Green buttons are gone. | Toplantı 4. The bright `#00B5CB` fails contrast with white text (2.5:1) — never use it as a button background. | Settled |
| V4 | **Orange is an accent and tint, not a text background**: bars, 3px markers, icon accents, and tinted surfaces with `#B3610F` text. | Contrast. | Settled |
| V5 | Stronger typography and visible boxes: clear section headings, card header strips, bordered panels. | Earlier versions read as flat and low-contrast. | Settled |
| V6 | Every text/background pair must pass **AA (≥ 4.5:1**, ≥ 3:1 for large semibold). | Operator procurement checks this. | Settled |

## Prototype scope and honesty

| # | Decision | Why | Status |
|---|---|---|---|
| X1 | Journey simulator controls are labelled **"⚗ Simulation · demo only"**. | They must not be mistaken for a product feature in a customer demo. | Superseded by X8 |
| X2 | Guided tours + a Getting started surface, Insider-style, starting from the first campaign. | Designed, to be implemented. | Open |
| X3 | The ECM **Datamart** module is designed and scoped. | To be implemented. | Open |
| X4 | **DVH is out of scope** for now. | The product has not been seen by the team yet. | Open |

## Review round 4 — implementation (23 Sept 2026, v45)

Decisions taken while building the Toplantı 4 changes (D1–D4, C9, C10), with the review on 23 Sept 2026 as the source.

| # | Decision | Why | Status |
|---|---|---|---|
| D7 | **Revenue and ROI are demo figures, labelled as such.** Revenue = conversions × ₴186; ROI = incremental revenue ÷ sending cost (₴0.06 per message sent); the ROI tile's second line is the net contribution. Both tiles carry *BSS feed, demo*. | The prototype has no billing feed. A stated formula keeps the numbers honest and consistent with the incremental figure, and the note stops them being read as live. | Figures superseded by D13 |
| D8 | The **Marketer and Ops strips** are Customers reached · Conversions · Conversion rate · Waiting on you · Live. Delivered goes too, not only Opened and Clicked. | D1/D2 apply to every preset: a summed Delivered is the same noise as a summed Opened. Five tiles, like the Executive strip. | Settled |
| D9 | **Top campaigns becomes Campaign performance**, full width: every campaign in the period, sortable, Opened and Clicked shown as rates of delivered. A row opens the campaign's funnel, eliminations, channel split and uplift **in the same panel**; × returns to the table. | D2 moves the operational metrics here, so the table must hold them all. Opening in place keeps the reader on the dashboard; the editor is one click away. By category and Top journeys become half-width so the grid has no holes. | Settled |
| D10 | **Live now: colour only when there is something to say.** Approval is amber only above zero; failed deliveries are red above zero and green "none" at zero. Every colour comes with a word; numbers stay dark. | D4, without turning a zero into an alarm. Colour alone fails colour-blind readers. | Settled |
| C11 | **Creation-screen choices only pre-fill.** Upsell / Cross-sell → category Upsell; Retention → Retention; Winback → Win-back; Informational → type Info; Acquisition has no matching category and leaves it to Info. Push starts on SMS, pull on In-App. The name is required before Start building. | C9 asks for a focused first step, not a second form: everything stays editable in Info, and the editor, the steps and the readiness rules are untouched. `campOpen(null)` (the skip link) still opens the form directly. | Settled |
| C12 | **One heading per step** above the step's content (*Tell us about your campaign* … *Ready to launch*); `CAMP_STEPS` and the stepper labels are unchanged. Empty states say what to do next; field and button labels are not reworded. | C10, while keeping navigation short and field labels precise. | Settled |
| X5 | **Demo data names no real person.** Users come from one `DEMO_USERS` constant of fictional names; the signed-in user is Ayşe Demir in every role view. Sample customers have masked ids (`CUS-****nnnn`), `+90 5XX XXX nn nn` numbers and `@example.com` addresses, mapped consistently across datamarts so joins still work. The role picker reads just Marketer / Approver / Admin / CMO / Executive. `tests/specs/demo-data.spec.js` guards it. | The prototype is shown to customers. | Settled |

## Operation analysis and Surveys (23 Sept 2026, v46)

Two modules of the current product that the redesign had not carried over: the operational report grids and the LimeSurvey-based surveys. Source: the task brief of 23 Sept 2026.

| # | Decision | Why | Status |
|---|---|---|---|
| O1 | **One Operation analysis screen instead of five report screens.** Delivery, Elimination, Promotion, Active Promotions and Survey Result become one view in Operate (after Reports) with four tabs: Deliveries · Eliminations · Promotions · Surveys. Active Promotions is the *Active only* switch inside Promotions, not a menu item. | Five raw grids with the same filter strip made users hop between screens to answer one question about one campaign. Customers use these reports often, so the grid's power stays — the change is a layer of context above it. | Settled |
| O2 | **One scope bar above the tabs** — period (7 / 30 / 90 days, like the dashboard), a searchable campaign picker, channel, campaign status, Reset — applied to every tab and kept when switching tabs. The status filter is the *campaign* status, because it is the one status every tab shares. | The old screens had no period and no campaign filter; the question is almost always "this campaign, lately". | Settled |
| O3 | **Technical ids are hidden by default** (Communication, Delivery, Execution, Main DM, Operation, Channel, Campaign, Response and Survey ID) and reachable through the column chooser and a *Show technical IDs* switch; the side panel always shows them. | The old grids led with ids; marketers read campaign, channel, dates and counts. Support staff still need the ids, one click away. | Settled |
| O4 | **The NOT/AND/OR builder moves behind an Advanced filter button** and opens in a panel; each active condition shows as a chip with ×. NOT applies to one condition; AND / OR join left to right, as in the current product. | A permanent strip took space on every visit for a feature used on few. Chips keep active filters visible. | Settled |
| O5 | **Recipient details are masked** (`a•••@example.com`, `+90 5•• ••• 12 34`) in the grid, the panel and the CSV; only an admin can reveal them, with a switch. Nothing reproduces the current product's real addresses. | The Promotion Result screen shows real people's e-mail addresses; the prototype is shown to customers and privacy is a column property (Datamart). | Settled |
| O6 | **The elimination breakdown and the dashboard funnel read one constant** (`ELIM_REASONS`: consent / opt-out, channel cooldown, exclusion lists, type overlap, pre-sent period, with their shares). Clicking a bar filters the grid. | Two screens that disagree on why customers were removed would undo trust in both. | Settled |
| O7 | **Operation analysis rows are a dated 90-day execution history**, built once from each campaign's 90-day dashboard totals and spread over the days its period overlaps the window. The 90-day view agrees with the dashboard; 7 and 30 days are slices of the same history, so they can differ from the dashboard's per-period demo figures, which are not date-aware. | A row-level screen must never show a send before a campaign started. Where the two demo models differ, the dated one is the honest one. | Settled |
| O8 | **Results** on the campaign list (campaigns that have run) and in the editor header opens Operation analysis on Deliveries, filtered to that campaign, on the shortest period that holds its executions. | The most valuable entry: from "my campaign" to "what happened", without re-typing a filter. | Settled |
| O9 | **Saved views are in memory only** in the prototype (scope, tab, columns, filters), with a note that the product saves them per user. | `CLAUDE.md`: no browser storage. | Settled |
| O10 | **CSV export is real** — it writes the filtered, sorted rows and visible columns; **Excel is a disabled concept** with a tooltip. | CSV proves the grid is the source of the file; Excel needs the reporting service. | Settled |
| O11 | **Reports and Operation analysis say which is which** in one line at the top of each: Reports is aggregated and chart-led, Operation analysis is row-level. | The distinction must be visible to a customer clicking through, not only in a manual. | Settled |
| SV1 | **A native, narrow survey capability instead of LimeSurvey.** | Responses land in the Event DataMart and become segmentable (detractors, unhappy CSAT answers) like any other feedback; LimeSurvey kept them in a separate tool with a separate login. Most operator surveys are NPS or CSAT with one or two follow-ups. | Settled |
| SV2 | **A survey is content, not a campaign type.** It is attached per channel in *Channel & content* and on a journey Delivery step. Push channels (SMS, e-mail, push) get a personal `{{SURVEY_LINK}}`; pull channels (In-App, Web Self Care, Chatbot) render the questions inside the card. Not offered on telemarketing. | Keeps one campaign flow (C1, C3) and the template/content split (T1). A call script cannot carry a link. | Settled |
| SV3 | **Deliberately small builder**: six question types (NPS 0–10, CSAT 1–5, Rating, Single, Multiple, Free text), at most **ten questions**, **one branching rule per question** ("if the answer is X, skip to question N / the end"), reorder with ↑ ↓. No pages, no drag-and-drop, no logic canvas, no quotas or panels. | Completion drops with every question after the first few and most customers answer on a phone. Anything larger is a research platform, which ECM is not. | Settled |
| SV4 | **Scoring is optional per survey**: NPS, CSAT and rating answers count as their value; choice options carry the score the author gives them. The result description is the NPS category, else a CSAT band (satisfied / neutral / dissatisfied). | Matches the current product's Total Score and Result Description without a scoring language. | Settled |
| SV5 | **Survey results live in Operation analysis › Surveys**, not on a separate results page: response, response rate (of delivered with the survey), average score, completion, NPS with its trend, one chart per question, and the response grid with the full answer set in the side panel. | Same scope bar, same grid, same export — and the same place people already look for Survey Result today. | Settled |
| SV6 | **Surveys are authored by marketers and admins**; approvers and executives do not see the Surveys page. Approvers see results in Operation analysis. | Same split as Segments: audience and content authoring is not approver work. | Settled |

## Marketer dashboard strip (24 Sept 2026, v47)

Source: owner review of the Marketer preset on 24 Sept 2026 — "the cards on the marketer tab are not meaningful".

| # | Decision | Why | Status |
|---|---|---|---|
| D11 | **The Marketer strip is the state of the marketer's work, not portfolio totals**: Needs your action (drafts, rejected, without content, ending within 7 days) · Waiting for approval (with the oldest wait) · Going out this week (scheduled sends, the next one named) · Live · Top campaign (best conversion rate, with how many campaigns are below average). Every tile opens what it counts; Top campaign opens that campaign's detail. Colour only above zero, always with a word (D10). Supersedes D8 for the Marketer preset; the Ops and Executive strips are unchanged. | Customers reached, Conversions and Conversion rate summed over every campaign are the same noise D1/D2 removed from the executive strip, and a 2.3 % rate averaged over Info and Offer campaigns means nothing. A marketer's morning questions are "what is waiting on me, what is stuck, what goes out today, is anything underperforming". | Settled |
| D12 | **Opened and clicked stay per campaign, and stay visible.** The customer likes them; they are meaningful per campaign, meaningless summed. They live in Campaign performance (count and rate of delivered), in the campaign detail funnel, in Reports and in Operation analysis › Deliveries — not in any headline strip. For the marketer, **Campaign performance is the first panel** under the strip, above Live now. | Keeps D2 and answers the customer's ask in the same move: the table is where opened/clicked make sense, so the marketer lands on it. | Settled |

## Chrome surfaces (24 Sept 2026, v48)

Source: owner review on 24 Sept 2026, with Murat's competitor benchmark — "the full dark fill on the left menu and the top/bottom bars tires the eye and keeps pulling attention to the left; competitors no longer use solid dark chrome".

| # | Decision | Why | Status |
|---|---|---|---|
| V7 | **The menu and the bars are a translucent lilac wash, not a solid dark block.** Top bar and footer: `rgba(93,93,141,.14)` over the page; left menu: `.08`; hover `.12`; active row `.22` with the orange left bar and navy semibold text. All chrome text is dark ink (`--ink`, `--ink-2`); controls on the bars (role picker, language, ?, User manual) sit on white. Supersedes V2. The brand colours are unchanged — the same lilac at a lower alpha. | The dark menu was the heaviest element on every screen and competed with the content. A light wash keeps the brand present, lets the content lead, and is where the benchmark and the Agentic AI screens are. `--ink-3` fails on the bars (3.9:1), so captions there use `--ink-2` (6.4:1+). | Settled |

## Dashboard KPIs at operator scale (24 Sept 2026, v49)

Source: owner review on 24 Sept 2026 — "10 conversions" on the CMO view undermines the screen in a customer demo.

| # | Decision | Why | Status |
|---|---|---|---|
| D13 | **Aggregate figures are shown at operator scale; row-level demo data stays small.** Every count that reaches the dashboard strip and panels and the Reports page goes through one `scaleRows()` (`DEMO_SCALE = 1900`); the campaign list, targeting counts, journeys and Operation analysis keep the 30-customer set. A pill in the header says *Demo figures at operator scale*. Unit economics are one place too: ₴ 720 ARPU uplift per conversion, ₴ 1.10 all-in cost per message; ROI = net ÷ spend, net = incremental revenue − spend. Incremental is the uplift share measured on the campaigns with a control group (control rate = campaign rate × 0.5–0.7), applied to all conversions. Supersedes D7's figures (₴ 186 / ₴ 0.06). | The CMO view has to be credible: at a telecom operator these numbers are in the millions. Inflating the row-level data would break the click-through, so the scale is applied once, where totals are shown. At 30 days this gives ≈ 2.4M delivered, 55K converted (2.3 %), 19K incremental (35 %), ₴ 40M revenue, ₴ 2.7M spend, ROI 4.1x. | Settled |
| D14 | **Every KPI tile shows its denominator or comparison — never a bare percentage.** *Converted customers* (unit in the label, `customers` after the number): "2.3 % of delivered · 2.4M delivered". *Extra conversions from campaigns*: a two-segment bar, baseline grey and incremental turquoise, summing to the converted total, with "n would have converted anyway · n thanks to campaigns" and "35 % of all conversions · measured against the control group". *Revenue*: average per conversion and the conversion count. *ROI*: net and spend. *Campaigns*: active and ended. Tooltips on Converted and Extra conversions explain what is counted, with the control-group arithmetic computed, not typed. A zero change renders "no change" in muted text with no arrow; a change under 0.05 % shows two decimals rather than claiming no change. | A value with a bare percentage says neither what is counted nor what the share is of; the Incremental tile in particular is a comparison, so it is drawn as one. "▲ 0 %" says "it went up" and "it did not change" at once. | Settled |

## Menu scope (24 Sept 2026, v51)

Source: owner request on 24 Sept 2026, reviewing the menu (it had grown past the window height).

| # | Decision | Why | Status |
|---|---|---|---|
| X6 | **Offers and Policies are hidden from every role, not removed.** One `HIDDEN_VIEWS` set in `applyRole()` hides their menu entries; their `data-roles`, views and render functions stay, so deleting a name from the set brings the page back unchanged. The journey Offer step's *Open offer* link is hidden with it. Campaigns still choose offers in the Offer step. | The menu no longer fits the window and neither page is part of what the customer reviews now. Hiding keeps the work available for a later round without a rebuild. | Open |

## Journey list and creation (24 Sept 2026, v52)

Source: the task brief of 24 Sept 2026 — campaign and journey are meant to be equal top-level entities, but Journey Builder dropped the user onto the canvas with a dropdown.

| # | Decision | Why | Status |
|---|---|---|---|
| J1 | **Journey Builder opens on a list like Campaign.** Same components as the campaign list: search, status chips, Advanced filters (program, trigger type, delivery channel, owner, datamart, updated range), a validation indicator per row in the readiness style, Open plus a row menu (Monitor, Execution report, Copy, Pause / Resume). The menu entry always lands on the list; the canvas has *‹ Journey list*; the dropdown stays as a quick switcher; the list modal and its *List* button are gone. Program sits under the name and the owner under the update date, as on the campaign list, so the table fits 1280 px with the menu open. Pause / Resume is for approvers and admins (maker/checker), shown disabled with the reason for marketers. Customers inside, entered and converted come from the simulation, not a period. | Campaign and journey are equal top-level entities, and a journey estate has to be searchable — a dropdown does not scale to fifty journeys, and the two modules should feel like one product. | Settled |
| J2 | **Journey creation uses the same centred creation screen as campaigns** (C9): name, description, three trigger cards (event · segment entry · schedule) each revealing one follow-up field, *Start building*, a template strip. Start building creates a Draft with the entry step placed and opens its canvas. *Segment entry* becomes an entry mode of its own; a schedule is stored on the entry step. | One way to start an object across the product; the modal asked for re-entry, goal and policy fields before anything existed. Those stay on the canvas's entry step and journey panel. | Settled |
| O12 | **Operation analysis shows journey deliveries next to campaign ones.** The first column is the Source (Campaign / Journey chip + name), the scope bar has a Source filter, the picker lists both, journey rows link to the journey. Journey executions are one per Delivery step per day the journey has run, sized from its entry audience. O7's "90 days agree with the dashboard" now holds for Source = Campaigns; the dashboard does not count journey sends. | "How many messages went out yesterday" must have one answer. | Settled |

## Goal instead of type and category (24 Sept 2026, v54)

Source: owner review on 24 Sept 2026 — "we already take the campaign's purpose on the creation screen; the first four are Offer, the last is Info — no need to ask Category, Campaign Type and Sub Category again".

| # | Decision | Why | Status |
|---|---|---|---|
| C13 | **The goal is asked once and carries type, category and sub-category.** `CAMP_GOAL`: Acquisition → Offer · Onboarding › Welcome; Upsell / Cross-sell → Offer · Upsell › Data add-on; Retention → Offer · Retention › Package renewal; Winback → Offer · Win-back › Discount; Informational → Info. The Info step shows a **Goal** chip row (`#camp-goal`, `data-goal`) in place of the Campaign Type, Category and Sub Category selects; clicking another goal re-derives them, and a campaign opened with *Skip* picks its goal there. Existing campaigns show the goal derived from their type and category (`campGoal`). The fields stay in the data, so the list filters, reports and the dashboard are unchanged; Summary shows Goal instead of Category. Supersedes C11 for the objective cards. | Asking the same thing twice in two vocabularies made the marketer wonder which one counts. The goal is the marketer's word; type and category are the system's. | Settled |

## Campaign editor: type name, goal chip, connected stepper (24 Sept 2026, v55)

Source: the product owner's review of the campaign editor after *Create your campaign* was added (task brief of 24 Sept 2026).

| # | Decision | Why | Status |
|---|---|---|---|
| C14 | **Campaign types are Offer and Information**, not Offer and Info, to avoid colliding with the Info step. The stored value is `Information` (`CAMP_TYPES`, the demo data, `.typechip.Information`); the step keeps its name `Info`. | "Info" step, "Info" type chip and "skipped for Info campaigns" on one screen read as the same thing. | Settled |
| C15 | **The goal is chosen once on the creation screen and shown as a header chip** (`#camp-goalchip`, *Goal: Retention*) next to the status and type; it opens a popover of the five goals (`#camp-goalpop`) to change it. The Info step has no Goal field. A campaign created with *Skip* has `goal: ''` and reads *Set goal* in the muted style; seeded campaigns derive theirs from type and category. Summary shows it read-only. The goal is not required for activation. Supersedes C13's chip row in Info. | Asking for the goal again in the form made it look like a second, different question. The header keeps it visible and changeable without taking a form row. | Settled |
| C16 | **The stepper colours follow readiness, not visits.** A connector joins consecutive steps. Done (green ✓, green label, green connector after it) = the step's `campReady()` item is met; Summary is done when every item is. Current keeps the orange highlight (with ✓ if also done). Visited but not met = amber outline and dot. Otherwise grey. The stepper and the readiness panel refresh in place after each edit, so a step turns green without leaving it and focus is kept. An Information campaign's Offer step leaves the path (hidden, still in the DOM), so the stepper shows seven steps — this supersedes the "visibly inert, not missing" rule for the stepper; the readiness panel still lists the skipped Offer. Colours never block navigation (C4). | The eight tabs read as separate pages; a path with progress colours shows where the campaign stands. Visits alone say nothing about completeness. | Settled |

## Campaign readiness (24 Sept 2026, v56)

Source: the product owner's review of the campaign editor (task brief of 24 Sept 2026, "type name, goal, connected stepper and readiness"). Its type-name, goal-chip and stepper parts were already built as C14–C16 (v55); this round adds readiness.

| # | Decision | Why | Status |
|---|---|---|---|
| C17 | **Readiness measures "ready to submit": six items the maker completes** — name, period and channels · target audience (an Include segment and customers left) · offer (skipped for Information → five) · content for every required slot of every channel, variant B included (`SLOT_REQ`: body everywhere, subject for e-mail, title for push and pull cards) · rules chosen · schedule chosen. **Approval is a state, not an item** (`campApproval`: Not submitted · Pending approval · Approved · Rejected), shown on the Approval step in grey, amber, green or red. The header reads *Ready to submit: n of 6*. | Approval is the approver's action; counting it meant a marketer could never reach 7/7. | Settled |
| C18 | **Communication rules and Schedule need an explicit choice.** Rules: *Apply the standard rules* (Parameters values read-only) or *Customise for this campaign* (the existing use/log switches and override), neither preselected (`rulesMode`). Schedule: *Run now* or *Schedule*, neither preselected (`sched.trigger = ''`); Schedule also needs its date/time. Defaults are not counted as done. Demo campaigns that were ever submitted keep their values as the standard rules and their schedule; drafts start unchosen. | A default counted as done said nothing about whether anyone looked. A preselected Run now made an accidental immediate send one click away. | Settled |
| C19 | **The readiness side panel is removed; the stepper, the step tooltip and Summary carry readiness.** A step's tooltip lists what is missing in plain words; required-but-empty fields are marked after the step was left or a submit was tried, never on first open; Summary opens with *Before you can submit*, each item linked to its step and field; *Submit for approval* with anything missing opens the same list as a dialog. Save and Save & close are never blocked (C4). The step content takes the freed width. Supersedes the panel in C4's wording; C4 (advisory, never blocking) stands. | The panel repeated the stepper one-to-one, took a fifth of the width (squeezing Targeting's two columns) and did not say what was missing inside a step. | Settled |
| C20 | **The Target audience header counts only the segments the marketer added** (*includes n · excludes n*); global exclusion lists are a separate line, *+ n global exclusion lists are applied at send, per channel*. | "excludes 4" with nothing added read as four excluded segments; it was four customers on global lists. | Settled |

## Journey and program tours (24 Sept 2026, v57)

Source: the task brief of 24 Sept 2026, "Guided tours for Journey and Program" — the two *coming soon* rows on Getting started.

| # | Decision | Why | Status |
|---|---|---|---|
| X7 | **Every top-level object — campaign, journey, program — has its own interactive first-run tour, built on the same engine.** *Build your first journey* and *Group work in a program* (marketer, admin) and the read-only *Follow a program* (CMO, approver) are `TOURS` entries: each waiting step advances when the user does it and has a sample, so the tour runs end to end with *Do it for me* and *Next*. The engine gained one optional hook, `resume(step)`, so a tour whose draft is lost on reload restarts at its *New …* step, as the campaign tour already did; its behaviour is otherwise unchanged. The journey tour activates before sending a test event, because a Draft ignores events, and uses the journey's existing activation path — there is no approval step for journeys. The program sample period is 1 Sept – 31 Dec rather than 1 Oct, so the timeline shows today and the members' bars in the prototype's September. A step whose control opens something to use (the members picker, branches drawn to other steps) spotlights the whole area, not the button. Getting started ticks the items from app state: a new journey that passes validation with a delivery; a new program with a member; a program Timeline opened. Supersedes X2's "to be implemented". | The campaign tour proved the pattern; journeys and programs are equal top-level objects and were the two rows still marked *coming soon*. One engine keeps the tours consistent and the tests reusable. | Settled |


## Prototype wording removed (23 Oct 2026, v58)

Source: owner request on 23 Oct 2026, reviewing the Journey Builder — "remove Prototype, Simulation · demo only and everything that says prototype".

| # | Decision | Why | Status |
|---|---|---|---|
| X8 | **No screen says "prototype" or "demo only".** The top-bar pill, the manual's pill, the simulation badge, the dashed strip styling, the hint sentences and the tour / toast notes that referred to "the prototype" are removed or reworded; the user manual is reworded the same way. The event and clock controls stay as an ordinary toolbar row (`.simbar`, same ids and `data-tour` hooks). Supersedes X1. | The page is now shown as the product itself; the labels undercut it. The CSS and JS names are kept so the Playwright scripts still select on them. | Settled |

## Test send (18 Nov 2026, v59)

Source: owner request on 18 Nov 2026 — show, in a customer demo, what a campaign and a journey send on SMS, e-mail and mobile push, and the campaign appearing on a website.

| # | Decision | Why | Status |
|---|---|---|---|
| C21 | **Send test shows one test recipient's view on four surfaces**: Messages (SMS, Interactive SMS, MMS), Mobile push & app (push, in-app card), Email (an inbox with the mail opened) and Website (`www.example.com` self-care, with web push). A campaign sends on its own channels; a surface it does not use says *Not a channel of this campaign*. **An Offer campaign's offer also shows on the website** under *Offers for you* (Next Best Offer picks one per recipient), even for a push campaign; an Information campaign shows nothing there. The surfaces fill one after another with a delivered time, and a send log sums up. It opens from **Send test** in the campaign header and from each channel card's Send test (that surface highlighted). | The owner's choice (asked on 18 Nov): the offer is what the customer sees on the website after the message, so all four surfaces have something to show without breaking C2 — the website is a reflection of the offer, not a pull channel added to a push campaign. | Settled |
| J3 | **A journey's Send test sends every Delivery step in canvas order** and shows the offers its Offer and NBO steps hand out. A *Preferred cascade* step lands on the recipient's first reachable channel (push only with the app installed). Push to a recipient without the app is shown as **not delivered**, with the reason. Opens from **Send test** in the Journey Builder toolbar and from a Delivery step's panel. | The demo should show the journey a customer actually lives through, and the cascade and the no-app case are what make a journey different from a campaign. | Settled |
| C22 | **The test recipient is a sample customer from the datamart**, picked in the dialog; personalisation resolves from that profile and is shown in bold. The dialog says it reaches one test recipient and touches no report, contact rule or control group. | Changing the recipient changes the name, plan, language variant and the cascade — the clearest way to show personalisation. Product wording, not demo wording (X8). | Settled |

## Live send (18 Nov 2026, v60)

Source: owner request on 18 Nov 2026 — "when I build a new journey, send for real on whatever channels it has, one each, started automatically; let's make a small app on the internet".

| # | Decision | Why | Status |
|---|---|---|---|
| X9 | **A small hosted sender app sits beside the prototype; `index.html` stays one self-contained file.** The app (`vercel.json`, `api/send.js`, `sender/site/`, on the prototype's existing Vercel project) serves the prototype and a *Demo Telco* offer page and has one function. When the page is served by it **and** opened with `?live=<key>`, activating a journey posts one message per channel the journey uses (first SMS, e-mail and push delivery, resolved for the test recipient; the e-mail is the preview with inlined styles) to the app's own `/api/send`, which sends through Resend, Twilio and ntfy; the website is the offer page the links open. The Send test dialog then shows *Sent for real* per channel. **This is the one exception to "no external requests"**: it is same-origin, opt-in by the key, and never happens from a `file://` URL. Recipients and service keys exist only in the app's environment variables — the page cannot choose a recipient, results are masked, and nothing real is in the repository (X5). One message per channel per activation; resume does not re-send. Only `index.html` and `sender/site/` are published. Campaigns do not send for real (they activate through approval). | The owner wants a customer to see a journey she has just built arrive on a real phone and inbox, without a copy-paste step. Service keys cannot live in a page, so a function has to hold them; keeping it outside `index.html` leaves the offline prototype unchanged. A plain function, not an AI agent, because reading channels and sending one message each is deterministic and must not fail in a demo. | Settled |
| X10 | **The live send needs no special link.** Served by the sender site, **Activate** sends on the plain address. `DEMO_SEND_KEY` becomes optional: left unset the site sends on every activation; set, it still requires `?live=<key>`. The function refuses requests from another site's page (Origin ≠ Host). Served by anything without `/api/send`, or by a keyed site without the key, the page stays quiet. Amends X9's "opt-in by the key". | Owner request on 18 Nov 2026, after the first set-up: "send directly, without a different link". The risk accepted: anyone who has the site address can trigger one test message per channel to the owner's own inbox and phone — never to anyone else — and use up the services' free quota; the key remains available if that becomes a problem. | Settled |

## Demo operator website (18 Nov 2026, v63)

Source: owner request on 18 Nov 2026 — "let's prepare a website, a sample telco, and use it for web push and web self-care; it can resemble a consumer operator site; after entering My account the banner should come".

| # | Decision | Why | Status |
|---|---|---|---|
| X11 | **The sender site carries a fictional operator's website, *Demo Telco*, at `/telco/`** (`sender/site/telco/`): a home page with a plan builder, plans and perks, and **My account** (`/telco/account/`) with a one-button test sign-in — no credentials are asked for. It is the destination of two more live-send channels. **Web self-care**: the journey's first `wsc` delivery becomes the banner that slides in after signing in to My account. **Web push**: the journey's first `webpush` delivery shows as a browser notification from the site (and always as an on-page card), while the site is open in a tab; the Delivery step's channel list gains `webpush`. The site also shows the journey's offer. What the site shows is the last activation's content, kept for 12 hours in a second ntfy topic (`<NTFY_TOPIC>-site`) and read through `/api/site`, so there is no database and no new account. The look takes the structure of a consumer operator site but its own name, palette and copy — it imitates no real company. Nothing can be bought; the footer says so. | A customer should see the journey reach a website they can click through, not a drawing of one. A notification shown by the open page needs no push subscription to store, which keeps the sender stateless; true background push (site closed) would need stored subscriptions and VAPID keys and is left out until asked for. | Settled |

## Concept and demo labels removed from Dashboard and Reports (9 Dec 2026, v64)

Source: owner request on 9 Dec 2026 — "remove wording such as *concept*, the Reports *concept* pill and *Demo figures at operator scale* from the dashboard and reports".

| # | Decision | Why | Status |
|---|---|---|---|
| X12 | **The Dashboard and Reports carry no "concept" or "demo" label.** Gone: the *Demo figures at operator scale* pill on both pages, the *concept* pill and the "Concept for the flexible dashboard…" sentence on Reports, "(concept)" after the saved-layout note, the "Concept" tooltips on the disabled buttons (they now say what the button is for), and ", demo" after *BSS feed*. The figures, `DEMO_SCALE` and the unit economics are unchanged (D13 stands, minus its pill; D7's "labelled as such" is superseded). Other screens are untouched. | Same reason as X8: the pages are shown as the product, and the labels undercut it. | Settled |

## Optional goal and reach, push and pull together (11 Dec 2026, v65)

Source: owner review of *Create your campaign* on 11 Dec 2026 — "What is it for and How will it reach people should be optional; and a campaign can have both push and pull channels".

| # | Decision | Why | Status |
|---|---|---|---|
| C23 | **A campaign can use push and pull channels together.** `CH_KIND` still says which is which, but nothing refuses a channel of the other kind: both groups in Info are selectable. The schedule applies to the push channels; pull channels are shown from the campaign's start date to its end date, and the Schedule step says so when the campaign has one. Priority stays for pull and telemarketing; one rules choice covers both kinds (channel cooldown is per channel already). Results are read per channel, as the dashboard and Operation analysis already show them. Supersedes C2. | The same offer goes out by SMS and waits in the app as a card; splitting it into two campaigns meant building the audience, the offer and the approval twice. Send test already showed a push campaign's offer on the website (C21). | Settled |
| C24 | **On the creation screen only the name is required.** *What is it for?* and *How will it reach people?* are marked optional; no reach card is preselected, a click on a chosen card clears it, and both reach cards can be chosen (push starts on SMS, pull on In-App). With no reach the campaign opens without a channel and Info asks for one. Amends C9 and C11 (push is no longer the default). | A preselected *We send it* put every untouched campaign on SMS without anyone choosing it — the same reasoning as C18: a default is not a choice. | Settled |

## Campaign type on the creation screen (11 Dec 2026, v66)

Source: owner review on 11 Dec 2026, with the current ECM's Campaign Type list (Info, Offer, Survey, Universal, Event, Loyalty) — "ECM has many campaign types and they are missing here; the type should be selectable on the create screen too".

| # | Decision | Why | Status |
|---|---|---|---|
| C25 | **Campaign types are Offer, Information, Loyalty and Universal, and the type can be chosen.** *Create your campaign* gains an optional **Campaign type** row (`data-cctype`); the editor's type chip is a button (`#camp-typechip`) that opens the four types (`#camp-typepop`). **The goal pre-fills the type** (`CAMP_GOAL`) and the marketer may choose another; with neither chosen the campaign starts as Offer. Only Information has no Offer step (`campOffers`); Loyalty and Universal keep it. **Survey and Event are not brought back as types**: a survey is content (SV2) and an event starts a journey (J2). The list's Type filter shows the four. Amends C13–C15 (the type is no longer only derived) and C14 (two more types). | Marketers coming from the current ECM look for Campaign Type; Loyalty and Universal had no counterpart. Keeping the goal as the first question and the type as a pre-filled one avoids asking the same thing twice. | Settled — the meaning of *Universal* and its steps are to be confirmed |

## Gaps against the current ECM, first group (11 Dec 2026, v68)

Source: the owner's gap list of 11 Dec 2026 (what the current ECM has and the redesign lacked), and the review of it in the same session. WhatsApp, the Order channel and Benefit followed in v69 (C30–C32). *Copy Target From a Campaign* stays removed (Toplantı 2).

| # | Decision | Why | Status |
|---|---|---|---|
| C26 | **A Universal campaign has no Targeting step**: it is open to every customer in the datamart, minus the global exclusion lists (`campTargets`, `campSkip`). The stepper shows seven steps and *Ready to submit* counts five, the same way an Information campaign drops Offer. Completes C25. | That is what Universal means in the current ECM: channel list, content and offer, no targeting. | Settled |
| C27 | **Stop and Delete are on the campaign list, and approval before the start date waits.** The row's **More** menu holds Copy, *Stop campaign* (Active or Waiting for start date; approvers and admins, like journey Pause — J1; marketers see it disabled with the reason) and *Delete campaign* (Draft only; blocked when a journey uses it). Both ask first. Stopped is final: the campaign is copied to run again. A campaign approved with a start date in the future gets the status **Waiting for start date** (`campLive`) and no Results link until it runs. | The lifecycle had a Stopped status no action led to, and an approved campaign read Active before it had started. | Settled |
| C28 | **Campaigns carry up to ten free tags** (`c.tags`, Info step), shown in Summary and filterable from the list's Advanced filters. | The current ECM has them and operators use them to find campaigns across programs. | Settled |
| C29 | **Export PDF is the browser's print dialog on the Summary step**, with a print stylesheet that leaves only the summary on the page. No PDF library. | `CLAUDE.md`: one file, no dependencies. Summary already is the one-page read. | Settled |

## Gaps against the current ECM, second group (11 Dec 2026, v69)

Source: the same gap list, and the owner's answers of 11 Dec 2026 — "the benefit is the same thing as the offer's discount; the Order channel has no content, it has a product and a discount".

| # | Decision | Why | Status |
|---|---|---|---|
| C30 | **WhatsApp is a push channel of a campaign.** It has its own template (an approved business template: message and one optional button), sender row in Parameters (business account, WhatsApp Business API), a one-day cooldown, a preview, and it lands on *Messages* in Send test. The journey Delivery step already had it. | The current ECM sends on WhatsApp and the campaign channel list lacked it. | Settled |
| C31 | **Order is a campaign channel of a third kind, *action*: no content.** Its card in *Channel & content* asks for a **product** (a Product Catalog offering, required) and a **discount** (none, percent or fixed amount; a value is required once a kind is chosen) and shows what will happen instead of a message preview. No template, variants, survey or Send test; the order is placed on the campaign's schedule. Info shows it in its own group, *Action — done for the customer, no message*; `CH_KIND.order='action'`. Readiness counts the product and the discount value in place of content slots. | Owner, 11 Dec. An order is not a message, so forcing it into the slot model would ask for text nobody sends; and it is neither sent to the customer nor shown when they come, so it is neither push nor pull. | Settled |
| C32 | **The benefit is the offer's discount, shown, not chosen.** The Offer step's table has a **Benefit** column (`offerBenefit`); there is no benefit catalogue and no benefit picker. | Owner, 11 Dec: benefit and offer discount are the same thing — a second picker would ask the same question twice (the reasoning of C13). | Settled |

## Telemarketing is pull (11 Dec 2026, v70)

Source: owner request on 11 Dec 2026, reviewing the Info step — "move telemarketing to pull".

| # | Decision | Why | Status |
|---|---|---|---|
| C33 | **Telemarketing is a pull channel** (`CH_KIND.tm='pull'`). It sits in the Pull group in Info, the schedule does not apply to it (it is offered for the whole campaign period, like the other pull channels), and Priority applies to it as a pull channel. Its content stays the agent script; no survey can be attached. | Owner decision. The campaign reaches the customer through the agent's script when the contact happens, and it already competed for a slot by priority, like the pull channels. | Settled |

## Survey module replaced (11 Dec 2026, v71)

Source: owner request on 11 Dec 2026, with the survey module's own HTML prototype (`ECM_Survey.html`) — "update the survey module with this HTML".

| # | Decision | Why | Status |
|---|---|---|---|
| SV7 | **The Surveys page is the survey module's own prototype, embedded whole.** List (cards / table) and Templates; create from scratch or from a template by use case; an editor with pages, a thank-you page, content and question blocks (single, multiple, dropdown, short and long answer, rating, NPS, matrix), display logic per block, Style, Settings, respondent Preview, Results and CSV Export. It lives in a shadow root on `#srv-card` (`window.SRVX`), so its styles and the app's do not touch each other; primary buttons and the accent follow V3/V4. What was changed for this file's rules: no browser storage (state is in memory), no web-font download, and the sample data names no real person, operator or domain (X5). **The rest of the product still reads `SURVEYS`**: the module rebuilds it on every save (`sync`), so Attach survey, `{{SURVEY_LINK}}`, the in-card render and Operation analysis › Surveys keep working, with matrix and content blocks left out of the simple render. Supersedes SV3 (six types, ten questions, one branching rule) and amends SV5: results are in the module's Results tab **and** in Operation analysis; the two generate their own sample responses, so their totals differ. SV1, SV2 and SV6 stand. | The module was designed separately and in more depth than the narrow builder; rebuilding it by hand inside the app would drift from the source. Embedding keeps one design, and the bridge keeps the campaign and journey flows untouched. | Settled — the two results views are to be reconciled |

## No promo code with Next Best Offer (11 Dec 2026, v72)

Source: owner review of the Offer step on 11 Dec 2026 — "with NBO the promo code section looks unnecessary; remove it for NBO".

| # | Decision | Why | Status |
|---|---|---|---|
| C34 | **The Promo code block shows only with Manual offer setup.** With Next Best Offer it is not drawn, and a code entered earlier is neither counted in readiness' label nor shown in Summary (it is kept in the data, so switching back to Manual brings it back). Demo campaign 3310, which prints a promo code, is a Manual campaign with its one offer. | NBO picks a different offer per customer, so one campaign-level code to claim "the offer" has nothing fixed to refer to. | Settled |

## Promo code kinds (11 Dec 2026, v73)

Source: owner review on 11 Dec 2026, with the development team's Promocode screens (Personal / Campaign Based › Generic · Hybrid, and the Manage Promocode dialog) — "should we do it the same way in the prototype?".

| # | Decision | Why | Status |
|---|---|---|---|
| C35 | **The promo code follows the development team's model, on a flatter layout.** A switch turns it on (off by default; nothing is asked while off). Three kinds as one row of cards — **Personal** (a unique single-use code per customer, from a code pool), **Generic** (one code for the audience, with a usage limit on the code) and **Hybrid** (one campaign code backed by a pool) — instead of *Sharing method → Promo type* in two levels. The code is **picked from defined codes** (`PROMO_CODES`), not typed; **Manage codes** (Generic) is a dialog to add a code, change its usage limit or delete one no other campaign uses. Pools show *n codes ready* against the target's customer count; too few codes, or a switched-on promo with no code, is a readiness item of the Offer step (advisory, C4). *Valid until* stays. The team's **Quantity** field is left out until its meaning is confirmed. `c.promo = {on, kind, code, valid}`. Amends C34 (still hidden with NBO). | The team's three kinds are the real model; ours had two and a free-text code nobody validated. Three options do not need two levels of choice, and a pool with 0 codes should say so before the campaign is submitted, not sit there silently. | Settled — Quantity open |

## Send calendar in Schedule (11 Dec 2026, v74)

Source: owner note on 11 Dec 2026, with the current product's Send step — "in schedule delivery we have a calendar in the current version".

| # | Decision | Why | Status |
|---|---|---|---|
| C36 | **The Schedule step has a send calendar beside the form** (`#camp-cal`, `campCalHtml`, `schedDates`). Month or week, ‹ Today ›, a channel filter; this campaign's sends are turquoise, other campaigns' (Active, Waiting for start date, Pending approval) grey, today outlined. It is drawn from the schedules themselves, so it changes as the form changes; *Run now* shows once on today. With *Schedule › Once* a click on a day sets the date. Pull channels have no send and are not on it. The explicit Run now / Schedule choice (C18) and the form are unchanged — the calendar is context, not a second way to schedule recurrence. Demo campaigns get varied schedules (daily, twice a week, every two weeks) so the month is readable. | The current product has it and marketers use it to avoid piling sends on one day; the redesign's Schedule step asked for a date with no view of what else goes out. | Settled |

## Quantity on generic promo codes (11 Dec 2026, v75)

Source: owner request on 11 Dec 2026 — "add Quantity too".

| # | Decision | Why | Status |
|---|---|---|---|
| C37 | **A generic promo code has a Quantity on the campaign** (`c.promo.qty`, `#promo-qty`): how many times this campaign may use the code. Optional; empty means up to the code's usage limit. The usage-limit line also shows the uses left; a quantity above them is flagged under the field and is a readiness item of the Offer step (advisory, C4). Summary shows it. Personal and Hybrid have no quantity — their pool gives one code per customer. Closes C35's open point. | The development team's screen has the field. Its meaning is taken as the campaign's share of the code — the usage limit stays on the code itself (Manage codes) — and is to be confirmed with the team. | Settled — meaning to be confirmed with the development team |

## Segment groups in Segments, richer query builder (11 Dec 2026, v76)

Source: owner request on 11 Dec 2026, with the development team's *Create Marketing List Group* and *Marketing List* screens — "we moved the segment group under Parameters; what if we create it on the segmentation side again? And let's enrich the query builder like this".

| # | Decision | Why | Status |
|---|---|---|---|
| S5 | **The query builder has groups.** A filter list item is a condition or a group; every group (the root included) has **NOT** and **AND / OR**, and groups nest two levels below the root (`isGrp`, `evalGroup`, `m.not`). Each filter has a drag handle (arrow keys work on it too), **Duplicate** and **Remove**; **+ Add group** sits beside **+ Add filter**. A line of plain words beside the switch says what the group does (*match all / any / none of these*). An empty group is ignored. The audience insight, the count and the query text follow as before (S2); the assistant still writes a flat AND list (S3). | The development team's builder has NOT, AND / OR and nesting, and "prepaid AND (Kyiv OR Odesa)" could not be said with one AND/OR for the whole list. | Settled |
| S6 | **Segment groups are created where segments are built.** The Segments list has two tabs, **Segments** and **Groups**; Groups lists every group with its segment count and has **+ New group** (a dialog: name, required; description, optional), **Edit** and **Delete** (only when empty). **+ New** beside the *Segment Group* field in the editor creates one without leaving the segment. Marketers and admins can do it. **Parameters › Segment Groups stays** and shows the same list with the same dialog. Amends C7 for segment groups. | The marketer discovers the need for a group while saving a segment and should not need an admin and another page for it. The development team's product has it on the segmentation side. Description is optional here, unlike the team's screen, because the product asks only for what is needed (C24). | Settled — whether Parameters keeps its copy is open |

## Net changes after the customer review (18 Dec 2026, v77)

Source: the owner's list of net changes of 18 Dec 2026. Still open from the same list, not built: what changes on the Journey Builder and Journey Monitor screens, the UX approach for Segmentation, Survey, Getting started and the User manual, and the data-lake (Snowflake) question for Datamart.

| # | Decision | Why | Status |
|---|---|---|---|
| X13 | **The Decision API page is removed**, not hidden: its menu entry, view and contract samples are gone. The pull channels' gateway in Parameters reads *Shown on request (pull)*, and the journey NBO step's output is "the offer chosen for the customer, used by the next delivery" — no `nbo.offer` variable, no Decision API. | Owner, 18 Dec. It was a contract sketch for integrators, not a screen a marketer or an admin uses. | Settled |
| S7 | **The segment editor has no assistant.** The *✦ Assistant* button, the *Describe the audience* dialog and the sentence-to-filters logic are removed; the query builder is the one way to describe the audience. Supersedes S3. | Owner, 18 Dec. | Settled |
| T4 | **Templates have no page of their own.** *Administration › Templates (design)* is removed. A template is created where it is needed: **+ New template** beside the template list of a channel card in *Channel & content* opens the template dialog (`tplDlg`: name, layout, fixed blocks, default, preview); saving selects it on that card. Everyone who edits the campaign can create one. **Parameters › Templates** lists every template with its slots, where it is used (T3) and Edit / Copy / New, in the same dialog. T1 (template = design, content = text) stands; amends its "admin-owned". | Owner, 18 Dec. The marketer finds out a design is missing while writing the content, and had to ask an admin and leave the campaign for it — the reasoning of S6. | Settled |
| C39 | **Category and Sub Category are optional fields, switched in Parameters › Campaign form** (`CAMP_CFG.category`, `.subcategory`; both on by default; Sub Category needs Category). On, the Info step shows them as two selects, pre-filled from the goal and changeable; off, they are not shown in the form, the campaign list or its filters, and keep their value. The category list itself (categories and their sub categories) is managed under the switches. Amends C13 (the two fields are in the form again; the goal still pre-fills them). | Owner, 18 Dec: both exist on a campaign already; operators differ in whether they use them (the reasoning of C6). | Settled |
| P3 | **Parameters is five sections, one at a time**: Campaign form (with Categories) · Templates · Communication rules · Channels & senders · Segment groups, from a working menu on the left; the breadcrumb names the section. The placeholder entries that led nowhere (Execution configuration, Test users, Users & roles) are gone. | Owner, 18 Dec: templates and the category settings now live here, and one long page with a dead menu no longer held them. Layout only — the settings themselves are unchanged. | Settled — whether the content of the sections should change too is open |
| C38 | **Campaign types are Offer, Information, Loyalty, Universal, Event and Survey, and every type shows all eight steps.** A type only changes what is *required*: the Offer step is optional for Information, Event and Survey; Targeting is optional for Universal (no segment = every customer, a segment narrows it). An optional step stays on the path, says so, is not counted in *Ready to submit* and never turns amber; it turns green when used. **Event** adds a third Schedule choice, *When an event happens*, with the event to pick; **Survey** needs a survey attached to at least one channel. The seeded Event and Survey campaigns keep their type. Supersedes C26 and the "leaves the path" part of C16; amends C25 (Survey and Event are types again) — SV2 stands: the survey is still content, the type says the campaign exists to carry it. | Owner, 18 Dec: the current ECM's type list in full, each with every feature. The Event trigger and the Survey requirement are the smallest thing that makes the two types mean something; both are to be confirmed. | Settled — Event and Survey specifics to be confirmed |
| X14 | **Release & licences stays, in every release.** The page and its menu entry are kept; its **Third-party components** table (AG Grid, Stripo, LimeSurvey) is removed, with the Stripo block-editor button in the template dialog, because the product no longer ships third-party components. | Owner, 18 Dec, closing the open point of the list: it is not to be removed. | Settled |

## Templates page under Audience & content (18 Dec 2026, v78)

Source: owner request on 18 Dec 2026, reviewing the Channel & content step — "Parameters › Templates should move under Audience & content as Templates, and be open to the marketer role too".

| # | Decision | Why | Status |
|---|---|---|---|
| T5 | **Templates is a page again, under Audience & content, for marketers and admins** (`data-view="templates"`, `renderTemplates`). It is the list that was Parameters › Templates — channel filter, slots, where used (T3), Edit / Copy / + New template in the same dialog (`tplDlg`) — with the same ids. **+ New template** in a campaign's Channel & content step stays, so a design can be created in either place. Parameters is four sections: Campaign form · Communication rules · Channels & senders · Segment groups. Amends T4 ("no page of its own") and P3 (five sections). | The list sat in an admin-only page, so a marketer could create a template in a campaign but never see, edit or copy the others. Templates are content work, next to Segments and Surveys. | Settled |

## Email designer (18 Dec 2026, v79)

Source: owner request on 18 Dec 2026, with screenshots of the current ECM's Email module (Emails · Templates · Brand kit) — "the e-mail content should be the same as the e-mail content there", and "all content creation should be inside campaign creation".

| # | Decision | Why | Status |
|---|---|---|---|
| E1 | **The e-mail content is built in the email designer of the current ECM, opened from the campaign.** *Open email designer* on the e-mail card of *Channel & content* opens a full-screen editor (`emlOpen`, `#eml-dlg`, `EM`): name, Subject (60) and Preheader (100) with counters and `{ }` parameters, the inbox line, **Design / Code / Preview**, Import, Insert parameter, undo / redo, eight screen sizes with rotate, Send test, full screen. **Design** is a block canvas: Saved blocks, five Layouts, Basic (Text, Image, Button, Divider, Spacer) and Rich content (Image + text, Hero, Video, Social links, Menu, Custom HTML) on the left by drag or click, the email or block settings on the right. **Code** shows JSON (editable, with Valid / Invalid), MJML and HTML (generated) beside a live preview; **Preview** shows the mail at the device size with a zoom. **Templates** is the gallery (the e-mail templates plus six starters, *Use template*); **Brand kit** is a header and footer pair per kit, with a default. There is no Email menu entry: content is created inside the campaign (C1). **Template = design, content = text (T1) is kept by binding**: a block can be bound to a slot (headline, lead, body, button), so the card's fields and the block show the same words; the classic three layouts open as bound designs. A saved design is `plan.design`; with one, the card shows only the fields its blocks use and readiness needs the subject and a non-empty design (`planMissing`). *Save as template* adds the design, without its text, to `TEMPLATES`. Journey Delivery steps still use the slot form. Amends T2 and C17 for e-mail. | The owner's ask. The slot form could only fill three fixed layouts; the current product already has a designer and the redesign should not be poorer than it. Opening it from the card keeps one campaign flow. | Settled — what *Link* does, and MJML / Figma import, are to be confirmed; the designer for journey deliveries is open |

## No Templates page (18 Dec 2026, v80)

Source: owner on 18 Dec 2026 — "all content creation should be inside campaign creation", then "remove Templates".

| # | Decision | Why | Status |
|---|---|---|---|
| T6 | **The Templates page is removed; templates are created and changed inside the campaign.** The menu entry, the view and the admin-tour step are gone. In *Channel & content*, **+ New template** creates a design and **Edit** beside the list opens the chosen one in the same dialog (`tplDlg`), which still shows where it is used (T3); e-mail designs are also saved with *Save as template* in the email designer (E1). Supersedes T5; T4 stands, minus its Parameters list. | Owner: one place for content. A second page for the same designs split the work between the campaign and a list. | Settled — there is no longer one list of every template; Copy is gone with it |

## Content per channel in tabs; the e-mail is designed in the step (18 Dec 2026, v81)

Source: owner on 18 Dec 2026, reviewing the e-mail card with its *Open email designer* button and slot fields — "no, not like this: the design should be done right here, and when the campaign has several channels each content should have its own tab here".

| # | Decision | Why | Status |
|---|---|---|---|
| C40 | **Channel & content shows one channel at a time, in tabs** (`#camp-chtabs`, `[data-chtab]`, `c.chTab`; panels `[data-chpanel]`, the others hidden but in the DOM). A tab carries a dot — green when that channel's content is ready. With one channel there is no tab bar. A *Before you can submit* link opens the right tab. | A campaign with four channels was one long page of cards; the designer needs the width and height of the step. | Settled |
| E2 | **The email designer is the e-mail tab itself, not a separate window.** It is mounted in the card (`emlMount`, `#eml-dlg`) and works on the campaign directly: there is no Save in it, no slot form and no template select for e-mail — every change is the campaign's content at once (`emlCommit`), and the campaign's own Save keeps it. A new e-mail starts on an empty canvas (*Your email is empty*); one that has text opens as its bound layout. Ready = a subject, a non-empty design and, where the design has a body text, that text. Full screen is the toolbar's last button. Variant B and the dynamic alternative keep their fields under the designer. Amends E1 (opened in a full-screen editor, Save, card fields). | Owner: design right in the step. Two places for the same words (card fields and designer) and a second Save were the confusing part. | Settled |

## Journey content on its own page (18 Dec 2026, v82)

Source: owner on 18 Dec 2026, after E2 — "this content is no longer the same component, so for creating content in a journey a separate page should open, and the contents are created there and added to the journey".

| # | Decision | Why | Status |
|---|---|---|---|
| J4 | **A journey Delivery step's content is created on a page of its own and added to the journey.** The step panel shows the channel, a short summary of the content and **Create content** / **Edit content** (`#btn-jcontent`); the Template select and the *Content text* box are gone from the panel. The button opens the journey content page (`jMode==='content'`, `#jct-card`): the template (with + New template and Edit), the channel's fields, the placeholder chips and a live preview — and for an e-mail step the email designer (E1), the same component as in the campaign. The page works on a copy: **Add to journey** (`#jct-add`) writes it to the step and returns to the canvas, **Cancel** / **‹ Back to journey** leave the step unchanged; Add is refused while a required field is empty. Send test reads the step's own content. A *Preferred cascade* step keeps its content-set select and an Order step has no content. Amends E1 ("Journey Delivery steps still use the slot form") and the journey part of T1's "written inside a delivery". | Owner. The e-mail designer needs a page, not a 360 px panel, and one way of creating content for every journey channel is simpler than a designer for e-mail and a text box for the rest. Unlike the campaign step (E2), the canvas cannot host it, so the content page has an explicit Add. | Settled — A/B variant B and the dynamic alternative still have only a template on journey steps |

## Journey tab replaced by Journey Builder V2 (18 Dec 2026, v83)

Source: owner on 18 Dec 2026, with the journey team's own HTML prototype (*Journey Builder V2*) — "update the journey tab with this too", scope "the whole Journey tab", and "Offer, Next best offer, Parallel, External call and Call journey stay, and everything V2 has is added".

| # | Decision | Why | Status |
|---|---|---|---|
| X15 | **The Journey Builder page is the journey team's Journey Builder V2, embedded whole.** It lives in a shadow root on `#jbx-host` (`window.JBX`, template `#jbx-tpl`, last `<script>`), like the survey module (SV7). It brings its own model: a journey has **versions** (Draft · Waiting for approval · Active · Closing · Closed; a live version takes only content changes, the flow changes in a new version), a tree of steps with a **+** on every connection, three ways to start (Scheduled · API event · Joins list, with recipes), Email / SMS / Push deliveries, Duration wait, Segment / Engagement / Shuffle split, Control group, Exit, Journey settings, Test send, history, undo / redo, a minimap and full screen. **Journeys** (a dialog) and **Create journey** (a dialog) replace the Journey List and the *Create your journey* screen; the old list, creation screen and canvas are no longer reachable (their code is still in the file, to be removed). **Added to V2 at the owner's ask:** the steps **Offer**, **Next best offer**, **Parallel**, **External call** and **Call journey**, and the channels **Web push** and **Web self-care**. The old *Condition* and *Wait for event* steps are not carried: an app journey that used them opens as a split, or a wait followed by an engagement split. **Added for the rest of the product:** *Send for approval* is answered by an approver or admin with **Approve & activate** / **Reject** in the same toolbar (marketers do not see them); **Monitor** opens Journey Monitor on the journey; **Create content** / **Edit content** on a Delivery step open the journey content page (J4), which now also asks for a content name, and the result is one of the step's selectable messages; a survey can be attached to a Delivery step; **Preview on devices** in Test send opens the four-surface Send test (J3) for the version on screen. **The rest of the product still reads `JOURNEYS`**: a bridge rebuilds each entry from the journey's live version (or its draft when none is live) on every change, so Journey Monitor, Operation analysis, Programs, the dashboard and the live send (X9 — now on Approve & activate) keep working. The three seeded journeys open in the builder next to the module's three samples. What was changed for this file's rules: no "prototype" wording (X8), the signed-in user and sample names from the demo data (X5), primary buttons and small text darkened to AA (V3, V6). **The *Build your first journey* tour is removed** (it drove the old canvas); the Getting started item stays and ticks from app state. Supersedes J1 and J2; amends J3 (opened from Test send), J4 (opened from the builder's Delivery step), X7 (two tours, not three) and "there is no approval step for journeys". | The builder was designed separately and in more depth (versions, splits, content swap on a live journey); rebuilding it by hand would drift from the source — the reasoning of SV7. The bridge keeps every other screen untouched. | Settled — open: the Journey list as a page (search, filters) is gone; whether Monitor's own Activate / Pause should follow versions; removing the old journey code |

## No Surveys page (18 Dec 2026, v84)

Source: owner on 18 Dec 2026, looking at the menu after Templates and the journey content moved inside the campaign and the journey — "the survey is left quite outside here too"; the proposal to do it as Templates was approved.

| # | Decision | Why | Status |
|---|---|---|---|
| SV8 | **Surveys have no page of their own; a survey is created and changed where it is attached.** The menu entry is gone (Audience & content holds Segments). In a campaign's *Channel & content*, **+ New survey** and **Edit** sit beside *Attach survey*; on a journey Delivery step they sit under *Survey* (More options). Both open the survey module (SV7) as a page of that campaign or journey — the menu and the breadcrumb stay on Campaign or Journey Builder — with **‹ Back**, **Cancel** and **Add to campaign** / **Add to journey** above it (`srvOpen`, `srvCtx`, `#srvx-top`). A new survey starts on the module's creation screen (from scratch or from a template); Add saves the survey, attaches it and returns to the step; Add is refused while no survey exists yet. *Open survey ›* in Operation analysis › Surveys opens the same page with only a way back. Results stay in Operation analysis › Surveys and in the survey's own Results tab. Roles are unchanged in effect (SV6): whoever edits the campaign or the journey can author its survey. Amends SV7 (the module is no longer a page with a list) and SV2 (attach now also creates). | Owner: all content is created inside the campaign or the journey (T6, E2, J4); a survey is content (SV2), so a separate page for it was the last exception. | Settled — there is no longer one list of every survey or of the survey templates (the module's list is still in the file, not reachable); a survey attached in several places changes everywhere when edited |


## Calculate in place; offer selection as in the current ECM (21 Dec 2026, v85)

Source: owner on 21 Dec 2026, with screenshots of the Targeting step ("after Calculate the result should show on the screen; it comes up at the bottom like a pop-up") and of the current ECM's Offer Selection ("the offer part should stay the same as the existing offer").

| # | Decision | Why | Status |
|---|---|---|---|
| C41 | **Calculate shows its result in the Target audience box, not in a toast** (`#tg-result`, `campCalc`, `campCalcHtml`). Above the prioritization row: the customers that will be reached, the time of the calculation and the send order, and the arithmetic — in the included segments, removed by the marketer's exclude segments, removed by global exclusion lists, left to reach. The result stays while the step is open; when the target, the channels or the prioritization change it says the result is out of date until Calculate is pressed again. | A toast at the bottom of the window disappeared before it was read, far from the button that produced it; and "12 customers" alone did not say where the others went. | Settled |
| C42 | **The Offer step's manual selection is the current ECM's Offer Selection.** *Campaign Offers* with a counter (*n offers - n benefits (max 100)*) and **Done**; two tabs, **Search & Select** (brand and category filters, one search over offer name, offer ID, benefit name and benefit ID, a table with a tick per row and select-all: Offer ID · Offer Name · Brand · Category · Benefit ID · Benefit Name) and **Paste IDs** (offer IDs separated by comma, space or new line; it says how many were added and which were not found). A row is an offer with one of its benefits, so an offer with two benefits is listed twice and one without reads *No benefits*. **Done** shows the chosen rows as the ranked list (↑, Remove) with **Edit selection**. `c.offerRows` keeps the ticked rows in order and `c.offers` follows it, so readiness, Summary, Send test and the tour are unchanged. Brands are fictional (X5). The strategy cards, Next Best Offer and the promo code are untouched. Amends C32: the benefit is still defined on the offer, but it is now picked with the offer, row by row, as in the current product. | Owner: marketers know this screen; a dropdown with *+ Add offer* did not scale to a catalogue and hid brand, category and benefit until after the choice. | Settled |
