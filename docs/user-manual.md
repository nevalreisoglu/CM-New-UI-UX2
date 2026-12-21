# ECM Journey Studio — user manual

How to use the product, screen by screen. It is a click-through model of the
redesigned Etiya Campaign Management front end: **nothing is sent and nothing is
saved between reloads.**

> Open `index.html` in a browser. No build, no server, no sign-in.

---

## Getting around

**The top bar** carries the menu burger, the product name, **User manual**,
the **?** help button, the **Role view** picker and your name. The menu and the
top and bottom bars are a light lilac wash, so the page content leads.

**The left menu** is grouped: Home · Plan & build · Audience & content · Operate
· Administration. The burger collapses it to an icon rail; the labels move into
tooltips, so nothing becomes unidentifiable.

**The breadcrumb** under the top bar reads *group › page › what you have open*.

**Role view** decides what you see. Switch it to check a screen as someone else:

| Role | Sees |
| --- | --- |
| Marketer | Dashboard, Getting started, Program, Campaign, Journey Builder, Segments, Reports, Operation analysis, Journey Monitor |
| Approver | Dashboard, Getting started, Program, Campaign, Journey Builder, Reports, Operation analysis, Journey Monitor — no Segments — plus the approve / activate and pause / resume actions |
| Admin | Everything the marketer sees, plus Datamart, Parameters and Release & licences |
| CMO / Executive | Dashboard, Getting started, Program, Reports, Journey Monitor |

If you switch to a role that may not see the open page, you are moved to the
first page it can.

**Tooltips.** A small **i** beside a label explains the field. Hover it.

**? (help).** Top right: guided tours, Getting started, this manual, and the
first-visit tips switch. See **Getting started and guided tours** below.

**User manual.** The button at the top right opens this manual. It is embedded
in the page, so it works offline and travels with the file — close it with
**Close**, **Esc**, or a click outside.

---

## Getting started and guided tours

The first time you open the product in a role, a card offers a short guided
tour. Take it or dismiss it — everything it covers is also on the **Getting
started** page, at your own pace.

### The ? button

Top right, beside the role picker. It opens:

- **Guided tours** — every tour for your role with its status (not started, part
  way through, or done ✓). Click one to start it, or to pick it up where you
  stopped.
- **Getting started** — the checklist page.
- **User manual** — this document.
- **Show tips on first visit** — turn the welcome card off for good.

### Getting started

Under **Home** in the left menu. A checklist for your role with a progress bar:
what to do, in what order, with **Show me** to run the matching tour and **Go to
page** to just go there.

Items tick themselves off when you do the real thing, not when you watch the
tour. Saving a segment ticks "Create a segment"; submitting a campaign ticks
"Submit a campaign for approval"; a journey you created with a message step
in it ticks "Build a journey"; a program you created with at least
one member ticks "Group work in a program"; opening a program's **Timeline**
ticks "Follow a program".

### What a tour looks like

The page dims, one control stays lit with an orange outline, and a dark card
beside it explains that control. The card shows which step you are on, a
progress bar, **Back**, **Skip tour**, and the main button.

The tours are **interactive**: on a step that asks you to do something, the tour
moves on by itself **once you actually do it**. Type the name and it advances;
pick a channel and it advances. You do not press Next on those steps.

On those steps the main button reads **Do it for me** and performs the step for
you with sample data, so you can watch rather than type. Using only *Do it for
me* and *Next*, the campaign tour runs end to end and leaves a real campaign
waiting for approval.

Next to the hint there is also **Show me where**, which flashes a ring around
the control the step is talking about — useful when the highlight is somewhere
you are not looking.

The lit control stays fully usable — you can click it and type in it; the rest
of the page is simply out of the way.

**Keyboard:** `→` or `Enter` for Next when it is allowed, `←` for Back, `Esc` to
leave the tour (it asks first).

### The tours

| Tour | Role | What it covers |
| --- | --- | --- |
| Create your first campaign | Marketer | Seventeen steps: name, goal, type, channels, targeting, offer, content, rules, schedule, and submitting for approval. Ends with a real campaign in the approver's queue. |
| Create a segment | Marketer | The workbench: name, group, DataMart, filters, the live audience insight, exclusion lists, save. |
| Review and approve a campaign | Approver | From "Needs attention" to the approval step and the decision. |
| Read the dashboard | Everyone | Period, headline KPIs, Live now, Needs attention, funnel and eliminations, control-group uplift. |
| Admin setup | Admin | The Parameters screens. |
| Group work in a program | Marketer, Admin | Nine steps: a *Q4 Retention push* program with its owner, period, a goal (5,000 conversions) and a contact cap; save it, add members, read the timeline and the goal progress. |
| Follow a program | CMO / Executive, Approver | Four read-only steps: the dashboard, the program list, a program's goal progress and its timeline. Nothing to edit. |

The program tour is interactive like the campaign tour: each step moves on when
you do it, and **Do it for me** does it with sample data. After a reload the
draft program is gone (nothing is saved), so **Continue** picks up from *New
program*.

### Turning it off

- **Show tips on first visit** in the **?** menu stops the welcome card.
- **Don't show again** on the welcome card does the same.
- Adding **`?notour`** to the URL suppresses the welcome card and the resume
  prompt for that visit — useful when demoing or taking screenshots.

A tour is written for one role. If you change the role picker while a tour is
running, it stops and says so; restart it from **? › Guided tours**.

Because nothing is kept across a reload, a tour resumed after
refreshing the page starts again from **New campaign** — the draft it was
building is gone.

---

## Dashboard

The page the product opens on. Pick the **period** first (last 7, 30 or 90
days); every number and every "vs prev." delta reads through it.

**The headline strip** shows business outcomes only. As an executive you see
five tiles:

| Tile | Big number | Line under it |
| --- | --- | --- |
| Campaigns | campaigns that ran in the period | how many are active and how many ended |
| Converted customers | customers who took the action the campaign asked for | "2.3% of delivered · 2.4M delivered" — the share and what it is a share of |
| Revenue | revenue, in ₴ | the average per conversion and the conversion count |
| ROI | e.g. `4.1x` | net and spend |
| Extra conversions from campaigns | conversions the control group says would not have happened | a bar split into "would have converted anyway" (grey) and "thanks to campaigns" (turquoise) — together they are the converted total — then the share of all conversions |

Hover the **i** on Converted customers and Extra conversions for what is
counted and the control-group arithmetic. Each tile has a small sparkline of
the period, day by day, and the change against the previous period; when
nothing changed it says *no change*, with no arrow. Revenue and ROI say **BSS
feed**: here they are calculated from the conversions, not
read from billing.

**Totals are at operator scale**: the totals on
the dashboard and on Reports are multiplied to a telecom operator's scale so
the screen reads as it would in production. The lists, targeting counts,
journeys and Operation analysis show the small 30-customer demo set as it is —
so a campaign that reaches 12 customers in Targeting shows tens of thousands
delivered here. That is the scale, not a bug.

As a **marketer** the strip is about your work, not totals:

| Tile | Big number | Line under it |
| --- | --- | --- |
| Needs your action | campaigns waiting on you | how many are drafts, rejected, without content, or ending within 7 days |
| Waiting for approval | campaigns in the approver's queue | how long the oldest has waited |
| Going out this week | scheduled sends in the next 7 days | the next one, by name and time |
| Live | active campaigns and journeys | how many end within 7 days |
| Top campaign | the campaign with the best conversion rate | how many campaigns are below average |

Click any tile to open the list behind it; **Top campaign** opens that
campaign's detail in Campaign performance.

The **admin** strip (the Ops preset) shows Customers reached, Conversions,
Conversion rate, **Waiting on you** and **Live**. **Approvers** and **CMO /
Executive** get the executive strip above.

Delivered, opened and clicked are not in the strip — summed over every campaign
they say nothing. They are per campaign, in **Campaign performance**, which for
a marketer is the first panel under the strip.

**Campaign performance** lists every campaign in the period: status, targeted,
delivered, opened, clicked, conversions, conversion rate and revenue. Click a
column header to sort. **Click a campaign** to see its detail in the same
panel — its funnel, what the communication rules removed, its channels, and its
control-group uplift if it has a control group. **×** takes you back to the
table; **Open campaign ›** opens it in the editor.

**Live now** shows what is running this minute. Each counter has a coloured
bar, dot and icon, and a word saying what the colour means: *running* and
*live* (turquoise), *delivered* (green), *scheduled* (grey), *pending* (amber —
campaigns waiting for approval), *failed* (red) or *none* (green, when nothing
failed). Click a counter to open what it counts.

Also on the page: **Needs attention** (click a row to open it), deliveries and
conversions per day, funnel and eliminations, by channel, by category, top
journeys and, for executives, control-group uplift.

Hide a panel with the × in its header; hidden panels reappear as buttons at
the bottom. The preset follows the role: Marketer for marketers, Ops for
admins, Executive for approvers and executives.

---

## Program

A program is the business initiative campaigns and journeys belong to.

1. **Program** in the menu → the list.
2. **+ New program**, or click a row.
3. **Overview** — goal progress, period, owner, rolled-up results of the members.
4. **Timeline** — a Gantt of the members over the program period, with today
   marked.
5. **Members** — **Add members** opens a picker of campaigns and journeys; tick
   and add.
6. **Settings** — goal, contact cap (how often this program may touch one
   customer), and the summary report.

---

## Building a campaign

**Campaign** in the menu opens the **Campaign List**: a search box, **Type**
chips (All · Offer · Information · Loyalty · Universal · Event · Survey), **Status** chips (All · Active · Draft · Pending
approval · Waiting for start date · Stopped · Expired) and **Advanced filters** for category, tag, campaign brand (when
the admin has turned it on), datamart, delivery status, created by and the
start and end dates. Each row shows how ready the campaign is to submit as a
small bar (hover it for what is missing).

Row actions: **Open** (or **Continue** on a draft), **Results** for a campaign
that has run, which opens Operation analysis filtered to it, and **More**:

- **Copy** — clones the settings into a new draft.
- **Stop campaign** — for an Active campaign or one waiting for its start date.
  Approvers and admins only; it asks first. Nothing more is sent or shown, and
  a stopped campaign does not start again — copy it to run it again.
- **Delete campaign** — drafts only, and it asks first. A draft a journey uses
  cannot be deleted.

A campaign approved before its start date reads **Waiting for start date** until
that day, then **Active**. **+ New campaign** starts a new one.

### Create your campaign

**+ New campaign** opens a short creation screen before the editor:

1. **Campaign name** — the cursor is already there. Required.
2. **What is it for?** — optional. Pick one objective card: Acquisition, Upsell /
   Cross-sell, Retention, Winback or Informational; click it again to clear it.
   Without a goal the header reads **Set goal** until you pick one. The goal decides the
   campaign type and category for you: Informational is an Information campaign,
   the other four are Offer campaigns filed under their category.
3. **Campaign type** — optional. **Offer**, **Information**, **Loyalty**,
   **Universal**, **Event** or **Survey**. Picking a goal selects the type for
   you; click another card if it should be different. Left empty, the campaign
   starts as an Offer campaign. Every type has all eight steps; the type only
   changes what is required (see *The eight steps*).
4. **How will it reach people?** — optional, and nothing is chosen for you.
   **We send it** (push: SMS, e-mail, WhatsApp, push), **The customer sees
   it when they come** (pull: telemarketing, in-app, self-care, chatbot), both, or neither.
   You pick the exact channels in the Info step.
5. **Start building** — creates the draft and opens the editor on **Info**,
   with the steps across the top.

Below that, **Start from a template** opens a copy of one of your three most
recent campaigns, and **Skip — go straight to the form** opens an empty editor.
The goal shows in the editor header and the channels in Info; both can still
be changed.

In the editor, **‹ Campaign list** goes back, and **Results** (once the
campaign has run) opens Operation analysis on its deliveries.

### The eight steps

`Info · Targeting · Offer · Channel & content · Communication rules · Schedule ·
Approval · Summary`

**You do not have to go in order.** Click any step in the stepper. Nothing
stops you saving — parts get done by different people on different days.

**Ready to submit** counts the six things you complete before an approver can
look at the campaign — five when the campaign type makes the offer or the
target optional:

| Step | Done when |
| --- | --- |
| Info | the campaign has a name, a start and end, and at least one channel |
| Targeting | at least one segment is included and the target has customers left |
| Offer | an offer is added, or Next Best Offer is chosen |
| Channel & content | every required slot of every channel is written — for variant B too when A/B is on; the Order channel needs its product (and the discount value, if it has a discount) |
| Communication rules | you chose *Apply the standard rules* or *Customise* |
| Schedule | you chose *Run now*, or *Schedule* with its date and time |

Approval is not on the list: it is the approver's decision, not something you
finish. The Approval step shows its **state** instead.

**The stepper is one path**, with a line between the steps, and its colours
follow that list rather than your clicks:

| Looks like | Means |
| --- | --- |
| Green circle with ✓, green label, green line after it | the step is done (Summary: everything is done) |
| Orange highlight | the step you are on — with a ✓ inside if it is also done |
| Amber outline and dot | you have been there, but it still needs something |
| Grey circle with its number | not started |
| Approval: grey · amber · green ✓ · red ✕ | not submitted · pending approval · approved · rejected |

**Hover a step** to see exactly what it still needs — *SMS: message is empty*,
*Choose how the rules apply*, *Choose Run now or Schedule*. A step turns green
the moment you fill what it needs, without leaving it, and goes back if you
clear it. Empty required fields are marked in red once you have left the step
(or tried to submit), never on first open. *Step n of 8 · Ready to submit: n of
6* on the right says the same in words.

**Every campaign type shows all eight steps.** The type changes what a step
needs:

| Type | What is different |
| --- | --- |
| Offer, Loyalty | nothing — every step is required |
| Information | the **Offer** step is optional |
| Universal | **Targeting** is optional: without a segment it reaches every customer; a segment narrows it. Global exclusion lists always apply |
| Event | the Offer step is optional, and Schedule has a third choice, **When an event happens**, with the event to pick |
| Survey | the Offer step is optional, and at least one channel must have a survey attached |

An optional step says so at its top and in its tooltip, is not counted in
*Ready to submit* (which then reads *n of 5*), never turns amber, and turns
green once you put something in it.

**The header** shows the status, the campaign type and the goal — **Goal: Retention**, for example.
Click the type chip to choose another type. Click the goal chip to change the
goal; a campaign opened with *Skip* reads **Set goal** until you pick one.
Changing the goal sets the type and category it suggests; the type can then be
changed again.

Each step opens with a heading that says what it is for — *Tell us about your
campaign*, *Who will you reach?*, *What will you offer?*, *How will you reach
them?*, *Set the ground rules*, *When will it go out?*, *Send it for approval*,
*Ready to launch*.

#### 1 · Info

Name (required — Next will refuse without it), start and end, control group,
and program. The goal is not asked again here — it is the chip in the header.
**Category** and **Sub Category** are filled from the goal and can be changed;
they appear only if an admin has left them on in Parameters › Campaign form.

**Channels** are in three groups:

- **Push — we send to the customer.** SMS, MMS, e-mail, WhatsApp, mobile/web
  push. One schedule for all of them.
- **Pull — shown when the customer comes.** Telemarketing (the agent's
  script), in-app card, self-care banner, chatbot. Nothing is sent; **Priority** decides which campaign wins the slot.
- **Action — done for the customer, no message.** **Order**: the campaign
  places an order for a product, with or without a discount. Nothing is written
  or sent.

A campaign can use channels from any of the groups together. Click a channel
chip to toggle it.

**Tags** — type a tag and press Enter; up to ten per campaign. × removes one.
The campaign list filters on them (Advanced filters › Tag).

*Objective*, *Description* and *Campaign Brand* appear only if an admin has
turned them on in Parameters.

#### 2 · Targeting

Available segments on the left, your target on the right. Search by name, ID or
group, or pick a group, then **Include** or **Exclude** a segment. The header of
**Target audience** shows the customers left and how many segments you included
and excluded; the global exclusion lists are on their own line underneath —
*+ 4 global exclusion lists are applied at send, per channel* — because you did
not add them. Exclusion lists are channel-scoped — excluding by SMS does not
exclude by e-mail.

**Calculate** works out the target and shows the result in the same box,
above the prioritization column: how many customers will be reached, and how
that number comes about — in the included segments, removed by your exclude
segments, removed by global exclusion lists. If you change the target
afterwards, the box says the result is out of date until you press Calculate
again.

**+ New segment…** here takes you to Segments; save it and come back, and it is
in the list.

#### 3 · Offer / NBO

Choose **Manual offer setup** to pick the offers yourself, or **Next Best
Offer** to let the decisioning pick one per customer. Optional for
Information, Event and Survey campaigns.

With Manual, **Campaign Offers** lists the catalogue, one row per offer and
benefit — the benefit is the discount, bonus or gift defined on the offer, so
an offer with two benefits is listed twice and one without reads *No
benefits*.

- **Search & Select** — narrow the table with **All brands**, **All
  categories** and the search box (offer name, offer ID, benefit name or
  benefit ID), then tick the rows. The box in the header ticks everything
  shown.
- **Paste IDs** — paste offer IDs separated by a comma, a space or a new line
  and press **Add offers**; the line beside the button says how many were
  added and which IDs were not found.
- The counter at the top right reads *n offers - n benefits (max 100)*.
- **Done** shows what you chose as a ranked list: **↑** moves a row up,
  **Remove** takes it out, **Edit selection** opens the table again.

**Promo code** — with offers you picked yourself, turn the switch on to give
the customer a code to claim the offer (with Next Best Offer there is none,
because the offer differs per customer). Choose how it is shared:

- **Personal** — a unique, single-use code for each customer. Pick the **code
  pool**; the line under it shows how many codes are ready against the
  customers in the target, and warns when there are too few.
- **Generic** — one code for the whole audience. Pick it from the list; its
  usage limit shows underneath. **Quantity** is how many times this campaign
  may use the code; leave it empty to use the code up to its limit. A quantity
  above the uses left on the code is flagged. **Manage codes** opens a dialog to add a code,
  change its usage limit (empty = no limit) or delete one no campaign uses.
- **Hybrid** — one campaign code with a pool of personal codes behind it.

Set **Valid until** if the code should expire, and put `{{PROMO_CODE}}` in the
content to print it. A switched-on promo code without a code, or with too few
codes in the pool, is listed in *Before you can submit*.

#### 4 · Channel & content

One tab per channel you picked (a single channel has no tab bar); the dot on
a tab turns green when that channel's content is ready. For each channel
except e-mail:

1. Choose a **template** (the design, with named slots), or press
   **+ New template** beside the list to create one: name it, set its layout
   and fixed blocks, **Save template**, and it is selected on the card.
   **Edit** beside the list opens the chosen design in the same dialog, which
   shows where else it is used. Templates have no page of their own: they
   are created and changed here, inside the campaign.
2. Fill the **slots** — subject, headline, body, CTA. The preview beside them
   renders as you type: a phone for SMS and push, a mail frame for e-mail.
3. The placeholder chips (`{{FIRST_NAME}}` and the like) insert a
   personalisation token where you last typed; in the preview they resolve to
   a sample customer.
4. **Copy content from campaign…** pulls wording from another campaign.
5. **Attach survey** adds a survey to the message (not on telemarketing) — see
   *Surveys* below.
6. **Send test** on the card opens the test send with this channel's surface
   highlighted — see **Send a test** below.

#### The email designer

The **Email** tab is the e-mail editor itself. There is no template list and
no separate Save here: what you build is the campaign's e-mail at once, and
the campaign's **Save** keeps it. A new e-mail starts empty — drag a block
in, or **Choose template**.

1. **Subject** (aim for 60 characters) and **Preheader** (100) — the counters
   and the inbox line on the right show how the mail looks before it is
   opened. **{ }** inserts a parameter.
2. **Design** — drag a block from the left onto the canvas, or click it:
   **Layouts** (1, 2 or 3 columns, 1/3 + 2/3, 2/3 + 1/3), **Basic** (Text,
   Image, Button, Divider, Spacer), **Rich content** (Image + text, Hero,
   Video, Social links, Menu, Custom HTML) and your **Saved blocks**. Click a
   block to change it on the right; double-click a text to type in place. The
   small bar on a selected block moves, duplicates or deletes it. With nothing
   selected the right side is **Email settings**: Brand kit, background, font
   and content width.
3. **Code** — the design as **JSON** (editable; *Valid* turns to *Invalid*
   while it cannot be read), **MJML** and **HTML**, beside a live preview.
4. **Preview** — the mail at a screen size: pick a phone, tablet, laptop or
   desktop in the toolbar, rotate it, set the zoom. Values in bold are a
   sample customer's.
5. **Templates** tab — every e-mail template and the starters; **Use
   template** replaces the design and keeps your texts where the template has
   a place for them. **Save as template** keeps the current design, without
   its text, as a template.
6. **Brand kit** tab — a Brand kit is a header and footer pair; **Edit** or
   **+ New Brand kit** sets the logo text, the footer line, the unsubscribe
   label, background and alignment.
7. **Send test** opens the test send; the last button of the toolbar shows
   the designer **full screen** (Esc leaves it).

Keys: Ctrl + Z / Ctrl + Y undo and redo, Ctrl + D duplicate, Del delete, Esc
deselect.

The **Order** card is different: it has no template, no text and no preview
of a message. Choose the **Product** (required) and the **Discount** — *No
discount*, *Percent off* or *Fixed amount off*, with its value. The box beside
it says what will happen. The order is placed on the campaign's schedule; add a
sending channel if the customer should also be told.

Under **Variants**, **A/B test** and **Dynamic by column** are independent
switches — you can use either, both, or neither. A/B adds a second set of
slots and the share each variant gets.

#### Send a test

**Send test** in the campaign header (or on a channel card) sends the campaign
to one test recipient and shows what they receive, side by side:

| Surface | What you see |
| --- | --- |
| Messages | the SMS, Interactive SMS, MMS or WhatsApp message on a phone |
| Mobile push & app | the push notification on the lock screen, or the in-app card |
| Email | the inbox with the new mail, opened below it |
| Website | the self-care site the customer signs in to, with **Offers for you** |

The surfaces fill one after another and each says when it was delivered and
to which number, address or app. A channel the campaign does not use says so.
An Offer campaign's offer always appears on the website, even when the
campaign itself sends by SMS; a campaign without an offer shows nothing there.

Pick another **Test recipient** at the top to see the message with their name,
plan and language — the personalised values are in bold. A recipient without
the app does not get a push, and the surface says why. **Send again** replays
the send. Nothing reaches a real customer, a report or a contact rule.

#### 5 · Communication rules

**Choose how the rules apply** — nothing is chosen for you, and the step is not
done until you choose:

- **Apply the standard rules** — the Parameters values, shown read-only: control
  group, channel cooldown, campaign-type overlap and the pre-sent period.
- **Customise for this campaign** — opens the rule table. Tick **Override
  elimination rules for this campaign** to send to everyone in the target. Per rule,
**Use it** removes the customer from this campaign's sends, and **Log it**
records the send so later campaigns respect it. Consent and global exclusion
lists always apply.

#### 6 · Schedule

- **When should it go out?** — **Run now** (once, right after approval) or
  **Schedule**. Neither is preselected, so nothing goes out by accident; the
  step is done once you choose, and for *Schedule* once its date and time are
  set. An **Event** campaign has a third choice, **When an event happens**:
  pick the event, and each customer in the target gets the message when the
  event happens to them, between the campaign's start and end date.
- **Recurrence** — Once, Daily, Weekly, Every 2 weeks or Monthly, with an end
  date or a number of sends, the time of day and, for weekly, the days.
- **Send time optimization** — let each customer receive it at the hour they
  usually engage.

**The send calendar** beside the form shows the month: this campaign's sends
in turquoise and the other campaigns' sends in grey, so you can see a crowded
day before you pick it. **‹ Today ›** move through the months, **Monthly /
Weekly** switches the view (the weekly one lists every send with its time), and
the **Channel** chips keep only the campaigns that send on that channel. With
*Schedule › Once*, click a day to send on that date.

All push channels of a campaign share one schedule. Pull channels are not
sent: they are shown from the campaign's start date to its end date, and the
step says so when the campaign has one.

#### 7 · Approval

As a marketer, pick the **approver** and **Submit for approval**; the campaign
goes to *Pending approval*. As an **approver**, the same step shows a
**Decision comment**, **Reject — back to Draft**, and **Approve & activate** at
the bottom. The history underneath shows who did what, when. The person who
builds a campaign is not the one who activates it.

If anything is still missing, **Submit for approval** does not submit: it opens
**Before you can submit** with the list, and each item takes you to its step and
field. **Save** and **Save & close** always work.

#### 8 · Summary

The whole campaign on one page. At the top, **Before you can submit** lists
everything still missing — click an item to go to its step and field — or reads
**Ready to submit** when nothing is. **Export PDF** opens the print dialog with
the summary alone on the page; choose *Save as PDF*. **Save**, **Save & close**,
or go back to any step.

---

## Segments

**Segments** in the menu → the list → **+ New segment**, or click a row.
**‹ Segments** goes back.

The list has a second tab, **Groups**: every segment group with how many
segments it holds. **+ New group** asks for a name and a description; **Edit**
renames it; **Delete** works once the group is empty.

The editor is a workbench:

**Left — definition.** Name, description, group, and the source: a datamart
query, an uploaded file, or SQL. **+ New** beside *Segment Group* creates a
group without leaving the segment. In the query builder each filter is
*column · operator · value*; **+ Add filter** for more, and the **AND / OR**
switch at the top says how they combine — the words beside it spell it out
(*match all of these*, *match any of these*). **NOT** keeps the customers who
do not match. **+ Add group** puts a set of filters with its own AND / OR and
NOT inside the list, for audiences such as *prepaid AND (Kyiv OR Odesa)*;
groups can hold groups, two levels deep. Drag a filter by its **≡** handle to
reorder it or move it into a group (or focus the handle and use the arrow
keys), **⧉** duplicates it, **Remove** deletes it. **Clear filters** starts
again. The column picker is
grouped by attribute group and shows each column's label; a column the admin
marked as a category offers a value list.

**Right — audience insight.** Counts and charts that update as you change
filters: distribution by the columns you filtered, reachability per channel.

**Preview rows** pulls the matching customer rows. Counts update without it;
rows need it, because pulling rows on every keystroke would be slow.

**Use as an exclusion list** turns the segment into an exclusion list and asks
for the channels it applies to. **Save**, **Save & new** (save and start
another), **Save & close** or **Cancel**.

---

## Surveys

Feedback surveys — NPS, ratings, choice and text questions — go out as content
inside a campaign or journey message. There is no Surveys page and no survey
campaign flow: you create a survey where you attach it.

### Create a survey

- **Campaign** → step **Channel & content** → on the channel's tab, **+ New
  survey** beside *Attach survey*.
- **Journey** → click a message step → **More options** → **New survey** under
  *Survey*.

The survey opens as a page of that campaign or journey, with **‹ Back**,
**Cancel** and **Add to campaign** (or **Add to journey**) at the top.

1. Pick **Start from scratch** or the template closest to what you want to
   ask; the use-case chips narrow the templates. Give it a **name** and create.
2. The editor opens on **Content**. On the left are the **pages** of the survey
   and the **Thank-you page**; **Add page** adds one. Under them, **Add
   blocks**: page content (image, heading, text, button, divider, spacer) and
   questions — **Single choice**, **Multiple choice**, **Dropdown**, **Short
   answer**, **Long answer**, **Rating**, **NPS** and **Matrix**.
3. Click a block on the page to edit it on the right: its text, its options,
   whether an answer is required, its look, and its **Display logic** — show it
   always, or only when an earlier answer matches.
4. **Style** sets the survey's colours, fonts, progress bar and numbering;
   **Settings** holds the name, who can answer (a personal link per contact, or
   anyone with the link), one response per contact, and link tracking.
5. **Preview** shows the survey as a respondent sees it, page by page, and lets
   you answer it. **Copy link** copies the survey address.
6. **Save**. **Save as template** keeps the survey as a template of your own.

7. **Add to campaign** / **Add to journey** saves the survey, attaches it and
   takes you back to the step. **Cancel** or **‹ Back** returns without
   attaching.

**Edit**, beside a chosen survey, opens it the same way. A survey attached in
several places changes in all of them, and a survey used by an active campaign
says so at the top: saved changes reach respondents right away.

### Attach it to a campaign or a journey

- **Campaign** → step **Channel & content** → on the channel card, **Attach
  survey** and pick an existing one (or create one, as above).
  - **SMS, e-mail, push**: a `{{SURVEY_LINK}}` chip appears with the other
    placeholders. Click in the text where the link should go, then click the
    chip. The preview prints a personal link; the card reminds you if the link
    is not in the text yet.
  - **In-App, Web Self Care, Chatbot**: nothing to insert — the questions
    render inside the card, under your content.
- **Journey** → click a message step → **More options** → **Survey**. The same rule:
  a link placeholder for sending channels, in the card for self care and chat.

### Read the results

The survey's own **Results** tab shows the responses, the completion and one
chart per question; **Export** downloads the responses as CSV (delimiter,
column headers, answers as labels or values, with or without unfinished
responses). **Operation analysis › Surveys** shows the same survey next to the
deliveries that carried it — see *Operation analysis* below. The two views
count their own sample responses, so their totals differ.

---

## Journeys

**Journey Builder** in the menu opens the builder on a journey. The header has
**‹ Journeys**, the journey name (click it to rename), its contact list,
**Journey settings**, **Monitor** and full screen. The row under it has the
**Version** picker, **+ New version**, **Test send**, **⋯** (history, layout,
stop) and **Send for approval**.

### Find or create a journey

1. **‹ Journeys** lists every journey with how it starts and its versions
   (*v2 Active · v3 Draft*). **Open** switches to one.
2. **+ Create journey** asks for a name and the contact list (Customers or
   Prospects) and opens an empty journey: a Start step and an Exit.
3. Click the **Start** step and choose how people enter: **Scheduled** (a
   segment, at set times), **API event** (when another system sends an event)
   or **Joins list**. The small chips are ready recipes — *Every day*, *Payment
   failed*, *Back in stock* and so on.

### Build the flow

- **Add a step**: press the **+** on a connection and pick the step, or drag it
  from **Add to journey** on the left onto a **+**.
- **Message** — Email, SMS, Push, Web push, Web self-care.
- **Offer** — *Offer* presents one offer you choose; *Next best offer* lets the
  decisioning pick one per customer (source, scope, minimum score, fallback).
- **Wait** — a duration.
- **Split** — *Segment* (a path per segment, plus everyone else), *Engagement*
  (opened · clicked · everyone else, on an earlier message), *Shuffle* (random
  shares) and *Parallel* (every branch runs at once, with a join rule).
- **Action** — *External call* (a system, a payload, where the answer is
  stored), *Call journey* (start another journey), *Control group*, *Exit*.
- **Click a step** to set it up in the panel on the right; the bin on the
  card, or Delete, removes it. The bar at the bottom lists what is still
  missing — click an item to go to its step.
- Zoom, fit, undo and redo are at the top left of the canvas; the minimap is
  at the bottom left.

### Content of a message step

Pick a ready message from the **Message** list, or press **Create content**.
The content opens on its own page: its name, the template, the text fields
with the placeholder chips and a live preview — and for an e-mail step, the
email designer. **Add to journey** puts it on the step and returns to the
builder; **Cancel** or **‹ Back to journey** leaves the step as it was. **Edit
content** reopens a content you created. Under **More options** a step takes an
offer, a survey and its sending rules.

### Versions and approval

- A **Draft** version can be changed freely. **Send for approval** (enabled
  once nothing is missing) asks for a version note and makes it **Waiting for
  approval**, read-only.
- An **approver** or **admin** opens the journey and presses **Approve &
  activate** or **Reject**. Approving makes the version **Active** and closes
  the version it replaces; rejecting sends it back to Draft.
- An **Active** version keeps its flow: only the message of a step can be
  swapped, and that change is sent for approval too. To change the flow, press
  **+ New version**.
- **⋯** holds the version history and **Stop journey**.

### Test send

**Test send** picks a delivery step and the journey's test users (set in
Journey settings), with sample values for the event fields. **Preview on
devices** in the same dialog shows every delivery of the version on the phone,
in the mailbox and on the website, in order, with the offers its Offer and
Next best offer steps hand out; change the **Test recipient** there to see it
with another customer's name and plan.

**Sending for real.** When the product is opened from the hosted sender site,
**Approve & activate** also sends one real message per channel the journey
uses — an SMS, an e-mail and a push to the recipients set up on that site — and
the links in them open the offer page. A **Web self-care** delivery becomes the
banner that appears after you sign in to **My account** on the Demo Telco site
(`/telco/`), and a **Web push** delivery shows as a browser notification while
that site is open.

**Monitor** in the header opens Journey Monitor on this journey.

### Journey Monitor

Per-customer state for the selected journey: status, version and activation of
every journey; participants and how they were admitted, who is active,
deliveries and failures, goal reached, and events rejected by re-entry or
concurrency rules. Below that, a funnel by step and a point-in-time participant
list (**Show state as of**), with **Download CSV** (a toast here),
and the execution log with **Clear**.

### The clock strip

Journey Monitor carries a strip with the clock controls, so you can watch
customers move through a journey:

- **Advance 1 day** / **Advance 5 days** — timers expire, mock delivery outcomes
  are generated, customers move on.
- **Reset** — back to day 0, participants reloaded from the entry segment.

Three days are run at load, so the monitor opens on **Day 3** with something
to show.

---

## Datamarts (admin)

**Administration › Datamart.** A catalogue of the data the platform can segment
on: what exists, how fresh it is, what each column means, how datamarts relate
and who depends on them. Admin only.

### Find a datamart

The list shows every datamart with its type, key column, size, last load and a
health pill — **✓ fresh**, **stale** or **✕ failed**. Search by name,
description or column name; narrow with the type and health chips.

Each row says what uses it ("3 segments · 2 campaigns · 1 journey") — click that
to jump to the Used by block. **Open** goes to the detail, **Preview data** goes
straight to the Data tab, and **⋯** holds Load data, Duplicate, Export data
dictionary and Delete. Delete is greyed with the reason when something depends
on the datamart.

### Document the columns

**Columns** is the tab that matters. One row per attribute, grouped by area and
collapsible, showing the label, type, roles, privacy, fill rate, distinct count
and how many segments filter on it. Turn on **Show technical names** to swap the
label and the database name.

Click a row to open the drawer on the right and document that column:

- **Identity** — the technical name (fixed), the EN and TR labels, a description
  and the attribute group. The label is what marketers see in the segment
  builder, so it is worth writing properly.
- **Type & mapping** — the data type, and the predefined column it maps to
  (`PHONE_NUMBER`, `E_MAIL`, `PUSH_TOKEN`) so channels know where to find the
  address.
- **Roles** — key, reference, output, sortable, nullable.
- **Privacy** — privacy level, sensitivity and the GDPR masking rule, with a
  live example of the masked value underneath.
- **Profile** — fill rate, distinct count, top values and min/max, all computed
  from the rows in front of you.
- **Used by** — the segments that filter on it, and a warning if the column is a
  personalisation placeholder in content.

**Save column**. If segments filter on the column and you changed its type or
its key role, it asks first and lists them.

Select several rows with the checkboxes to **bulk edit** group, privacy or
masking, or to mark them as categories.

### Mark a category

A text column with few distinct values gets a **Suggest: make this a category**
chip. One click accepts it, or tick *Use as category* in the drawer and press
**Fill from data** to collect the allowed values.

It matters because of what happens in Segments: a category column's filter stops
being a free-text box and becomes a **value list with the `in` operator**, so
nobody has to remember whether the region is written "Kyiv" or "KYIV".

### Define a relationship

**Relationships › + Add relationship.** Pick the target datamart, the column on
each side and the kind (many-to-one and so on). Both columns must have the same
type — it says so if they do not.

This is the only way a segment can join a second datamart. In the segment
builder, **Join a second DataMart** offers only related datamarts and shows the
real join columns.

### Check freshness

**Load & refresh** (a concept) shows the source, the schedule
and the load history — rows added, changed and failed, duration, and notes such
as a newly detected column. **Run now** simulates a load.

For query-based sources the page states the guard rails: the view is opened
read-only, the preview is capped at 100k rows and a statement is cancelled after
30 seconds.

**Delete all records** is at the bottom, in red. It empties the datamart and
keeps the column definitions, it asks you to type the datamart name, and it is
blocked entirely on the default main datamart.

### See the data

**Data** previews the first 50 rows with a search and a column filter, and a
profile card for whichever column you pick on the left.

Values are **masked per column privacy**. As an admin you see them unmasked and
the page says so; flip **View as marketer** to see exactly what a marketer
would. **Export sample (CSV)** always writes the masked values.

---

## Reports

**Reports** in the menu (Operate) is the aggregated, chart-led view of results;
the line at the top says so and **Operation analysis ›** takes you to the
row-level one.

- Pick the **period** with the chips; the figures read through it.
- The tiles show delivered, opened, clicked and converted, active campaigns
  and campaigns waiting for approval, followed by the charts and the
  **Campaigns** table (sent, delivered, open, click, conversions) with **Open**
  per row.
- Totals are at operator scale, like the dashboard.
- **+ Add panel**, **Ask the agent** and **Export** are disabled for now.

---

## Operation analysis

**Operation analysis** in the menu (Operate), or **Results** on a campaign.
Where Reports shows totals and charts, this page shows the rows behind them:
each delivery execution, each eliminated customer, each promotion code and each
survey response, with the ids support teams ask for. It replaces the old
Delivery, Elimination, Promotion, Active Promotions and Survey Result screens.

### Read an operational report

1. **Set the scope** on the bar at the top: the **period** (last 7, 30 or 90
   days), the **source** (all, campaigns or journeys), a **campaign or
   journey** (click *All campaigns and journeys* and type to search), a
   **channel** and a **campaign status**. The scope applies to every tab and
   stays when you switch tabs. **Reset** clears it.
2. **Pick a tab**:
   - **Deliveries** — one row per execution: targeted, delivered, eliminated,
     control group and the delivery status. Campaign and journey deliveries
     are both here; the **Source** column says which, and the **Source**
     filter on the scope bar shows just one kind.
   - **Eliminations** — who was removed before a send and by which rule. The
     bars above the grid split the total by rule, with the same rules and
     shares as the dashboard's funnel. **Click a bar** to see only that rule.
   - **Promotions** — every promotion code, its unique promo code, recipient,
     result, sent date, *Active until* and status. **Active only** shows the
     codes still valid and not yet redeemed.
   - **Surveys** — pick the survey at the top; see *Survey results* below.
3. **Read the strip** of totals under the tabs — it follows the scope.
4. **Click a row** to open the side panel with every field, the technical ids
   included, and **Open campaign ›**, **Open delivery** (the campaign's Channel
   & content step) and **Open customer** (a concept). On a journey row the
   links are **Open journey ›** and **Open delivery** (the Delivery step on the
   canvas). **Esc** or **×** closes it.

From a campaign, **Results** (on the campaign list, or at the top of the
editor) opens this page on Deliveries, already filtered to that campaign.

### Shape the grid

- **Columns** — tick to show or hide, **↑ ↓** to reorder, **Default columns**
  to undo.
- **Show technical IDs** — adds Communication, Delivery, Execution and Main DM
  ID (and the others per tab). They are hidden by default.
- **Sort** — click a column header; again to reverse, a third time to clear.
- **Resize** — drag the right edge of a header.
- **Advanced filter** — opens the condition builder: *column · operator ·
  value*, **NOT** on a single condition, **AND / OR** to join them. **Apply**
  turns each condition into a chip above the grid; × on a chip removes it.
- **Saved views** — **Save view**, give it a name, and pick it from **Saved
  views** later. It keeps the scope, the tab, the columns and the filters. The
  views are kept until you reload.

Recipient e-mail and phone are masked (`a•••@example.com`,
`+90 5•• ••• 12 34`). An admin can turn on **Show recipient details** in
Promotions.

### Export it

**Export CSV** downloads what the grid shows: the rows that match the scope and
filters, in their current order, with the visible columns. Masked values stay
masked. **Export Excel** is a concept and disabled.

### Survey results

In the **Surveys** tab: responses, response rate (of the messages delivered
with the survey), average score, completion rate and — for a survey with an NPS
question — the NPS. The **Net Promoter Score** panel shows promoters, passives
and detractors as one bar and the NPS over the period. Under it, one chart per
question, and the latest written answers for free-text questions. The grid
lists every response; click one to see all its answers, including the ones a
branching rule skipped.

---

## Administration (admin role)

- **Parameters** — a menu of four sections on the left, one shown at a time:
  - **Campaign form** — turn Objective, Description, Campaign Brand
    (multi-brand), **Category** and **Sub Category** on or off for this
    customer. A field that is off is not shown in the campaign form, the
    campaign list or its filters, and keeps its default value. Sub Category
    needs Category. Below the switches, **Categories** lists each category
    with its sub categories; add a category at the bottom, or type a sub
    category in a row and press Enter.
  - **Communication rules** — the **campaign pre-sent period**, the
    campaign-type overlap and the channel cooldowns every campaign starts with.
  - **Channels & senders** — per channel the sender profile, gateway, maximum
    volume per day and receiver column.
  - **Segment groups** — the same list as **Segments › Groups**; **+ New group**,
    edit, and delete when a group is empty.
- **Datamart** — the data catalogue. See **Datamarts (admin)** above.
- **Release & licences** — version and environment information, and the role
  and permission presets.

---

## Things worth knowing

- **Nothing is saved.** Reloading starts over from the sample data.
- **Nothing is sent.** Send test shows what a test recipient would receive, on
  screen. Operation analysis
  exports a real CSV — of demo rows.
- The sample data is 30 customers, 18 campaigns and 6 journeys. Two of the
  campaigns are in the approval loop: **2004** is waiting for approval and
  **2613** was sent back by the approver, so the dashboard and the approver
  tour have something to show. Every name, number and address is made up.
- **Esc** closes any dialog: the manual, the template dialog and the
  Operation analysis side panel.
- *Offers* and *Policies* are hidden from the menu for every role for now. The
  screens are still in the page and can be brought back without rework.
- The product opens on the **Dashboard**.
- Guided tours never block the page, and `?notour` in the URL turns off anything
  that would start on its own.
