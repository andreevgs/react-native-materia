---
trigger: always_on
description: TypeScript strictness and JSDoc standards for library source files in src/.
---

# Code Standards (`src/`)

These rules apply across the entire library codebase under `src/` (`src/core/`, `src/components/`, `src/icons/`, `src/types/`).

---

## 1. JSDoc Standards

**Strict Scope Rule**: JSDoc comments MUST ONLY be written in `types.ts`, `const.ts`, and `tokens.ts`.
- **Allowed in**: `types.ts`, `const.ts`, and `tokens.ts` (across both `src/core/` and `src/components/`).
- **Forbidden in**: `.tsx` components, hooks, `utils.ts`, `generate.ts`, and `index.ts`. Keep implementation files clean and self-documenting through precise TypeScript types and descriptive naming.

### Formatting Rules:
1. **Single-line format**:
   Use `/** Concise description. */`. Avoid bulky multi-line blocks (`/**\n * ...\n */`) for simple props, type properties, and constants. Multi-line blocks are reserved for file headers and `@see` specification links.
2. **100% Coverage in Scope**:
   Every exported interface, type alias, prop, constant, and token field in `types.ts`, `const.ts`, and `tokens.ts` MUST have a JSDoc comment explaining its role.
3. **Units of Measurement**:
   - Physical dimensions (paddings, margins, sizes, radii, offsets): ALWAYS use **`dp`** (e.g. `8dp`, `16dp`), NEVER `px`.
   - Durations and intervals: ALWAYS use **`ms`** (e.g. `150ms`, `250ms`).
4. **Props & Interfaces (`types.ts`)**:
   - Explicitly state default values for optional props (e.g. `Defaults to "none".`, `Defaults to 16dp.`).
5. **Constants & Tokens (`const.ts`, `tokens.ts`)**:
   - Group related constants into logical sections using `// --- Section Name ---` headers.
   - Always leave an **empty blank line** between the section header and the first constant's JSDoc comment.
   - Include canonical, live `@see` links to Material Design 3 specifications where applicable.

---

## 2. TypeScript Strictness (Zero-Pain Type Safety)

**Rule**: If `unknown`, `any`, or `@ts-ignore` can be avoided without pain, they MUST be avoided.

1. **No double casts via `as unknown as ...`**:
   Use intersection types (`Event & CustomEvent`) when extending standard native events with platform-specific fields:
   ```typescript
   interface WebPointerEvent {
     nativeEvent?: { pointerType?: string };
   }
   const nativeEvent = (e as MouseEvent & WebPointerEvent).nativeEvent;
   ```
2. **Targeted interfaces instead of `any` / `@ts-ignore`**:
   Declare lightweight interfaces for optional platform or DOM methods:
   ```typescript
   interface MatchableElement {
     matches?: (selector: string) => boolean;
   }
   const target = (e.currentTarget || e.target) as
     | (EventTarget & MatchableElement)
     | null
     | undefined;

   if (typeof target?.matches === "function") {
     return target.matches(":focus-visible");
   }
   ```
3. **Record / typed key indexing instead of `any` or `@ts-ignore`**:
   When dynamically populating objects over a list of typed keys, type the accumulator (`Partial<T>` or `Record<string, V>`) instead of using `any`.
4. **Clean type narrowing**:
   Use TypeScript type guards (`typeof`, `in`, `instanceof`, `Array.isArray`) and optional chaining to narrow types cleanly.
5. **No dummy / unused parameters (`_param`)**:
   Never declare or pass dummy arguments prefixed with `_` to suppress unused warnings (e.g. `_tokens: Tokens`, `_props`). Omit unused parameters from the signature completely.
   *Exception*: Object rest destructuring when deliberately omitting properties before spreading `rest` (e.g., `const { style: _style, ...restProps } = props;`).
