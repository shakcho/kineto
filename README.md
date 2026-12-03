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

Use variants for common appearances, `className` for local layout, and a wrapper
for patterns you repeat across the app. For example, compose a welcome screen
with your own illustration and link.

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
array with a title and an optional description and visual for each screen. Use `onComplete` and optional `onSkip` to handle routing or
save onboarding progress in your app.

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

## Best practices

- Use component subpath imports such as `kineto/button`. Keep the theme import
  and Tailwind source registration in your global stylesheet.
- Set shared theme values once. Use semantic tokens such as `brandForeground`
  for text on a branded surface, and check contrast in both themes.
- Use links for navigation and buttons for actions. When you use `asChild`, pass
  one element with the semantics you need. Give icon-only controls an accessible
  name.
- Keep a visible focus indicator. Tab through your composed screens and check
  that overlays return focus to their triggers when they close.
- Keep motion tied to feedback, navigation, or revealing content. Check your
  flows with reduced motion enabled and keep every action available.
- In a Next.js App Router app, put wrappers with event handlers, state, or custom
  Motion elements behind a `"use client"` boundary.

[MIT License](LICENSE)
