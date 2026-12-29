---
name: Write Issue
description: Rules, label selection, and templates for drafting GitHub issues of any type (bug, feature, enhancement, documentation, refactoring, task, etc.) in English for the @materiakit/react-native library.
---

# Write Issue

When asked to draft a GitHub issue for `@materiakit/react-native`, write it in **English**, select the appropriate repository label(s), phrase items as clear requirements (even when summarizing already completed work), and output the result directly in chat.

## 1. General Rules

- **No CLI (STRICT):** NEVER use `gh`, `curl`, GitHub API calls, or any other CLI tool to create, edit, or query GitHub issues. Always output the drafted issue as plain Markdown in chat for the user to copy and create manually on GitHub.
- **Language:** Always write the issue title and body in English.
- **Framing:** Frame all items as requirements/goals rather than past-tense changelogs (e.g., `fix ...`, `align ...`, `add ...`, not `fixed ...` or `we changed ...`).
- **Inline Code:** Wrap component names, filenames, prop names, modes, types, and token names in backticks (e.g., `` `BottomSheet` ``, `` `onDismiss` ``, `` `utils.ts` ``).
- **Units:** Use `dp` for physical dimensions and `ms` for durations (never `px`).
- **Title Length & Style:** Concise, action-oriented English title (~5–12 words), without markdown heading prefixes or trailing periods (e.g., `Align documentation, code snippets, and demos with library implementation`).

---

## 2. Labels (Required)

Always include `**Label:**` (or `**Labels:**` when 2 labels clearly apply) immediately after `**Title:**`. Choose strictly from the repository's active GitHub labels:

- `bug` — Something isn't working
- `docs` — Work related to documentation
- `documentation` — Improvements or additions to documentation
- `duplicate` — This issue or pull request already exists
- `enhancement` — New feature or request
- `feature` — New component or functionality
- `good first issue` — Good for newcomers
- `help wanted` — Extra attention is needed
- `invalid` — This doesn't seem right
- `question` — Further information is requested
- `refactoring` — Refining existing code without changing its external behavior
- `task` — General tasks and routine action items
- `wontfix` — This will not be worked on

---

## 3. Default Format (Compact)

Use this format **by default** for all issues. Keep the title and body length close to the reference examples below:

- **No extra headings** (`### Problems`, `### Scope of work`) — only `### Description`.
- **2–4 concise bullet points** under `### Description` (about 1–2 lines each).
- **Lowercase start** for every bullet point, phrased as requirements.

```markdown
**Title:**
`<Concise English title>`

**Label:**
`<label>`

### Description
- <first concise requirement starting with a lowercase letter>.
- <second concise requirement starting with a lowercase letter>.
- <third concise requirement starting with a lowercase letter>.
```

### Default Format Examples

```markdown
**Title:**
`Align documentation, code snippets, and demos with library implementation`

**Labels:**
`documentation`, `refactoring`

### Description
- fix factual inaccuracies across `About` and component docs to match `src/`, including `SafeAreaProvider` setup, `Portal` context boundaries, `contrastLevel` behavior, `Component Sizing` token shapes, `TextField`/`TouchableRipple`/`List`/`Switch` props, unexported types, and custom-icon disclaimers.
- standardize code snippets and demos in `docs/` by fixing broken `styles`/`colors` references, aligning `Usage` with `DEMO_MAIN`, removing redundant `import React` and default props, simplifying layout styles, and syncing `write-component-docs` / `write-about-docs` skills.
- remove internal `RippleHost` and `useRipple` exports from `src/components/TouchableRipple/index.ts` and update internal imports in `Chip` and `NavigationBar`.
```

```markdown
**Title:**
`Align BottomSheet with MD3 specification and fix Portal lifecycle`

**Labels:**
`bug`, `enhancement`

### Description
- fix `Portal` lifecycle bugs, including mount-order race conditions with `PortalHost`, redundant initial updates, and dynamic `hostName`/`name` changes.
- fix `BottomSheet` and `ModalBottomSheet` behavior and layout issues, including duplicate `onDismiss` calls, overscroll skirt style overrides, dynamic content height, non-dismissible standard sheets, and rapid visibility toggling.
- align `BottomSheet` with MD3 layout and accessibility specifications by scoping dialog semantics to modal sheets, adding an optional interactive drag handle, enforcing responsive width/margin/maxHeight constraints, and supporting web `Escape` dismissal.
```

---

## 4. Detailed Format (Only When Explicitly Requested)

Use this extended format only when the user explicitly asks for a detailed or full breakdown:

```markdown
**Title:**
`<Concise English title>`

**Label:**
`<label>`

### Description
1–2 sentences summarizing the issue or goal.

### Problems

- Concrete bug, gap, or spec deviation.
- Another concrete issue (include tokens, dimensions in `dp`, or a11y gaps where relevant).

### Scope of work

- Imperative action item describing the required change.
- Another imperative action item.
```
