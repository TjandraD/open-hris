---
name: open-hris
description: The staff board from the office lobby, made operable.
colors:
  board: "oklch(0.34 0.07 168)"
  board-hover: "oklch(0.41 0.075 168)"
  board-active: "oklch(0.27 0.06 168)"
  board-line: "oklch(0.5 0.07 168)"
  board-text: "oklch(0.92 0.03 168)"
  paper: "oklch(1 0 0)"
  tint: "oklch(0.965 0.012 168)"
  selected: "oklch(0.93 0.035 168)"
  line: "oklch(0.88 0.015 168)"
  edge: "oklch(0.58 0.035 168)"
  ink: "oklch(0.22 0.02 168)"
  ink-soft: "oklch(0.44 0.025 168)"
  waiting: "oklch(0.84 0.15 85)"
  waiting-edge: "oklch(0.55 0.12 75)"
  error: "oklch(0.48 0.16 28)"
  error-tint: "oklch(0.965 0.016 28)"
typography:
  3xl:
    fontFamily: "Barlow, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  2xl:
    fontFamily: "Barlow, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.4375rem"
    fontWeight: 600
    lineHeight: 1.2
  xl:
    fontFamily: "Barlow, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.35
  lg:
    fontFamily: "Barlow, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: 1.4
  base:
    fontFamily: "Barlow, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 500
    lineHeight: 1.45
    fontFeature: "tnum"
  sm:
    fontFamily: "Barlow, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.3
rounded:
  plate: "5px"
components:
  choice:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.plate}"
    padding: "0.5rem 0.75rem"
    height: "2.5rem"
  choice-checked:
    backgroundColor: "{colors.selected}"
  button:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.board}"
    typography: "{typography.lg}"
    rounded: "{rounded.plate}"
    padding: "0.4375rem 1rem"
    height: "2.5rem"
  button-hover:
    backgroundColor: "{colors.selected}"
  button-primary:
    backgroundColor: "{colors.board}"
    textColor: "{colors.paper}"
    rounded: "{rounded.plate}"
    height: "2.5rem"
  button-primary-hover:
    backgroundColor: "{colors.board-hover}"
  button-primary-active:
    backgroundColor: "{colors.board-active}"
  button-disabled:
    backgroundColor: "{colors.tint}"
    textColor: "{colors.ink-soft}"
  input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.lg}"
    rounded: "{rounded.plate}"
    padding: "0.4375rem 0.75rem"
    height: "2.5rem"
  rail-link-current:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.board}"
    rounded: "{rounded.plate}"
    padding: "0.5625rem 0.625rem"
  plate:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.plate}"
    padding: "0.4375rem 0.75rem 0.5rem"
  plate-decides:
    backgroundColor: "{colors.board}"
    textColor: "{colors.paper}"
  plate-person:
    backgroundColor: "{colors.selected}"
    textColor: "{colors.ink}"
---

# Design System: open-hris

## Overview

**Creative North Star: "The Office Board"**

open-hris looks like the staff board in an office lobby, made operable. The screen always draws who a person is, who they answer to and who decides. It never hides these facts in a form field.

The mood is calm, plain and exact, like a well-made official form. Deep enamel green holds the navigation and the primary action. The work area is pure white. A pale green second surface holds the detail panel. The system refuses the grey admin panel with one blue accent, crowded forms with tiny grey text, menus inside menus, and large empty screens.

**Key Characteristics:**
- A drawn reporting line, with right angles only.
- One typeface, Barlow, with tabular figures.
- 5px corners, green outlines and no shadows.
- The reason sits beside the number.
- HR screens are dense and made for a desk first. Staff screens are simple and made for a phone first.

## Colors

One green hue (168) builds the whole interface. Gold and red each carry one meaning.

### Primary
- **Board green** (`board`): the navigation rail, the sign-in background, the primary button, links, reporting lines, the table head rule, focus rings and the plate that decides.
- **Board states** (`board-hover`, `board-active`): hover and press on green. `board-active` is also the press colour of a link.
- **On board** (`board-text`, `board-line`): secondary text and hairlines on green.

### Neutral
- **Paper** (`paper`): the work area, fields and plates.
- **Tint** (`tint`): the detail panel, row hover, notices and disabled controls.
- **Selected** (`selected`): the selected row, the person in view, and button hover.
- **Line** (`line`): row and section dividers.
- **Edge** (`edge`): field borders, dashed empty places and link underlines at rest.
- **Ink** (`ink`) and **Soft ink** (`ink-soft`): body text and secondary text.

### Status
- **Gold** (`waiting`, ring `waiting-edge`): the waiting status mark.
- **Red** (`error`, ground `error-tint`): a wrong input or a refused action.

### Named Rules
**The Gold Waits Rule.** Gold means "waiting" and nothing else.

**The Red Is Wrong Rule.** Red means an error and nothing else. Do not use it for Reject, Terminate or a low balance.

**The Never Colour Alone Rule.** Each status has its own shape and its own words. An error has an icon and a sentence. A selected segment also gets a heavier weight.

## Typography

**Font:** Barlow (fallback `ui-sans-serif, system-ui, sans-serif`), in every role.

The body weight is 500. `h1`, `h2` and `h3` are 600. Weight 600 also marks names, labels, totals and values. Figures are tabular, so columns of numbers line up.

### Hierarchy
- **`text-3xl`** (600, 1.75rem, 1.15): the page title, `h1`.
- **`text-2xl`** (600, 1.4375rem, 1.2): section and panel titles, `h2`. The sign-in name uses it at 700.
- **`text-xl`** (600, 1.125rem, 1.35): `h3`, the day number, the ledger total. Lead text uses it at 500.
- **`text-lg`** (500, 1rem, 1.4): buttons, fields, rail links, names in rows and plates (600).
- **`text-base`** (500, 0.9375rem, 1.45): body text. Staff screens (`.app-staff`) raise it to 1rem.
- **`text-sm`** (500, 0.875rem, 1.3): the smallest text. Table heads, hints, second lines in cells.

Paragraphs stop at 68ch.

### Named Rules
**The 14px Floor Rule.** No text is below 14px (`text-sm`). The theme removes `text-xs`.

## Layout

### Spacing
The theme defines no spacing tokens. The build uses the Tailwind scale and small rem steps. Most gaps are 0.25, 0.375, 0.5, 0.625, 0.875, 1 and 1.25rem. Sections sit 2rem apart.

### HR shell (desk first)
The grid is a 14.5rem rail, the work area and, with a panel, a 29.25rem column. Below 80rem the rail is 13rem and the panel 25rem. Below 64rem the page is one column and the rail becomes a top bar with a Menu button. The rail lists the company first, then navigation, then the signed-in person last. HR has eight links in one flat list: Employees, Leave, Leave types, Departments, Positions, Public holidays, Import, Invitations. No groups and no submenus.

### Staff shell (phone first)
`.app-staff` keeps the same rail on a desk. Below 64rem the navigation links become tabs at the bottom edge, with safe-area padding. The one page action (`.thumb-bar`, `.panel-foot`) sits above the tabs, within reach of a thumb.

### Two-pane list
A table holds the list and a panel shows the selected row. The address (`#name`) names the selection, so Back works. The whole row is clickable. Tab reaches the name, the arrow keys move between names, and Enter chooses. Below 64rem the list and the panel take turns, and the panel has a back link.

A filtered table also folds by its own width. Below 39rem of table width the low-priority columns leave. Below 30rem the remaining facts fold under the name.

A list of names (departments, positions, leave types, holidays) keeps a small add form in the panel, under the selected row (`#add`). Its button is secondary. Below 64rem an "Add ..." button in the page head opens the panel and focuses the first field.

### Named Rules
**The Visible Selection Rule.** A hidden row is never the selection, so it is never actionable. When a filter hides the selected row, the first visible row takes the panel. With no visible row, the panel offers other ways to search. When the address names a hidden row, the filters lift.

**The 44px Rule.** Below 64rem, buttons, fields, filters, segments, the menu button and stand-alone links give a touch target of 44px (2.75rem).

## Elevation & Depth

The system is flat. It has no shadows. Depth comes from three surfaces (`paper`, `tint`, green) and from 1px to 2px rules. The one `box-shadow` in the code is an inset 1px or 2px rule under a table head, so that the rule stays with a sticky head.

Sticky elements are the rail, the panel, the panel foot, table heads and table foots. They separate with a surface or a rule.

## Shapes

One radius, `radius-plate` (5px), shapes plates, buttons, fields, notices and day cells. Status marks are circles. Outlines on plates, buttons, notices and counted days are 1.5px green. Fields and filters use 1px `edge`. Connectors are 2px green lines.

A dashed outline means an empty place or a day that does not count.

## Components

### Buttons
Plain and exact. The label names the effect ("Approve 4 days").
- **Secondary** (`.button`): paper, green text, 1.5px green border, 40px high (44px below 64rem).
- **Primary** (`.button-primary`): green with white text. One primary button for each task.
- **States:** hover, active, focus (2.5px green outline, 2px offset) and disabled (tint, soft ink, `line` border). While the server works, the button is disabled and its label says so.
- **In a panel foot** (`.decision`): the other choice (Reject, Cancel) on the left, the primary on the right, twice as wide. One button takes the full width.
- **In the main column** (`.actions`): the primary comes first. The page head is different: its primary sits last.

### Links
Green with an underline at rest in `edge`. Hover thickens the underline to 2px.

### Fields
The label stays above the field. Fields have a 1px `edge` border and turn green on hover and focus. An invalid field gets a 2px red border, and a sentence says what is wrong and what to do. A filter (`.filter`) carries its label inside its border. The chosen segment fills green. Segments are buttons (`aria-pressed`) for a choice, or links (`aria-current`) to another page, such as the year switch.

Required is the default and has no mark. Mark the others "(optional)". Use "(required)" only where a field looks like an extra, such as the note on a balance change. A job form asks Position, Department, Manager, in that order.

### Radios and checkboxes
The whole bordered label is the target (`.choice`): 40px high, 44px below 64rem. A checked choice fills `selected` with a green border. A second line is `text-sm` soft ink. `.choice-row` lays short choices, such as weekdays, in a grid of columns at least 8.5rem wide.

### Messages
A notice gives the result first, then the next step. It has a 1.5px green border on tint. The error notice uses red, `error-tint` and an icon. A result message is the product's own sentence and names the thing: "Department added: Logistics.", "Invitation sent to ...".

**The Effect Above The Button Rule.** The effect of an action stands directly above its button. After a save, a full form shows the result, and its form, warnings and button go away.

### Navigation
Rail links are white on green. The current page is a paper block with green text. A waiting count sits at the right of its link.

### Tables
A dense list with a 2px green rule under a sticky head, 1px row dividers and right-aligned numbers. The selected row fills `selected`. Second facts sit under the first in `text-sm` soft ink.

### Comparison table
`.ledger-compare` shows a change side by side: the detail, "Before", and "From" the date. New values are bold.

### Statuses
A 15px circle and words. Waiting is a gold disc with a ring, and its words can name who must act. Approved is green with a tick. Rejected is soft ink with a cross. Cancelled is soft ink with a dash.

### Reporting line (signature)
It reads from the top: who decides, the person, who reports to them.
- **Solid green** (`.plate-decides`): the one who decides.
- **Pale green** (`.plate-person`): the person in view.
- **Outline** (`.plate`): a higher manager.
- **Dashed** (`.plate-empty`): an empty place, such as "No manager". No line starts from it.
- **List shape** (`.line-list`): one report on each row with the position. Six reports show, then "and N more". Use it when the panel is about the person.
- **Spread shape** (`.line-spread`): names side by side under a crossbar. Four show, then "and N more". Use it when the panel is short, as in a leave request.
- **Links:** on HR employee screens, each manager and report name is underlined and opens that person. So the line works upward and downward. The whole plate is the target. A name that does not lead anywhere is plain.

After a selection the line draws from the top down in 260ms (`ease-board`). Reduced motion turns this off.

**The Right Angle Rule.** Connectors are vertical or horizontal only.

**The Named End Rule.** Every line ends at a named person, or at "You decide" when the signed-in person decides. That plate says why. No line leads to a blank.

### Date strip
It shows each calendar day of a request. A counted day has a solid green outline and its number in the count ("Day 1"). A weekend or public holiday is dashed and says "Off" or "Holiday". Five columns show a week of workdays. Longer ranges use seven columns (`.strip-weeks`). The request form hides the strip beyond 28 days.

### Ledger
It shows every balance as a sum. Each row names a cause. Plus and minus signs are written, with a true minus sign. The total row has a 2px green rule above it and says what the number is, such as "Balance if you approve" or "Days you do not have".

## Do's and Don'ts

### Do:
- **Do** show the reason beside every balance, status and refusal.
- **Do** say the effect before the user acts ("the balance goes from 11 to 6").
- **Do** keep the company name visible at the top of the rail.
- **Do** give each status a shape and words.
- **Do** underline a name that leads to a person.
- **Do** import `app/assets/tailwind/theme.css` for tokens. It is the single source.

### Don't:
- **Don't** use gold for anything except waiting.
- **Don't** use red for anything except errors.
- **Don't** set text below 14px.
- **Don't** add shadows.
- **Don't** draw diagonal or curved connectors.
- **Don't** leave a hidden row selected or actionable.
- **Don't** build crowded forms, tiny grey text, menus inside menus or empty screens.

## Open Items

- The Rails app imports the tokens but does not load the Barlow font files yet. It falls back to the system sans. The files are in `design/assets/fonts/`.
- Employee status names (Active, Terminated) are provisional. There is no name for a person with a future hire date.
