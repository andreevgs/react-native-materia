---
name: Write Release
description: Rules, structure, and templates for drafting concise GitHub release titles and release notes in English for the @materiakit/react-native library.
---

# Write Release

When asked to draft a GitHub release title and release notes for `@materiakit/react-native`, write them in **English**, keep the copy concise and user-facing, and output the result directly in chat.

## 1. General Rules

- **No CLI (STRICT):** NEVER use `gh`, `curl`, GitHub API calls, or any other CLI tool to create, edit, or publish GitHub releases. Always output the drafted title and notes as plain Markdown in chat for the user to copy into GitHub Releases manually.
- **Language:** Always write both the release title and release notes in English.
- **Tone & Length:** Keep it short, factual, and clean. No emojis, no hype or marketing filler, and no exhaustive commit dumps.
- **Title Style:** Concise English phrase (~4–10 words) summarizing the main theme of the release, with no version/tag prefix (GitHub already renders the tag badge) and no trailing period.
- **Framing:** Use past tense for shipped changes (`Added ...`, `Fixed ...`, `Replaced ...`, `Removed ...`, `Upgraded ...`).
- **Inline Code:** Wrap package names, component names, filenames, prop names, modes, types, and APIs in backticks (e.g., `` `@materiakit/react-native` ``, `` `BottomSheet` ``, `` `useAnimatedStyle` ``).
- **Units:** Use `dp` for physical dimensions and `ms` for durations (never `px`).
- **Release Label:** Briefly note whether to mark the release as **Latest** (standard releases) or **Pre-release** (alpha/beta/rc tags).

---

## 2. Standard Structure

Always follow this compact layout:

```markdown
**Release title:**
```text
<Concise English title>
```

**Release notes:**
```markdown
<1-sentence intro naming `@materiakit/react-native` and the release scope.>

### Features
- <concise user-facing bullet>.

### Fixes
- <concise user-facing bullet>.

### Breaking Changes
- <concise breaking change and migration note>.

### Maintenance
- <optional concise bullet for workspace/docs/tooling updates>.

### Links

- Documentation: https://rn.materiakit.dev
- npm: https://www.npmjs.com/package/@materiakit/react-native
```
```

### Section Rules

- Include **only** the sections that actually have items (skip empty sections).
- Prioritize user-facing library changes (`### Breaking Changes`, `### Features`, `### Fixes`) over internal maintenance.
- Keep each bullet to **1–2 lines**. Group closely related internal changes into a single bullet.
- Always include the `### Links` block at the end with the exact Documentation and npm URLs.

---

## 3. Reference Examples

### Patch Release Example

**Release title:**
```text
React Native 0.85+ and Reanimated 4.7+ compatibility
```

**Release notes:**
```markdown
Patch release of `@materiakit/react-native` improving compatibility with React Native 0.85+ and Reanimated 4.7+.

### Fixes
- Replaced removed `StyleSheet.absoluteFillObject` usages across `ModalBottomSheet`, `Chip`, `NavigationBar`, `TextField`, and `TouchableRipple` with an internal `absoluteFillStyle` constant, restoring overlays, ripples, indicators, and outlined borders on React Native 0.85+ (Expo SDK 56–58).
- Removed redundant native dependency arrays from `useAnimatedStyle` in `AppBar` and `NavigationBar` to eliminate Reanimated 4.7+ runtime warnings.

### Maintenance
- Upgraded the `example` and `docs` workspaces to Expo SDK 58 (React Native 0.88, React 19.3, Reanimated 4.7, Gesture Handler 3.3).

### Links

- Documentation: https://rn.materiakit.dev
- npm: https://www.npmjs.com/package/@materiakit/react-native
```

### Minor Release Example

**Release title:**
```text
Dialog component and BottomSheet accessibility improvements
```

**Release notes:**
```markdown
Minor release of `@materiakit/react-native` adding the `Dialog` component and refining `BottomSheet` accessibility.

### Features
- Added `Dialog` component with `Portal`-based modal rendering, scrim dismissal, and MD3 elevation/typography tokens.

### Fixes
- Scoped dialog accessibility semantics in `BottomSheet` strictly to `ModalBottomSheet` and added web `Escape` key dismissal.

### Links

- Documentation: https://rn.materiakit.dev
- npm: https://www.npmjs.com/package/@materiakit/react-native
```
