---
name: Write Component Documentation
description: Rules and patterns for creating documentation pages for UI components in the @materiakit/react-native library.
---

# Write Component Documentation

When tasked with writing or updating documentation for a UI component in `@materiakit/react-native`, you MUST adhere to the custom architecture and stylistic guidelines established for this project.

## 1. File Structure
Documentation consists of two synchronized files per component:
1. **Markdown Content**: `docs/content/<component_name>.md`
2. **React Page**: `docs/app/components/<component_name>.tsx`

Additionally, register the route in `docs/components/NavBar/NavBar.tsx` under `<NavBarSubheader>Components</NavBarSubheader>` and add a link in `docs/content/index.md`.

## 2. Markdown Guidelines (`docs/content/*.md`)
The markdown file handles the text, structure, and static code snippets.
- **Header Hierarchy**:
  - Use `# <ComponentName>` (H1) for the main page header. It must be at the root level.
  - Use `## <Section>` (H2) for major sections (`Usage`, `Variants`, `States`, `Icons`, `Props`, `Types`).
  - Use `### <Sub-section>` (H3) for individual variants, props, or types. Do NOT use H4 (`####`) or deeper, as the custom parser only supports up to H3.
- **Interactive Demos (Slots)**: Do not attempt to write JSX/React components inside the markdown file. Instead, use slot placeholders exactly formatted as `<!-- SLOT: DEMO_NAME -->`.
- **Inline Formatting & Readability**:
  - Enclose component names, filenames (e.g., `Button.tsx`), package names, symbols, types, prop names, and short literal values in backticks (e.g., `` `Button` ``, `` `"filled"` ``, `` `disabled` ``).
  - Keep inline code density readable: `InlineCode` renders as highlighted pills, so avoid crowding a paragraph with excessive backticked tokens or numbers when plain prose is clearer.
  - Do NOT wrap multi-word property assignments, inline style objects, or code expressions (e.g., `` `flexDirection: "row"` ``, `` `style={{ alignSelf: "flex-start" }}` ``) in backticks inside prose, as they wrap awkwardly across lines. Describe the behavior in plain language and show exact styles in `tsx` code blocks.
  - Do NOT reference internal theme color roles (e.g., `colors.surfaceContainerLow`, `colors.secondaryContainer`, `colors.onSurface`) or internal token paths (e.g., `tokens.elevation.level1`, `stateOpacity.*`) when explaining a component's visual states; describe the observable appearance directly (e.g., "filled active container", "subtle shadow elevation", "muted disabled styling").
  - Always use double quotes (`"..."`) for string values and string literal types (e.g., `` `"filled" | "outlined"` ``, `` `"standard"` ``), matching codebase style.
  - Use markdown links for referencing other sections (e.g., `[Iconography](/about/iconography)`). The custom renderer will automatically turn these into interactive `InlineLink` components.
- **Props Formatting Standard**:
  - When documenting props under `## Props` with `### <propName>`, strictly follow this pattern:
    ```markdown
    ### <propName>

    `<Type>`

    Description paragraph explaining what the prop controls.

    Default value: `<defaultValue>`
    ```
  - Do NOT use labels like `Type: ...` or bullet points. The type must be its own paragraph in backticks directly under the `###` header, followed by the description, and finally `Default value: ...` (if applicable).
  - Use double quotes for string literal types and default string values (e.g., `` `"filled"` ``, `` `"filled" | "tonal"` ``).
- **Unsupported Formatting (IMPORTANT)**:
  - Do NOT use markdown lists (neither bulleted `- ` / `* ` nor numbered `1. `). The parser does not parse list items and will render them incorrectly as unbroken text. Use regular paragraphs or `###` sub-sections instead.
  - Do NOT use bold markdown syntax (`**text**` or `__text__`). The custom inline renderer does not parse bold tags.
  - Do NOT use blockquotes (`> text`). Blockquotes are not supported by the parser.
  - Separate all paragraphs and blocks with double newlines (`\n\n`).
- **Tone & Intro Style**:
  - Write in a concise, neutral, engineering tone rather than promotional or marketing copy.
  - Avoid semicolons (`;`) in prose. Split into separate sentences with a period or use plain conjunctions instead.
  - Keep the introductory paragraph under `# <ComponentName>` to 1–2 direct sentences describing what the component does, where/how it is used in the UI, and its primary capabilities.
  - Do NOT repeat boilerplate openers like `"implements the Material Design 3 ... specification with ..."` or hype adjectives (`"seamlessly"`, `"mathematically harmonious"`, `"organic"`, `"fluid"`, `"comprehensive"`), and do not cram internal animation or implementation details into the intro when they are already covered in dedicated sections below.
- **Code Snippets**:
  - Use standard markdown code fences (e.g., ` ```tsx `) and never shorten snippets with `...`. Use `import type` for type-only imports, and omit redundant `import React from "react"` (React 18+ automatic JSX runtime; import only hooks such as `import { useState } from "react"` when used).
  - **Demo parity**: A snippet does not have to mirror the live demo item-for-item (item counts, copy, and demo-only handlers may differ), but it must never mislead—it must show the same API and behavior as the demo. Align `## Usage` with the primary (or first) item shown in `DEMO_MAIN`.
  - **Complete snippets (imports + component)**: Write complete, self-contained components for `## Usage` and for examples that lose meaning without surrounding setup (state and handlers, scroll handlers, `visible`/`onDismiss`, data arrays such as routes, custom icon definitions, or hooks when the example is about them). Complete snippets must compile on their own and never reference undefined `styles` or `colors`.
  - **JSX fragments**: For variants and states where only a prop changes (`mode`, `disabled`, `loading`, `elevated`, `borderless`, etc.), write a concise JSX fragment. A fragment may reuse `styles`, `colors`, or state already introduced in `## Usage` on the same page.
  - **Styles and colors**: Omit styles unrelated to the topic of the example. When layout styling is unavoidable, use a plain `StyleSheet.create` at the bottom of the snippet without hooks. Use `createStyles(tokens)` (or `createStyles(tokens, colors)`) with `useMemo` only when the example specifically demonstrates theme- or token-based styling. Never hardcode `rgba` or hex colors—always read colors from the theme so dark mode works.
  - **Numbers and default props**: Keep numeric literals that are the subject of the example (e.g., `size={32}`). In `createStyles(tokens)`, use tokens for spacing/radii; in plain `StyleSheet.create`, one-off layout numbers (`gap: 8`, `padding: 16`, `maxWidth: 360`) may stay as literals—extract named constants only for repeated values (e.g., `CIRCLE_SIZE = 48`) or non-obvious semantic values (e.g., `SCRIM_OPACITY = 0.32`). Omit default prop values (e.g., `size={24}` on `Icon`, `variant="bodyMedium"` on `MateriaText`) unless the example is specifically about that prop.
  - **Brevity**: Never bloat a snippet just to satisfy rules mechanically (for example, do not add `useMemo` + `useMateriaTokens` or extract extra components just to replace one layout number). Prefer a targeted cleanup (plain `StyleSheet.create`) over rewriting into a large component.

## 3. React Page Guidelines (`docs/app/components/*.tsx`)
The React page imports the markdown and renders it using `MarkdownRenderer`, supplying the live React components for the defined slots.
- **Importing Markdown**: Import the `.md` file directly (it is processed by a custom Metro transformer into a string).
  ```tsx
  import buttonContent from "@/content/button.md";
  ```
- **Rendering**: Wrap the page in `<PageContent>` and use `<MarkdownRenderer>`.
- **Figure Wrapper**: EVERY live demo provided in the `slots` object MUST be wrapped in the `<Figure>` component. If you need flexbox behavior to align items in a row, use the `<RowWrap>` component inside the `<Figure>` (e.g., `<Figure><RowWrap><Button /><Button /></RowWrap></Figure>`).
- **Semantic Unity in Demos**: Keep items within each demo slot cohesive around one realistic domain scenario (e.g., connectivity toggles, catalog search filters, place discovery suggestions). Avoid mixing unrelated contexts or using meta-labels named after internal prop behavior (such as `"Default checkmark"`, `"Custom icon"`, `"Delete only"`).
- **Demos (`.tsx`), Constants & Icons**: Demo pages are site code, not copy-paste snippets. Extract only repeated values into named constants; one-off layout widths (such as `maxWidth: 360`) may stay as literals. Use `useMateriaTokens()` for spacing where appropriate. Prefer icons registered in `docs/const/icons.ts`; if a realistic scenario needs an unregistered icon, leave the icon prop commented out with the intended `<name>-rounded` key rather than forcing a mismatched icon.
- **SEO/Title**: Always include the `<Head>` component from `expo-router/head` inside `<PageContent>` to set the page title format to `React Native Materia - <ComponentName>`.
  ```tsx
  import Head from "expo-router/head";
  // ...
  <PageContent>
    <Head>
      <title>React Native Materia - ComponentName</title>
    </Head>
    <MarkdownRenderer
      content={buttonContent}
      slots={{
        DEMO_MAIN: (
          <Figure>
            <Button mode="filled">Click Me</Button>
          </Figure>
        ),
      }}
    />
  </PageContent>
  ```

## 4. Standard Documentation Layout
A complete component documentation page must include the following sections in order:
1. **Title & Description**: `# ComponentName` followed by a brief introduction.
2. **Main Preview**: `<!-- SLOT: DEMO_MAIN -->` showing the primary use cases.
3. **Usage**: `## Usage` section with a basic `tsx` code snippet.
4. **Variants/States**: `## Variants` and `## States`. Each variant/state must have a subheader (`###`), a brief description, a demo slot, and a one-line code snippet.
5. **Props**: `## Props` section listing all properties as subheaders (`###`) with their TS type and description.
6. **Types**: `## Types` section listing related TS interfaces/types with code snippets.
