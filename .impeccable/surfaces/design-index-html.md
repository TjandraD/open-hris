---
version: 1
slug: "design-index-html"
primary_target: "design/index.html"
related_targets: []
---

# open-hris v1 key screens

Mode: operate. Code-led. Static, clickable HTML in `design/`, later carried into Rails views.
Audience: HR admins on laptops (dense tables); employees and managers on phones (leave).
User picked "Office board" on 2026-12-22. The date strip in leave requests comes from the wall calendar sketch.
Avoid: old enterprise HR (crowded, tiny grey text, nested menus) and too much empty space.

## Direction contract

- **THESIS:** The staff board from the office lobby, made operable: who someone is, who they answer to and who decides is always drawn, never buried in a field. It refuses the grey-and-one-blue admin panel.
- **OWN-WORLD:** Deep enamel green owns the whole navigation rail and the primary action. White lettering on it, pure white work area, pale green second surface for the detail panel. Gold appears only as the "waiting" mark. Barlow in every role, tabular figures. 5px corners, 1.5px green outlines, no shadows. Lines run only at right angles and always end at a named person.
- **STORY:** HR finds a person or a request in one look at a full table, sees the reason beside every number, and acts knowing the effect. Staff see their balance, why it is that number, and what a request will cost.
- **FIRST VIEWPORT:** 1440x900: 232px green rail with company name first, navigation, signed-in person last; a table with ten or more people visible; a 468px panel for the selected row with the reporting line on top, facts, the ledger sum, and the decision button at the bottom right. 390x844: balance and its ledger first, primary action within thumb reach.
- **FORM:** Office organisation board, position 3 of 7. seed:e30363c13e2389b1
- **FINISH:** "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

Signature move: the reporting line. Signature interaction: choosing a row redraws the line for that person.
