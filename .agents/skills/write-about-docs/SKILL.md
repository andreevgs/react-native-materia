---
name: Write About Documentation
description: Rules, stylistic guidelines, and patterns for creating documentation pages for the About section (guides, architecture, core concepts) in the @materiakit/react-native library.
---

# Write About Documentation

When tasked with writing or updating documentation for the **About** section (such as Getting Started, Provider, Theming, Tokens, Typography, Iconography, Portal, etc.) in `@materiakit/react-native`, you MUST adhere to the custom architecture and stylistic guidelines established for this project.

## 1. File Structure
Documentation consists of two synchronized files per topic:
1. **Markdown Content**: `docs/content/<topic_name>.md` (e.g., `getting-started.md`, `theming.md`, `provider.md`)
2. **React Page**: `docs/app/about/<topic_name>.tsx`

Additionally, ensure the route is registered in the navigation sidebar in `docs/components/NavBar/NavBar.tsx` under `<NavBarSubheader>About</NavBarSubheader>`.

## 2. Markdown Guidelines (`docs/content/*.md`)
The markdown file handles text explanations, conceptual architecture, and static code examples. Because the project uses a lightweight custom markdown parser (`docs/utils/md-parser.ts`), you must strictly respect its syntax rules and limitations:

- **Header Hierarchy**:
  - Use `# <TopicTitle>` (H1) for the main page header. It must be at the root level.
  - Use `## <Section>` (H2) for major sections (`Overview`, `Setup`, `Usage`, `Configuration`, `API`, `Hooks`).
  - Use `### <Sub-section>` (H3) for sub-topics, variants, or individual hooks.
  - Do NOT use H4 (`####`) or deeper, as the custom parser only supports up to H3.
- **Unsupported Formatting (IMPORTANT)**:
  - Do NOT use markdown lists (neither bulleted `- ` / `* ` nor numbered `1. `). The parser does not parse list items and will render them incorrectly as unbroken text. Use regular paragraphs or `###` sub-sections instead.
  - Do NOT use bold markdown syntax (`**text**` or `__text__`). The custom inline renderer does not parse bold tags.
  - Do NOT use blockquotes (`> text`). Blockquotes are not supported by the parser.
  - Separate all paragraphs and blocks with double newlines (`\n\n`).
- **Inline Formatting & Readability**:
  - Enclose component names, filenames (e.g., `App.tsx`), package names (e.g., `react-native-gesture-handler`), symbols, types, prop names, and short literal values in backticks (e.g., `` `MateriaProvider` ``, `` `useMateriaTheme` ``, `` `"system"` ``).
  - Keep inline code density readable: `InlineCode` renders as highlighted pills, so avoid crowding a paragraph with excessive backticked tokens or multi-word property assignments (e.g., `` `flexDirection: "row"` ``) that wrap awkwardly across lines; show exact style objects in `tsx` code blocks instead.
  - Unless the guide specifically documents theming or tokens, describe visual states in plain language rather than citing internal color role names or token paths.
  - Always use double quotes (`"..."`) for string values and string literal types (e.g., `` `"light" | "dark" | "system"` ``, `` `"standard"` ``), matching codebase style.
  - Use standard markdown links for references (e.g., `[Material Theme Builder](https://material-foundation.github.io/material-theme-builder/)` or internal routes like `[Theming](/about/theming)`). The custom renderer automatically converts these to interactive `InlineLink` components.
- **Props Formatting Standard**:
  - When documenting props with `### <propName>`, strictly follow this pattern:
    ```markdown
    ### <propName>

    `<Type>`

    Description paragraph explaining what the prop controls.

    Default value: `<defaultValue>`
    ```
  - Do NOT use labels like `Type: ...` or bullet points. The type must be its own paragraph in backticks directly under the `###` header, followed by the description, and finally `Default value: ...` (if applicable).
  - Use double quotes for string literal types and default string values (e.g., `` `"system"` ``, `` `"standard" | "medium" | "high"` ``).
- **Interactive Demos (Slots)**:
  - If a live demo or interactive figure is needed, do NOT write JSX inside markdown. Instead, use slot placeholders: `<!-- SLOT: DEMO_NAME -->`.
- **Tone & Intro Style**:
  - Write in a concise, neutral, engineering tone rather than promotional or marketing copy.
  - Avoid semicolons (`;`) in prose. Split into separate sentences with a period or use plain conjunctions instead.
  - Open `# <TopicTitle>` with 1–2 direct sentences stating what the subsystem does and what problem or capability it handles.
  - Avoid boilerplate phrasing and hype adjectives (`"seamlessly"`, `"mathematically balanced"`, `"fluid"`, `"comprehensive suite"`, `"total control"`).
- **Code Snippets**:
  - Use standard markdown code fences (e.g., ` ```tsx `, ` ```bash `, ` ```js `), never truncate with `...`, use `import type` for type-only imports, and omit redundant `import React from "react"` (React 18+ automatic JSX runtime; import only hooks when used).
  - **Complete snippets**: About pages (Getting Started, Provider, Theming, Portal, Typography, etc.) generally use complete, self-contained snippets (imports + component) because the surrounding setup is itself the subject of the example. Complete snippets must never reference undefined `styles` or `colors`.
  - **Styles and colors**: Omit styles unrelated to the topic of the example. When layout styling is unavoidable, use a plain `StyleSheet.create` at the bottom of the snippet without hooks. Use `createStyles(tokens)` (or `createStyles(tokens, colors)`) with `useMemo` only when the example specifically demonstrates styling with theme colors or design tokens. Never hardcode `rgba` or hex colors—always read colors from the theme so dark mode works.
  - **Numbers and default props**: Keep numeric literals that are the subject of the example. In `createStyles(tokens)`, use tokens for spacing/radii; in plain `StyleSheet.create`, one-off layout numbers (`gap: 16`, `padding: 16`) may stay as literals—extract named constants only for repeated or non-obvious semantic values (e.g., `SCRIM_OPACITY = 0.32`). Omit default prop values unless the example is specifically about that prop.
  - **Brevity**: Never bloat a snippet just to satisfy rules mechanically (for example, do not introduce `useMemo` + `useMateriaTokens` or extract helper wrapper components just to replace one `gap` or `padding` value in a provider setup snippet). Prefer a targeted edit (plain `StyleSheet.create`) over expanding a simple example into a large component.

## 3. React Page Guidelines (`docs/app/about/*.tsx`)
The React page imports the markdown content and renders it via `MarkdownRenderer`, optionally providing live components for defined slots.

- **Importing Markdown**: Import the `.md` file directly:
  ```tsx
  import themingContent from "@/content/theming.md";
  ```
- **Structure & Wrapper**: Always wrap the page in `<PageContent>`:
  ```tsx
  import React from "react";
  import Head from "expo-router/head";
  import { PageContent } from "@/components/Page/PageContent";
  import { MarkdownRenderer } from "@/components/MarkdownRenderer";
  import themingContent from "@/content/theming.md";

  const ThemingPage = () => {
    return (
      <PageContent>
        <Head>
          <title>React Native Materia - Theming</title>
        </Head>
        <MarkdownRenderer content={themingContent} />
      </PageContent>
    );
  };

  export default ThemingPage;
  ```
- **SEO/Title**: Always include `<Head>` from `expo-router/head` inside `<PageContent>` with title format `React Native Materia - <TopicTitle>`.
- **Slots & Figures**: If slots are defined in the markdown, supply them via the `slots` prop of `<MarkdownRenderer>`. Every interactive demo must be wrapped in `<Figure>`.

## 4. Standard Documentation Layout
An About/Guide documentation page should follow a clear, logical structure:
1. **Title & Summary**: `# TopicTitle` followed by a concise description explaining what this part of the core architecture does.
2. **Overview / Key Concepts**: `## Overview` or `## Architecture` breaking down how the feature works.
3. **Usage / Setup**: `## Usage` or `## Setup` with complete, realistic code snippets demonstrating imports and configuration.
4. **Behavioral & Runtime Requirements**: Place essential architecture behavior sections (e.g., `## Gesture Handling`, provider requirements) early, immediately following `Usage` and before API references.
5. **Detailed Specifications / Props**: `## Props` with `###` subsections formatted according to the Props Formatting Standard.
6. **Context Hooks / API**: For features providing React hooks (such as `useMateriaColors`, `useMateriaTokens`), document each hook with complete code snippets.
7. **Related Links**: Link to related core guides or external tools (e.g., Material Theme Builder, Material Design 3 guidelines).
