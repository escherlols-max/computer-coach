# Computer Coach: design file

Design read, one line: **a teacher's desk by a window in the morning: warm paper, navy ink, one marigold accent that always means "the next thing to do"; the step number is the hero; the course is a six-stop path; motion only when something changed.** Volume: full strength on home (the entry point), turned down on the step screen (a working screen). Light theme only: the audience is older adults in daylight classrooms, and the product has one job.

Precedence used: the owner's explicit instruction (cursor highlight, look-here markers) → accessibility → no existing brand → the owner's taste (design-ui megafile) → the guide's bans → defaults.

## 1. Visual theme and atmosphere

- World: paper on a desk. Off-white ground with a warm tint, navy-black ink, hairlines instead of shadows. No gradients, no glows, no glass.
- One accent, marigold, with one meaning: the next thing to do. It is the primary button, the marker ring, the outline on the target element, and the current stop on the path. Nothing else is colored.
- The drawing is the course itself: a path of six stops, filled to where the learner stands.
- Texture: none. The interface is an instrument, not a poster.

## 2. Color tokens

```css
:root {
  --ground: #F6F2E8;        /* paper */
  --surface: #FCFBF6;       /* raised: one step up */
  --sunk: #ECE7DA;          /* wells, tracks, example blocks */
  --ink: #17223B;           /* primary text */
  --ink-2: #465069;         /* secondary text, 4.5:1+ on ground */
  --ink-3: #5C677C;         /* muted text, 5.1:1 on ground, 4.6:1 on sunk */
  --line: rgba(23, 34, 59, 0.12);
  --line-strong: rgba(23, 34, 59, 0.30);
  --accent: #F0A21A;        /* the next thing to do (fill) */
  --accent-press: #DC8F0C;
  --on-accent: #17223B;     /* ink on marigold: 7.4:1 */
  --success: #059669;
  --danger: #DC2626;
}
```

Measured pairs (WCAG 2.x): ink on ground 14.1:1, ink on surface 15.3:1, ink-2 on ground 7.2:1, ink-2 on sunk 6.5:1, ink-3 on ground 5.1:1, ink-3 on sunk 4.6:1, on-accent on accent 7.4:1, ground text on the ink label chip 14.1:1, success icon on ground 3.4:1. The accent is never used as text on paper; it is a fill under ink, or a ring that always carries a 1 px ink edge (the accent alone is 1.9:1 against paper, so the ink edge is what makes the ring legible).

## 3. Type

- Text: **Lexend** (variable, 400–700), self-hosted `fonts/Lexend-VF.woff`, subset to Latin + Vietnamese, 52 KB. Fallback: "Segoe UI", Arial, sans-serif. Chosen because it is the guide's accessibility-first face and is designed for reading proficiency; Figtree, the default stack, has no Vietnamese diacritics.
- Instrument face: **IBM Plex Mono** 400, `fonts/IBMPlexMono-Regular.woff`, 15 KB. Fallback: Consolas, monospace. Used only for true readings: "BƯỚC 5 / 12", key names, counts.
- Scale: 12 / 14 / 16 / 18 / 24 / 32, plus the hero numeral at 112. Body 18 px (older users), line height 1.6. Step title 24 px. Mono labels 12 px, uppercase, tracking 0.16em.
- Weights: 400 body, 500 buttons and emphasis, 600 rare. 700 only on the hero numeral.
- No italics. No uppercase labels in the text face.

## 4. Components and states

| Component | States |
|---|---|
| Primary button (pill, accent fill, ink text, 56 px) | default, hover (accent darkens, 180 ms), focus-visible (2 px ink ring, 3 px off), pressed (scale 0.97, 160 ms), disabled (45% opacity) |
| Secondary action (ink text with icon, 48 px, hairline rule above) | default, hover (ink-2), focus-visible, pressed |
| Text link | default (underlined), hover, focus-visible |
| Path stop (session row) | default, hover (surface step, no movement), focus-visible, pressed, current (accent marker, ink label), done (check icon, ink-2 text) |
| Segmented control (VI / EN) | default, active (surface step + hairline), focus-visible, pressed |
| Session overview | one screen per session before step 1: number, title, sentence, a mono facts line, outcomes, what you need, one primary action |
| Step list | every step as a numbered stop, done ones marked, press to jump to any step |
| Glossary | 37 terms, each with the other language beside it and a plain definition; live filter that ignores accents |
| Stuck help | a disclosure under each step with four recovery moves and a link to the glossary |
| Connection notice | a persistent strip under the header when a page fails to load or the device is offline: what happened, how to fix it, one retry action |
| Off-track hint | appears in a step when the browser is on a different site than the step needs; one action reopens the right page |
| Quit confirmation | the first press arms the item for four seconds, the second press quits |
| Coach toggle | a button on the browser bar hides or shows the coach, so Ctrl+Alt+H can never strand a learner |
| Menu button and menu | closed, hover, focus-visible, open; Escape closes and returns focus |
| Checkbox row (48 px) | unchecked, hover, focus-visible, checked (accent fill, ink check) |
| Disclosure (tip) | collapsed, expanded, focus-visible |
| Prompt block with copy | default, hover, focus-visible, pressed, copied (label reads "Đã sao chép" for 2 s) |
| Marker ring and label | lands once when the target appears, then static |
| Cursor ring | follows the pointer, hidden over the panel |
| Toast | polite live region, 4 s, no slide; only when the thing left the screen |

Loading: nothing under 300 ms (step content appears at once). Empty: home with no progress says what is true and offers the first action. Error: inline text under the control that failed, with the recovery action.

## 5. Layout principles

- One primary action per screen. Back and alternatives are text links.
- About seven elements. The hero numeral comes first; everything else is small on purpose.
- Group with space, then a hairline, then a sunk surface. Cards only where a surface step carries real hierarchy; never nested.
- 4 px grid: 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64. Left-aligned text. Line length at most 60 characters.
- The panel is 452 px wide because the audience needs 18 px type; it docks right, the browser fills the rest.
- Every surface speaks both languages: the panel, the browser bar, the start page, the markers and the toasts follow the VI / EN control in the panel header.

## 6. Elevation

- The panel floats over the desktop: one soft shadow in the ink's hue at 16%.
- Everything inside the panel is flat: hairlines and one step of the ramp.
- Radius system: panel 16, surfaces 12, controls 12, pill only for the primary action.

## 7. Motion tier

Subtle (dial 2). Tokens: `--ease: cubic-bezier(0.22, 1, 0.36, 1)`; press 160 ms; hover 180 ms; enter 8 px rise over 240 ms; page change 8 px rise over 200 ms. Transform and opacity only. Reduced motion: no transforms, states said in words. No loops.

## 8. Do's and don'ts

Do:
1. Use the accent only for the next thing to do.
2. Make the step number the largest thing on the step screen.
3. Set readings in mono capitals; set everything else in sentence case.
4. Give every control a focus-visible ring and an accessible name.
5. Keep targets at 48 px or more.
6. Say what is true in plain words; name the outcome on buttons.
7. Land the marker once, then leave it still.
8. Let the path show progress instead of a percentage.

Don't:
1. Add a second accent, a gradient, a glow or a colored shadow.
2. Stack cards inside cards or give every row a shadow.
3. Use weights above 600 outside the hero numeral.
4. Loop a pulse, shimmer or float on anything that is not live.
5. Greet, exclaim, or use em dashes and `...` in copy.
6. Animate width, height, top or left, or use `transition: all`.

## 9. Responsive behavior

- Desktop 1280 px and wider: browser fills the work area left of the 452 px panel.
- Below 1280 px: same structure; the browser narrows to a 640 px minimum.
- Text scaling (A− / A+): 90% to 140%. At the largest size the step content scrolls inside the panel and no fixed element covers a control.
- Touch screens: every target is 48 px or taller with 8 px between them.
