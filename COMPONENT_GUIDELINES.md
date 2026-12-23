# Slide-CN component guidelines

How Slide-CN components are written, and why. The rules are taken from the current shadcn/ui source (`card`, `item`, `alert`, `chart`, `empty`, `field`) and extended for the one thing shadcn does not deal with: content that lives on a slide.

The goal is that any two components compose without either knowing about the other. Most of the rules below exist to protect that.

## 1. Should it be a component at all?

Build it only if all four are true:

1. **It recurs.** The pattern shows up across many decks (a big number, a quote, a terminal), not in one talk.
2. **It is easy to get wrong by hand.** Alignment, responsive behaviour, accessibility or animation takes real care.
3. **shadcn does not already ship it.** If it does (`card`, `chart`, `accordion`, `badge`, `table`), depend on it through `registryDependencies` and document how to use it on a slide. Do not fork it.
4. **The API is smaller than the JSX it replaces.** If using the component takes as many lines as writing the markup, it is a docs recipe, not a component.

When a third-party library does the real work (Recharts, React Flow, Excalidraw), the component is a thin adapter: it sizes the library to the slide, maps theme tokens onto it and loads it lazily. It does not re-export or wrap the library's whole API.

## 2. Anatomy

```tsx
import * as React from "react"

import { cn } from "@/lib/utils"

function Quote({ className, ...props }: React.ComponentProps<"figure">) {
  return (
    <figure
      data-slot="quote"
      className={cn("flex flex-col gap-6", className)}
      {...props}
    />
  )
}

function QuoteContent({ className, ...props }: React.ComponentProps<"blockquote">) {
  return (
    <blockquote
      data-slot="quote-content"
      className={cn("text-balance font-medium", className)}
      {...props}
    />
  )
}

export { Quote, QuoteContent }
```

- **Flat named exports**, one function per part, exported in a single `export { ... }` at the bottom. No default exports.
- **Parts, not props.** Prefer `<Stat><StatValue/><StatLabel/></Stat>` to `<Stat value label />`. A prop is fine for data that is not markup (`ratio`, `orientation`, `language`).
- **Every part** takes `React.ComponentProps<"element">`, spreads `...props` last, merges `className` through `cn()`, and sets `data-slot="kebab-name"`.
- **No `forwardRef`.** React 19 passes `ref` as a prop and `...props` forwards it.
- **Variants use `cva`**, and the chosen variant is mirrored as `data-variant` / `data-size` / `data-orientation` so parents and children can style against it.
- **Semantic elements.** `figure`/`blockquote`/`figcaption` for quotes, `dl`/`dt`/`dd` for stats, `ol` for an agenda, `ul` for a logo list.
- **`"use client"` only when the file needs it** (state, effects, `motion`, a browser-only library). Static parts stay server-safe. If one part needs the client and the rest do not, the file is still one file; that is fine.

### Dot-notation

Older Slide-CN components expose parts as `TitleSlide.Heading`. That works only while the file is a server module, and it is not how shadcn composes. From now on the flat export is the real API (`TitleSlideHeading`). Existing dot-notation names stay as aliases so installed decks keep working; new components do not add them.

## 3. Parents and children

Children must not need props injected by their parent.

- **Never** use `React.cloneElement` or `React.Children.map` to pass state down.
- Use CSS first: `first:` / `last:`, `group/name` + `group-data-[orientation=vertical]/name:`, `has-data-[slot=...]:`, `*:data-[slot=...]:`.
- Use React context when CSS cannot express it (a shared value, a registration order). Name the hook `useThing` and throw a clear error outside the provider.

## 4. Layout: a component never positions itself

This is the rule that makes composition work.

- **The root does not use** `absolute`, `fixed`, `h-screen`, `w-screen`, outer margins, or a fixed pixel width or height. Where a component sits, and how much room it gets, is the parent's decision.
- **The root fills what it is given.** Use `w-full`, and `min-w-0` / `min-h-0` so it can shrink inside flex and grid parents. Use `h-full` only for layout components whose job is to fill the slide.
- **Space children with `gap`**, never with margins on the children.
- **`absolute` is allowed only inside the component**, against the component's own `relative` root, for decoration (a connector line, a traffic-light dot, a glow).
- **Backgrounds are the one exception.** They are passed to `<Slide background={...}>`, which already provides the positioned layer, so a background root is `size-full`.
- **No `z-index` wars.** If something must stack, use `isolate` on the root and small local `z-` values inside it.

## 5. Sizing to the slide, not the browser window

A deck is not always full-screen. It is embedded in docs pages, landing pages and split panes, so viewport breakpoints (`md:`) give the wrong answer.

- `Slide` is a container: `@container/slide`. Components respond to it with container variants: `@md/slide:grid-cols-3`, `@3xl/slide:text-6xl`.
- Use viewport breakpoints only in `Deck` and `Slide` themselves, for things that really depend on the device (touch scrolling).
- Type inside a component scales in steps with the container (`text-2xl @2xl/slide:text-4xl @5xl/slide:text-6xl`). Keep body copy readable from the back of a room: the default size on a full slide should not go below `text-lg`.
- Outside a `Slide` (a docs preview, a card) there is no container, so the unprefixed classes apply. They must look right on their own.
- **Size type from the slide, not from the component's own width.** Reading distance depends on how big the slide is, not on how wide one cell is. A component must not make its own root a size container to scale its type: `container-type: inline-size` gives an element zero intrinsic width, so it collapses inside `w-fit`, flex rows, `auto` grid columns and centred columns. (A component may be a container for *layout* decisions such as column count, but only on an inner element that already has a definite width, never on the root.)
- **Legibility floor on a full slide** (the `@5xl/slide` step and up, about 1024px): nothing that carries meaning under 18px, secondary text (labels, captions, author lines, deltas) at least 20px, body text at least 28px. A `size="sm"` variant means about 18px, not 14px. Check computed sizes at 1440x900, do not eyeball it.
- **Responsive type goes through a CSS variable**, so a plain `className` override still wins. `tailwind-merge` only removes a class when the variants match, so `className="text-7xl"` does not beat a built-in `@5xl/slide:text-6xl`; the user's size is silently ignored on a full slide. Write the size once and step the variable instead:
  `text-[length:var(--title-size)] [--title-size:2.25rem] @3xl/slide:[--title-size:3rem] @5xl/slide:[--title-size:3.75rem]`.
  Now `className="text-7xl"` replaces the single font-size class at every width. Do the same for any other property a user is likely to override that you also vary by container (gap, padding).
- An element cannot query itself: `@md/slide:` on the element that declares `@container/slide` never applies. Put the variant on a descendant.

## 6. Colour and theme

- **Tokens only**: `bg-card`, `text-foreground`, `text-muted-foreground`, `border`, `bg-primary`, `text-primary-foreground`, `bg-muted`, `ring`, `--chart-1` to `--chart-5`, and Slide-CN's `--background-2` / `--background-3`.
- No raw palette colours (`blue-500`) and no `dark:` overrides, except for a meaning the tokens cannot express (success and warning states, terminal traffic lights). When you do need one, keep it in a `cva` variant.
- Third-party libraries get their colours from the same CSS variables, so a theme change restyles them too.
- Use `rounded-lg` / `rounded-xl` and `border` from the theme. Do not hard-code radii or shadows beyond `shadow-sm` / `shadow-xl`.

## 7. Motion

- Use `motion/react`. Animate `opacity` and `transform` only.
- Respect `prefers-reduced-motion` (`useReducedMotion()`), and make sure the final state is correct without the animation.
- Animation that should play when the slide appears starts on mount. `Deck` mounts one slide at a time, so mount is "the slide is on screen".
- Anything draggable inside a slide sets `data-no-swipe` so the deck's touch swipe leaves it alone.

## 8. Heavy libraries

- Load browser-only or large libraries with `React.lazy` / dynamic `import()` inside the component, with a sized placeholder so the slide does not jump.
- Declare the npm package in the registry item's `dependencies`, and shadcn primitives in `registryDependencies`.
- Do not add a component to `slide-cn-default` if it pulls in a large dependency. It installs on its own.

## 9. Accessibility

- Decorative icons and chrome are `aria-hidden`.
- Anything interactive is a real `button` or `a`, is reachable by keyboard and has a visible focus ring (`focus-visible:ring-[3px] focus-visible:ring-ring/50`).
- Images need `alt`. Diagrams and charts need an accessible name (`aria-label` or a caption).

## 10. Files, registry and docs

- One file per component: `components/ui/slide-cn/<name>.tsx`. Backgrounds go in `backgrounds/`.
- Registry item `name` matches the file name. Fill in `title`, `description`, `dependencies`, `registryDependencies` and `files`. Every import in the file must be covered by one of those lists, so that installing the item on its own compiles.
- Docs page: `content/docs/components/<name>.mdx`, in this order:
  1. frontmatter `title`, `description`
  2. `## Overview`: what it is for and when not to use it
  3. `## Installation` with `<InstallCommand packageName="<name>" />`
  4. `## Demo` using `<ComponentDemo>`, shown inside a real `<Deck keyboard="focus" className="h-96">` where slide context matters
  5. `## Usage`: the smallest working example, then one or two realistic variations
  6. `## Composition`: how it combines with layouts and other components
  7. `## Reference`: a `<TypeTable>` per part
- Every code sample in the docs must typecheck. Paste it into a scratch file and run `tsc` before committing.
