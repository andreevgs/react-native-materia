---
name: Write Enhancement Issue
description: Rules and templates for drafting GitHub enhancement issues in English (full and compact formats) for the react-native-materia library.
---

# Write Enhancement Issue

When asked to draft a GitHub enhancement issue for `react-native-materia`, write it in **English**, phrased as clear requirements (even when summarizing already completed work), and choose the appropriate format below.

## 1. General Rules

- **Language:** Always write the issue title and body in English.
- **Framing:** Frame all items as requirements/goals rather than past-tense changelogs (e.g., `fix ...`, `align ...`, `add ...`, not `fixed ...` or `we changed ...`).
- **Inline Code:** Wrap component names, filenames, prop names, modes, and token names in backticks (e.g., `` `BottomSheet` ``, `` `onDismiss` ``, `` `utils.ts` ``).
- **Units:** Use `dp` for physical dimensions and `ms` for durations (never `px`).
- **Title:** Concise, action-oriented English title without markdown heading prefixes or trailing periods (e.g., `Aligning the Chip component with MD3 specification` or `Align BottomSheet with MD3 specification and fix Portal lifecycle`).

---

## 2. Full Format (Default)

Use this format by default for planned or detailed enhancement issues:

```markdown
**Title:**
`<Concise English title>`

### Description
1–2 sentences summarizing what currently deviates from MD3 or needs improvement and why.

### Problems

- Concrete gap, bug, or MD3 spec deviation.
- Another concrete issue (include specific tokens, dimensions in `dp`, or a11y gaps where relevant).

### Scope of work

- Imperative action item describing the required change.
- Another imperative action item.
```

### Full Format Example

```markdown
**Title:**
`Aligning the Chip component with MD3 specification`

### Description
Current `Chip` implementation deviates from the Material Design 3 specification. It lacks distinct chip types, proper interaction models, and accessibility requirements.

### Problems

- Non-standard `tonal` mode instead of MD3 variants (`flat` and `elevated`).
- Missing specialized chip types: Assist, Filter, Input, and Suggestion chips.
- No `selected` state and checkmark handling for Filter and Input chips.
- Lack of multi-action support (trailing remove button cannot be pressed independently from the chip body).
- No support for 24dp circular avatar in Input chip with 4dp leading space.
- Incorrect color tokens (using `outlineVariant` instead of `outline`, missing `onSurfaceVariant` for labels and `primary` for leading icons).
- Touch target does not satisfy the 48dp accessibility requirement.

### Scope of work

- Decompose implementation into `AssistChip`, `FilterChip`, `InputChip`, `SuggestionChip`, and `ChipSet`, keeping `Chip` as a unified facade.
- Implement independent touch target and ripple for the trailing remove action.
- Add selection logic with checkmark icon slot for `FilterChip`.
- Align container dimensions, paddings, icon sizes, and avatar radiuses with MD3 specs.
- Update color and shadow calculations in `utils.ts` to match MD3 color roles.
- Add proper accessibility roles (`button`, `checkbox`), states, and minimum 48dp touch target handling.
```

---

## 3. Compact / Flat Format

Use this format when the user asks for a short, brief, or flat enhancement issue:

- **No extra headings** (`### Problems`, `### Scope of work`) — only `### Description`.
- **3 very short bullet points** under `### Description`.
- **Lowercase start** for every bullet point, phrased as requirements.

```markdown
**Title:**
`<Concise English title>`

### Description
- <first short requirement starting with a lowercase letter>.
- <second short requirement starting with a lowercase letter>.
- <third short requirement starting with a lowercase letter>.
```

### Compact Format Example

```markdown
**Title:**
`Align BottomSheet with MD3 specification and fix Portal lifecycle`

### Description
- fix `Portal` lifecycle bugs, including mount-order race conditions with `PortalHost`, redundant initial updates, and dynamic `hostName`/`name` changes.
- fix `BottomSheet` and `ModalBottomSheet` behavior and layout issues, including duplicate `onDismiss` calls, overscroll skirt style overrides, dynamic content height, non-dismissible standard sheets, and rapid visibility toggling.
- align `BottomSheet` with MD3 layout and accessibility specifications by scoping dialog semantics to modal sheets, adding an optional interactive drag handle, enforcing responsive width/margin/maxHeight constraints, and supporting web `Escape` dismissal.
```
