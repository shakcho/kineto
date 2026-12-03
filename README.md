# Kineto

Kineto is a React component library for Tailwind CSS v4. It pairs themed
components with reusable Motion presets, so buttons, dialogs, and onboarding
screens can share the same press feedback, springs, and transitions.

[Browse components and live previews](https://kineto-theta.vercel.app/docs)

## Install and render a component

1. In a React 18 or 19 app with Tailwind CSS v4, install Kineto and Motion.

   ```sh
   npm install kineto motion@^12
   ```

2. Import the theme in your global Tailwind stylesheet. Register Kineto’s
   compiled files so Tailwind generates the classes they use. Both paths below
   assume the stylesheet is one level below your app root. Adjust them to match
   your project.

   ```css
   @import "tailwindcss";
   @import "../node_modules/kineto/theme.css";
   @source "../node_modules/kineto/dist";
   ```

3. Import a component from its package subpath.

   ```tsx
   import { Button } from "kineto/button";

   export function SaveButton() {
     return <Button variant="brand">Save changes</Button>;
   }
   ```

## Reuse Kineto’s motion

Use shared presets when adding motion to your own components. This button uses
the same press feedback as Kineto’s `Button`. Set `reducedMotion="user"` on a
`MotionConfig` around the part of your app that uses Motion.

```tsx
"use client";

import { MotionConfig, motion } from "motion/react";
import { interaction, spring } from "kineto/motion-presets";

export function PressExample() {
  return (
    <MotionConfig reducedMotion="user">
      <motion.button type="button" whileTap={interaction.tap} transition={spring.snappy}>
        Save changes
      </motion.button>
    </MotionConfig>
  );
}
```

## Make the theme yours

Set shared colors and radii in your global stylesheet after the imports. Use
plain HSL channels for colors and set the matching foreground when you change a
background token. Add the `dark` class to your root element to activate dark mode.

```css
:root {
  --brand: 260 70% 42%;
  --brand-foreground: 0 0% 100%;
  --radius: 0.5rem;
}

.dark {
  --brand: 260 80% 74%;
  --brand-foreground: 260 35% 12%;
}
```

Use `kineto/tokens` when a React style or chart prop accepts a CSS value. The
tokens reference the same CSS variables, so theme overrides apply there too.

```tsx
import { tokens } from "kineto/tokens";

const cardStyle = {
  padding: tokens.spacing.md,
  borderRadius: tokens.radius.lg,
  boxShadow: tokens.shadow.soft,
};
```

[See the available token groups](https://kineto-theta.vercel.app/docs#design-tokens)

## Compose and extend components

1. Start with a Kineto component and use its variants and props for supported
   appearances and behavior.
2. Use `className` for layout in context, such as spacing or width.
3. Compose a wrapper when you reuse the same structure or behavior across screens.
4. Override CSS tokens when a color or radius should change across the app.

This welcome screen uses a brand variant, a local width, and a reusable wrapper
that accepts your own illustration.

```tsx
import type { ReactNode } from "react";
import { Button } from "kineto/button";
import { OnboardingSplash } from "kineto/onboarding-splash";

export function WorkspaceWelcome({ preview }: { preview: ReactNode }) {
  return (
    <OnboardingSplash
      title="Welcome to your workspace"
      description="Create a project to give your team a place to start."
      visual={preview}
      className="mx-auto max-w-xl"
      primaryAction={
        <Button asChild variant="brand">
          <a href="/projects/new">Create a project</a>
        </Button>
      }
    />
  );
}
```

For a walkthrough, use `OnboardingFlow` from the same subpath. Supply a `steps`
array with a title and an optional description and visual for each screen. Use
`onComplete` and optional `onSkip` to handle routing or save onboarding progress
in your app.

## Do’s and don’ts

| Do                                                                       | Avoid                                                                              |
| ------------------------------------------------------------------------ | ---------------------------------------------------------------------------------- |
| Use `<Button variant="brand">` for a primary action.                     | Rebuilding the button’s styles and interaction states with utilities.              |
| Pair `bg-brand` with `text-brand-foreground` on a custom surface.        | Hardcoding brand colors in a component with `bg-[#6b21a8]` or an inline hex value. |
| Use `tokens.color.brand` when a chart or style prop accepts a CSS color. | Copying the current theme color into JavaScript as a hex value.                    |
| Reuse `interaction.tap` and `spring.snappy` for custom press feedback.   | Tuning a separate spring for each button or using animation as the only feedback.  |

### Accessibility and app integration

- Check foreground and background contrast in both themes after changing colors.
- Use links for navigation and buttons for actions. When you use `asChild`, pass
  one element with the semantics you need. Give icon-only controls an accessible
  name.
- Keep a visible focus indicator. Tab through your composed screens and check
  that overlays return focus to their triggers when they close.
- Keep motion tied to feedback, navigation, or revealing content. Check your
  flows with reduced motion enabled and keep every action available.
- In a Next.js App Router app, put wrappers with event handlers, state, or custom
  Motion elements behind a `"use client"` boundary.

## Add a design token to Kineto

1. Define the CSS variable in [the source theme](src/styles/theme.css). For a
   theme-dependent color, set its light and dark values and add a matching
   foreground token if the color is used as a surface.
2. Expose the same variable in [the JavaScript tokens](src/lib/tokens.ts) so
   consumers can use it through `kineto/tokens`. Add a Tailwind theme alias in
   the source stylesheet if the token should have a matching utility.
3. Run `pnpm build:lib` and `node scripts/check-tokens.mjs` to check the package’s
   CSS and JavaScript token mappings. For a new mapping, extend the check to
   cover it and preview the token in both themes.

[MIT License](LICENSE)
