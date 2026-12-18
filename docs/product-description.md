# ECM Journey Studio — product description

What the redesigned Etiya Campaign Management (ECM) front end is, who uses it,
and why each screen is shaped the way it is. This describes the **prototype** in
`index.html`; anything not yet built is called out as such.

---

## 1. The problem the redesign set out to fix

ECM had grown one field at a time. The result:

- **One flat form per object.** A campaign was a single long page with every
  field on it, whether or not the campaign used it. Budget and Campaign Status
  had been dead for years and were still there.
- **No sense of progress.** Nothing told a marketer what was still missing, so
  campaigns were saved half-finished and discovered later by the approver.
- **Everyone saw everything.** A CMO opening ECM landed in the same screen as an
  administrator configuring channels.
- **Segments were a query tool, not an audience tool.** You wrote filters and
  got a row count, with no feel for who was in the segment.
- **Template and content were the same object**, so changing wording meant
  touching a design, and designs multiplied.

The redesign keeps the ECM data model and reorganises the surface: who sees
what, in what order, with what feedback.

---

## 2. Who uses it

| Role | What they do | What they see |
| --- | --- | --- |
| **Marketer** | Builds campaigns, journeys, segments, surveys and content. | Dashboard, Program, Campaign, Journey Builder, Segments, Surveys, Reports, Operation analysis, Journey Monitor. |
| **Approver** (checker) | Reviews and activates what marketers submit. | The same plan/operate pages (Operation analysis included), plus the approval actions. No audience, survey or content authoring. |
| **Admin** | Configures the platform: channels, senders, rule defaults, form fields, templates, licences. | Everything, including Datamart, Parameters and Release & licences. |
| **CMO / Executive** | Watches outcomes. | Dashboard, Program and Reports only. Never the build pages. |

The role is a picker in the top bar (in the product it comes from the signed-in
user). Changing it hides menu entries and, if the open page is no longer
allowed, moves to the first page that is. Maker/checker is a real separation:
the person who builds is not the person who activates.

---

## 3. The object model

- **Program** — a business initiative with a goal, a period, an owner and a
  contact cap. Campaigns and journeys are its *members*; results roll up.
  A program is the answer to "what are we trying to achieve this quarter".
- **Campaign** — one offer or message to one audience over one period, through
  push channels (we send) or pull channels (shown when the customer comes).
- **Journey** — a flow of steps a customer moves through over time, with its own
  delivery steps, timers, conditions and goals.
- **Segment** — a saved audience definition, built from filters over a datamart,
  a file, or SQL. Channel-scoped exclusion lists sit beside it.
- **Offer / NBO** — what is being given. A campaign either names offers or hands
  the decision to Next Best Offer.
- **Template** (design) and **content** (text) — deliberately separate, see §5.

---

## 4. The campaign in eight steps

`Info · Targeting · Offer · Channel & content · Communication rules · Schedule ·
Approval · Summary`

Two rules shape the whole flow:

**A new campaign starts on a creation screen, not in the editor.** **+ New
campaign** opens *Create your campaign*: one centred column with the name, a
row of objective cards (Acquisition, Upsell / Cross-sell, Retention, Winback,
Informational) and how it reaches people as two cards (*We send it* / *The
customer sees it when they come*). Only the name is required: the goal and the
reach are optional, nothing is preselected, and both reach cards can be chosen.
**Start building** creates the draft and
opens the editor on Info with the stepper. The goal is asked once and carries
the campaign type, category and sub-category with it: Acquisition, Upsell /
Cross-sell, Retention and Winback are Offer campaigns filed under Onboarding,
Upsell, Retention and Win-back; Informational is an Information campaign. The
campaign types are **Offer**, **Information** (not "Info", which is the name of
the first step), **Loyalty**, **Universal**, **Event** and **Survey** — the
current ECM's list. The goal suggests the type; the creation screen also has an
optional **Campaign type** row, and the type chip in the editor header opens
the six types, so a marketer coming from the current ECM finds the field they
know. Every type has all eight steps; the type changes what is required: the
offer is optional for Information, Event and Survey campaigns, the target is
optional for a Universal campaign (without a segment it reaches every
customer), an Event campaign can go out *when an event happens*, and a Survey
campaign must have a survey attached to a channel.
The campaign list's **More** menu holds Copy, **Stop campaign** (approvers and
admins, with a confirmation) and **Delete campaign** (drafts only); a campaign
approved before its start date is **Waiting for start date** until that day.
Campaigns carry up to ten **tags**, filterable in the list, and Summary has
**Export PDF**. The editor shows the goal as a chip in its header, next
to the status and the type (*Goal: Retention*); the chip opens the five goals
to change it, and a campaign created with *Skip* reads *Set goal*. No step of
the form asks for it again; Summary shows it. Push starts on SMS, pull on
In-App, and the exact channels are picked in Info. Underneath, *Start from a
template* offers a copy of one of the three most recent campaigns, and *Skip —
go straight to the form* opens an empty editor for people who know what they
want. Each step of the editor then opens with a heading in the marketer's voice
(*Tell us about your campaign*, *Who will you reach?* … *Ready to launch*); the
stepper labels stay short.

**Steps are not a wizard you must finish in order.** You can jump to any step,
and nothing blocks saving: parts of a campaign are done by different people on
different days.

**Readiness means "ready to submit", and counts only what the maker does.** Six
items — name, period and channels; a target with customers in it; an offer (optional
for Information, Event and Survey campaigns, which count five); content for every required slot
of every channel, variant B included; an explicit rules choice; an explicit
schedule choice. Approval is not an item — the marketer cannot complete it — so
the Approval step shows a **state**: not submitted, pending, approved or
rejected. The header reads *Ready to submit: n of 6*.

**Defaults are not counted as done.** Communication rules start with *Apply the
standard rules* and *Customise for this campaign* both unselected; Schedule
starts with *Run now* and *Schedule* both unselected. A preselected Run now made
an accidental immediate send one click away.

**Readiness lives where the work is, not in a side panel.** The panel that
listed the items repeated the stepper, took a fifth of the width and still did
not say what was missing inside a step. Now the stepper carries it, a step's
tooltip lists what it still needs in plain words (*SMS: message is empty*),
empty required fields are marked once you have left the step or tried to
submit, Summary opens with **Before you can submit** — each item linked to its
step and field — and **Submit for approval** with anything missing opens the
same list as a dialog instead of submitting.

**The stepper is one connected path, coloured by readiness.** A line joins the
steps; a step whose readiness item is met is green with a ✓ and the line after
it is green (Summary turns green when every item is met); the current step keeps
its orange highlight; a step you visited that still needs something has an
amber outline and dot; the rest are grey. Approval is grey, amber, green or red
with the approval state. The colours follow `campReady()`, not clicks, update
as you type, and never block moving between steps.

**Every type shows every step.** A step the type does not need — the Offer
step of an Information campaign, Targeting on a Universal one — stays on the
path, says it is optional, is not counted in *Ready to submit* and never turns
amber; it turns green when something is put in it.

Step by step:

1. **Info** — name, period, control group,
   program, and **channels**. Channels are grouped into **push** (SMS, MMS,
   e-mail, WhatsApp, mobile/web push — we send) and **pull** (telemarketing, in-app card,
   self-care banner, chatbot — shown when the customer comes). A campaign can use
   both kinds: the schedule applies to its push channels, and its pull channels
   are shown for the whole campaign period. Priority applies to pull channels only,
   because only there do campaigns compete for a slot.
   Objective, Description and Campaign Brand are **configurable fields** — an
   admin turns them on per customer in Parameters, so single-brand operators
   never see a brand picker.
2. **Targeting** — two columns: available segments on the left, the target on
   the right, with a live count of customers and of the segments you included
   and excluded; the global exclusion lists are a separate quiet line, since
   the marketer did not add them. Exclusions are channel-scoped.
3. **Offer / NBO** — name offers, or hand the choice to Next Best Offer.
   Each offer shows its **benefit** — the discount, bonus or gift defined on
   the offer; there is no separate benefit catalogue. An optional promo code, for
   manually chosen offers only: a switch, then Personal (a pool of unique
   codes), Generic (one code, with a usage limit and the quantity this campaign may use) or Hybrid, picked from
   defined codes rather than typed.
   Optional for Information, Event and Survey campaigns.
4. **Channel & content** — one content block per channel, written into the
   slots of a chosen template, with a live render (phone frame for SMS/push,
   mail frame for e-mail). A/B and dynamic content are two independent
   switches. Content can be copied from another campaign. With several
   channels each one has its own **tab**. The e-mail tab is the **email
   designer** itself — the current ECM's block editor with Design, Code and
   Preview, a template gallery and Brand kits (header and footer) — working
   directly on the campaign, with no separate window or Save. The **Order**
   channel is the exception: it is an *action*, not a message — its card asks
   for a product and a discount instead of content, and the order is placed on
   the campaign's schedule.
5. **Communication rules** — an explicit choice: apply the standard rules from
   Parameters (shown read-only) or customise them for this campaign.
6. **Schedule** — an explicit choice: Run now or Schedule, with its date and
   time. A **send calendar** beside the form shows this campaign's sends
   next to the other campaigns' (monthly or weekly, filterable by channel); a
   click on a day sets the date of a one-off send. The pre-sent period lives in Parameters now, not here.
7. **Approval** — its own step, with a timeline of who did what and the
   approval state. The approver activates; the marketer cannot.
8. **Summary** — *Before you can submit* at the top, then everything on one page
   for the final read.

**Send test** (in the editor header, and on every channel card) shows the
campaign as one test recipient receives it, on four surfaces side by side: the
phone's messages, the phone's lock screen and app, the mailbox, and the
operator's self-care website. A campaign fills the surfaces of its own
channels; an Offer campaign's offer also appears on the website under *Offers
for you*, because that is where the customer finds it after the message. The
surfaces fill in turn with a delivered time; the recipient can be changed, and
the personalised values follow their profile. Journeys have the same **Send
test**, sending every delivery step in order (decisions C21, J3, C22).

---

## 5. Template is design, content is text

The decision that removed the most duplication.

- A **template** is a design: a layout with named slots, per channel. A
  template is created where it is needed, with **+ New template** in the
  campaign's Channel & content step; **Edit** beside the list changes the
  chosen one and shows where else it is used. There is no Templates page —
  all content is created inside the campaign.
- **Content** is what goes in the slots, and it is written **inside a delivery**
  — in the campaign step or the journey step that sends it, with the render
  updating as you type.

So changing wording never touches a design, and one design serves many
campaigns. Content can be copied from another campaign when a message is nearly
the same.

---

## 6. Segments as a workbench

The segment editor is two columns:

- **Left — definition.** Name, description, group, source (datamart query,
  uploaded file, or SQL), and the query builder: column · operator · value,
  in groups that each have AND / OR and NOT and can be nested, with drag to
  reorder and duplicate per filter. Segment groups are created here too — a
  **Groups** tab on the list and **+ New** beside the field.
- **Right — audience.** Live insight that updates as filters change: headline
  counts, distribution charts, reachability by channel. Result rows are pulled
  on demand with **Search**, not on every keystroke.

The query builder is the one way to describe the audience; the
natural-language assistant was removed (decision S7).

---

## 7. Journeys

**Journey Builder opens on a list, like Campaign.** Campaign and journey are
equal top-level entities, and an operator with fifty journeys has to be able to
search them. The **Journey List** uses the campaign list's components: a search
by name or ID, status chips (Draft · Active · Paused · Ended), **Advanced
filters** (program, trigger type, channel used in a delivery step, owner,
datamart, updated date range), and per row the journey with its program, its
status, a **validation indicator** (the journey's checks — entry, exits,
reachability, content, active offers — as a small bar with the unresolved items
in the tooltip, the way the campaign list shows readiness), the trigger with its
event or segment, steps, version, customers inside, entered, converted and
conversion rate, and the last update with its owner. **Open** goes to the
canvas; **More** holds Monitor, Execution report, Copy and Pause / Resume (for
approvers and admins).

**A new journey starts on a creation screen**, the same centred one as a
campaign: a name, a description and **what starts it** as three cards — *When
something happens* (an event), *When someone enters a segment*, *On a schedule*
— each revealing its one follow-up field. **Start building** creates a Draft
with the entry step on the canvas; *Start from a template* opens a copy of an
existing journey. On the canvas, **‹ Journey list** goes back, and the journey
dropdown stays as a quick switcher.

The **Journey Builder** canvas of typed steps — entry, delivery, timer,
wait, condition, offer, NBO, parallel, external call, exit — colour-coded by
type, connected by edges you draw from a step's out port. Delivery steps are
owned by the journey. Their content is created on a page of its own, opened
from the step — the template, the text and a preview, or the email designer
for an e-mail step — and **Add to journey** puts it on the step.

The **Journey Monitor** shows per-customer state: participants, who is active,
deliveries, goal reached, events rejected by re-entry or concurrency rules, a
funnel by step, and a point-in-time participant list.

Both carry a **simulation strip** (see §9).

---

## 8. Dashboard, Program and Reports

- **Dashboard** — the page the prototype opens on. Presets per role, and
  panels can be hidden and re-added from a fixed set; there is no panel builder.
  - **Headline strip — business outcome only.** The Executive preset shows five
    tiles, and every one carries its denominator or comparison on the second
    line, never a bare percentage: **Campaigns** run in the period (active ·
    ended); **Converted customers** — the unit in the label, "2.3 % of
    delivered · 2.4M delivered" underneath, a tooltip saying what counts as a
    conversion; **Revenue** with the average per conversion; **ROI** with net
    and spend; and **Extra conversions from campaigns** — a two-segment bar,
    baseline grey and incremental turquoise, that sums to the converted total,
    with "n would have converted anyway · n thanks to campaigns", the share of
    all conversions, and a tooltip that walks through the control-group
    arithmetic. Each tile has a sparkline of the period's daily series and a
    delta against the previous period; a zero change says "no change" with no
    arrow. Revenue and ROI are marked *BSS feed*: in the prototype they
    are derived from the conversions (₴ 720 ARPU uplift per conversion, ₴ 1.10
    per message sent; ROI = net ÷ spend).
  - **Operator scale.** Aggregate figures on the dashboard and on Reports are
    multiplied once (`DEMO_SCALE`) so the CMO view reads as it would in
    production — millions delivered, tens of thousands converted. The row-level screens (campaign
    list, targeting, journeys, Operation analysis) keep the 30-customer demo
    set, because they are about individual records. The **Marketer preset** shows
    the state of the marketer's work instead: **Needs your action** (drafts,
    rejected, without content, ending within 7 days), **Waiting for approval**
    (with the oldest wait), **Going out this week** (scheduled sends, the next
    one named), **Live**, and **Top campaign** (the best conversion rate, with
    how many campaigns sit below average). Every tile opens what it counts. The
    Ops preset shows Customers reached, Conversions, Conversion rate, Waiting on
    you and Live. No preset puts Delivered, Opened or Clicked totals in the
    strip: summed across campaigns they are noise — per campaign they are in
    Campaign performance, which is the marketer's first panel.
  - **Campaign performance** — every campaign in the period with Status,
    Targeted, Delivered, Opened, Clicked (rates of delivered), Conversions,
    Conversion rate and Revenue, sortable by any column. Clicking a campaign
    opens its detail in the same panel: its funnel from Targeted to Converted,
    what the communication rules removed, its split by channel, and its
    control-group uplift when it has a control group. × returns to the table;
    **Open campaign ›** goes to the editor.
  - **Live now** — six counters, each with a status colour on a left bar, a dot
    and an icon, and a word saying what the colour means: running and live
    (turquoise), delivered today (green), next scheduled send (grey), waiting for
    approval (amber above zero), failed deliveries (red above zero, green
    "none" at zero). The numbers stay dark. Click a counter to open what it
    counts.
  - **Needs attention**, delivered and conversions per day, funnel and
    eliminations, by channel, by category, top journeys and control-group uplift
    (Executive).
- **Program** — list, overview, a Gantt timeline of members, a members picker,
  and settings: goal, contact cap, summary report.
- **Reports** — campaign and journey results, with CSV export (disabled in the
  prototype).

---

## 8b. Onboarding: Getting started and guided tours

ECM is a product people are dropped into, usually with a deadline. The
onboarding layer answers two questions — *what should I do first?* and *what is
this control?* — without turning either into an obstacle.

**The design principle: first-run guidance is shown once, can be restarted, and
never blocks.** A welcome card appears once per role. Everything else is opt-in
from the **?** button or the Getting started page. No tour prevents using the
page underneath it: the spotlight leaves the target fully live, and Skip and
Escape are on every step.

**Getting started** is a checklist per role — the marketer's runs from the
dashboard through a first campaign; the approver's is about the queue; the
admin's is the Parameters screens; the executive's is reading results.
Items tick themselves off **from real application state wherever that can be
observed** — a segment that was actually saved, a campaign that actually reached
*Pending approval* — rather than from having sat through a tour. Watching a tour
is not the same as having done the thing, and the checklist should not pretend
otherwise. Building a journey counts once a journey you made passes validation
with a delivery in it; grouping work, once a program you made has a member;
following a program, once its Timeline was opened.

**Guided tours** dim the page, cut a hole around one element and put a short
explanation beside it, with a step counter and a progress bar. Two things make
them more than a slideshow:

- They are **interactive**. A step that asks you to name the campaign waits
  until you have typed a name; a step that asks you to pick a channel waits
  until a channel is picked. The tour follows the user, not a script. On those
  steps the primary button is **Do it for me** and performs the step, so the
  same tour runs as a hands-off demo end to end. A secondary **Show me where**
  flashes the control instead. The primary button is never a no-op: a button
  whose only effect is a subtle highlight reads as broken.
- They follow the **real editor**. The campaign tour moves through the actual
  eight steps and honours their rules — on an Information campaign the tour passes
  over the Offer step, which is optional there.

Eight tours ship: *Create your first campaign* (the important one — seventeen
steps ending with a real campaign submitted for approval), *Create a segment*,
*Review and approve a campaign*, *Read the dashboard*, *Admin setup*, and one
per remaining top-level object:

- **Build your first journey** (marketer, admin) — Felix's balance-low story:
  *Create your journey* with the `balance_low` event, a Delivery with the
  journey's own SMS text, a Wait for event (`offer_accepted`, 1 day) whose
  *accepted* branch reaches the goal and whose *timeout* branch sends a push
  reminder, then Validate, Activate (the journey's existing activation path — a
  Draft ignores events), a test event from the simulation strip, and Journey
  Monitor.
- **Group work in a program** (marketer, admin) — a *Q4 Retention push*
  program with a goal and a contact cap, saved, given members, then read on its
  timeline and Overview.
- **Follow a program** (CMO, approver) — four read-only steps: dashboard,
  program list, goal progress, timeline.

Every top-level object therefore has its own first-run tour on the same engine,
with the same rules: a step waits for the user to act, and every waiting step
can be done for them.

Progress is remembered per role, so a tour abandoned halfway offers to resume.
A tour is written for one role; changing role stops it rather than walking
someone through screens they cannot see.

---

## 8c. Datamart (Administration)

**The principle: a datamart is a documented, profiled, access-controlled data
product, and segments consume it.** Not a list of tables with settings on them.

The screen that existed before answered "what columns are there". The questions
people actually arrived with were different: *what data do we even have? is it
current? what does this column mean? can I join it to something? if I change it,
what breaks?* The module is built around those five.

**What data exists.** A list of every datamart with its type — Customer (one row
per subscriber), Event (one row per thing that happened), Lookup (reference data
joined for its attributes) — its key column, its size, and what uses it, written
as "3 segments · 2 campaigns · 1 journey" rather than a number with no referent.

**Is it current.** Every datamart carries a health state derived from its last
load: fresh, stale, or failed. A stale datamart quietly makes every segment built
on it wrong, so the state is on the list row, on the detail header, and — for the
admin — in the dashboard's "Needs attention" queue.

**What a column means.** The Columns tab is the heart of it. Each attribute has a
readable label in EN and TR, a description, an attribute group, roles (key,
reference, output), privacy and masking, and a **profile computed from the actual
rows**: fill rate, distinct count, top values, min/max/mean. Nothing is
hard-coded; the profile is what the data says. A column with few distinct values
is offered as a **category**, which is what turns a free-text filter in Segments
into a value list with an `in` operator.

**Can I join it.** Relationships are declared here, validated so both sides have
the same type, and they are the *only* way a segment may join a second datamart.
Before, the join was hard-wired; now the segment builder reads the relationship
and shows the real columns.

**What breaks if I change it.** Usage is computed, never stored: which segments
filter on a column, which campaigns and journeys reach it through those segments,
and whether the column is a personalisation placeholder in content. Deleting a
datamart that something depends on is disabled with the reason. Changing a
column's type or key role while segments filter on it asks first and lists them.

Privacy is a first-class column property rather than a policy document. Personal
columns declare a masking rule, and the Data tab shows the values as a marketer
would see them at the flip of a toggle — the admin sees them unmasked, and the
screen says which of the two it is showing.

Loading is deliberately a **concept** in the prototype and labelled as one: the
source, the schedule, a simulated run and a load history with schema-change
notes. The guard rails it states for query-based sources — read-only view, a
100k-row preview cap and a 30 s statement timeout — are the ones the SQL
discussion in meeting 2 asked for.

---

## 8d. Operation analysis (Operate)

**The principle: one row-level screen with context above the grid, instead of
five raw grids.** The current product has five report screens — Delivery
Result, Elimination Result, Promotion Result, Active Promotions and Survey
Result — each a grid with a permanent NOT/AND/OR strip and nothing else: no
period, no campaign filter, no totals, no way back to the campaign, and the
technical ids first. Customers use them often, so the grid keeps its power; the
redesign adds what it lacked.

- **One scope bar** — period (last 7, 30 or 90 days), a searchable campaign
  picker, channel and campaign status, with Reset — filters every tab and stays
  put when you switch tabs.
- **Campaigns and journeys.** Journey Delivery steps produce rows too. The
  first column is the **Source** — a Campaign or Journey chip with the object's
  name — the scope bar has a **Source** filter (All · Campaigns · Journeys),
  and the picker lists campaigns and journeys. Journey rows link to the journey.
- **Four tabs.** *Deliveries* is one row per execution: source, status,
  channel, delivery type, execution date, targeted, delivered, eliminated,
  control group, delivery status. *Eliminations* shows who was removed and by
  which rule, with a breakdown by rule above the grid that uses the same reasons
  and shares as the dashboard funnel — the two screens agree, and a bar filters
  the grid. *Promotions* lists every promotion code with its promo code,
  recipient, result, sent date, validity and status; **Active only** replaces
  the separate Active Promotions screen. *Surveys* is the results view of §8e.
- **A summary strip per tab** — targeted, delivered, eliminated, control group
  and failed (red above zero); eliminated, the most-triggered rule, campaigns
  affected and share of targeted; codes issued, sent, redeemed, redemption rate
  and codes expiring within 7 days.
- **The grid** — column chooser (show, hide, reorder), sort on any header,
  resizable columns, a sticky header, 50-row pages. Technical ids are hidden
  until *Show technical IDs* or the chooser asks for them. The NOT/AND/OR
  builder opens from **Advanced filter** and each condition becomes a chip.
  **Export CSV** writes the filtered rows and visible columns; Excel is a
  concept. **Saved views** keep the scope, tab, columns and filters (in memory
  in the prototype; per user in the product).
- **A side panel** per row with every field, ids included, and **Open
  campaign ›**, **Open delivery** (the campaign's Channel & content step) and
  **Open customer** (a concept link).
- **Privacy.** Recipient e-mail and phone are masked in the grid, the panel and
  the export; an admin can reveal them with a switch.
- **Entry from a campaign.** **Results** on the campaign list and in the editor
  header opens Operation analysis on Deliveries, filtered to that campaign.
- **Reports vs Operation analysis.** Each page says it in one line: Reports is
  the aggregated, chart-led view; Operation analysis is the row-level,
  operational one.

The rows are a dated 90-day history built from each campaign's 90-day
dashboard totals, so the 90-day view agrees with the dashboard; shorter periods
are slices of that history.

---

## 8e. Surveys (Audience & content)

**The principle: a native feedback capability inside ECM.** Surveys ran through LimeSurvey; answers stayed in another tool.
Natively, responses land in the Event DataMart and become segmentable — the
detractors of last month are an audience like any other.

- **A survey is content, not a campaign type.** There is no survey campaign
  flow. In a campaign's *Channel & content* step every channel card (except
  telemarketing) has **Attach survey**; the journey Delivery step has the same
  control. SMS, e-mail and push get a personal `{{SURVEY_LINK}}` placeholder;
  In-App, Web Self Care and Chatbot render the questions inside the card.
- **The list** is cards or a table, with search and filters, and a
  **Templates** tab: ready-made surveys by use case and the ones a marketer
  saves.
- **A new survey** starts from scratch or from a template, then opens in the
  editor with five tabs: **Content** (pages, a thank-you page, and blocks —
  image, heading, text, button, divider, spacer, single choice, multiple
  choice, dropdown, short and long answer, rating, NPS, matrix — each with its
  own settings and display logic), **Style** (colours, fonts, progress,
  numbering), **Settings** (who can answer, one response per contact, link
  tracking), **Results** and **Export** (CSV). **Preview** runs the survey as
  a respondent.
- The module is the survey team's own design, embedded as it is (decision
  SV7); it replaces the earlier narrow six-type, ten-question builder.
- **Results** are in the survey's own Results tab and in the Surveys tab of
  Operation analysis, which has a survey picker;
  responses, response rate (of the deliveries that carried the survey), average
  score, completion rate and NPS; an NPS panel with promoters, passives and
  detractors as a stacked bar and the trend over the period; one chart per
  question, with the latest free-text answers under masked customer ids; and
  the response grid, whose side panel shows the full answer set, including the
  questions a branching rule skipped.

---

## 9. What is prototype scaffolding, not product

The prototype has **no back end, no clock and no sends**. Nothing leaves the
browser. Two things exist only to make it demonstrable, and since v41 they are
fenced off visually — a dashed purple strip with a `⚗ Simulation · demo only`
badge, in both the Journey Builder and the Journey Monitor:

- **Advance 1 day / Advance 5 days / Reset** — move a simulated clock so you can
  watch customers progress. In the product the monitor updates on its own.
- **Send event** — inject a business event for a chosen customer.

Buttons inside the strip are deliberately not styled as primary actions. The
prototype runs three simulated days at load so the monitor is not empty.

Also demo-only: 30 customers, 18 campaigns (one waiting for approval, one
sent back by the approver), 3 journeys of fixed sample data;
Send test draws what a test recipient would receive instead of sending it — unless the page is
served by the hosted sender app, in which case activating a journey also
sends one real message per channel to the recipients configured in that app (decision X9,
`sender/README.md`). The same app serves a fictional operator's website, *Demo Telco* (`/telco/`),
where a journey's self-care delivery appears as the banner in My account and its web push as a
browser notification (decision X11). Operation analysis exports
a real CSV of its demo rows; Excel export and Open customer are concepts. The data names
no real person: users come from one fictional list (the signed-in user is Ayşe
Demir in every role view), and sample customers have masked ids
(`CUS-****7919`), `+90 5XX XXX nn nn` numbers and `@example.com` addresses.

---

## 10. Visual language

One theme, Etiya commercial palette: navy primary, dark-orange accent, two
greys. The menu and the bars are a light lilac wash with dark text, not a solid
dark block, so the content leads and the brand stays present. Bordered cards with tinted section headers, an 8-point spacing grid,
36px inputs, tabular numerals for anything countable. Orange is reserved for
the primary action and the current step — it is never decoration.

Every field that needs explaining carries a tooltip. Row actions are labelled
buttons, not bare icons; the only icon-only control is the menu burger, and
collapsing the menu moves each label into a tooltip.

---

## 11. Known gaps in the prototype

- **Offers and Policies are hidden from every role** (not removed): their pages
  are still in `index.html`, but no menu entry leads to them. Campaigns still
  pick offers in the Offer step.
- Reports is a layout with sample numbers, not a reporting engine.
- Operation analysis and survey results read generated demo rows; saved views
  and new surveys last until the page reloads, and a newly attached survey
  has no responses.
- Nothing is persisted: a reload starts over. A guided tour resumed after a
  reload therefore always picks up from *New campaign* — the draft it was
  building no longer exists.
