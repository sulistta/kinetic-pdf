# Design System Strategy: Nocturnal Precision

## 1. Overview & Creative North Star
The Creative North Star for this design system is **"The Architectural Void."** 

Unlike standard dark modes that simply invert a light UI, this system treats the interface as a physical space sculpted from shadow and light. We are moving away from the "boxy" nature of traditional web apps toward an editorial, high-end experience that feels curated rather than constructed. By utilizing deep slate tones and vibrant blue accents, we create a sense of focused energy—like a high-end studio at night. 

To break the "template" look, we lean into **intentional asymmetry** and **tonal depth**. Large-scale typography is used as a structural element, often breaking the traditional grid to create a sense of luxury and breathing room.

## 2. Colors & Surface Philosophy
The palette is rooted in a sophisticated range of deep blues and charcoals, designed to reduce eye strain while maintaining maximum "pop" for primary actions.

### The "No-Line" Rule
**Explicit Instruction:** Designers are prohibited from using 1px solid borders for sectioning or layout containment. Traditional "hairline" borders are a sign of lazy UI. Instead, boundaries must be defined solely through background color shifts. For example, a `surface-container-low` section should sit directly against a `surface` background to define its edge.

### Surface Hierarchy & Nesting
Treat the UI as a series of nested, physical layers. Use the following hierarchy to create "natural" depth:
*   **Base:** `surface` (#060e20) — The infinite canvas.
*   **Low Elevation:** `surface-container-low` (#091328) — For secondary content areas or sidebars.
*   **Default Container:** `surface-container` (#0f1930) — The standard "card" or section background.
*   **High Elevation:** `surface-container-high` (#141f38) — Used for active states or floating elements.

### The "Glass & Gradient" Rule
To elevate the experience beyond "flat" dark mode:
*   **Glassmorphism:** Use semi-transparent versions of `surface-variant` with a `backdrop-blur` (20px+) for navigation bars and floating menus.
*   **Signature Textures:** For Hero sections or Primary CTAs, use a subtle linear gradient transitioning from `primary` (#85adff) to `primary-container` (#6e9fff) at a 135-degree angle. This adds "visual soul" and a premium finish.

## 3. Typography
We use **Inter** exclusively. It is a typeface built for screens, but through scale and weight, we will make it feel editorial.

*   **Display Scale (Display-lg to Display-sm):** These are your "hero" moments. Use `display-lg` (3.5rem) with a negative letter-spacing of `-0.02em` to create a tight, authoritative headline. 
*   **Headline & Title:** Used for content hierarchy. Pair a `headline-lg` with a `body-lg` to create a clear "Title-to-Narrative" relationship.
*   **Body (Body-lg to Body-sm):** Maintain high readability by using `on-surface` (#dee5ff) for primary text and `on-surface-variant` (#a3aac4) for secondary/de-emphasized text.
*   **Label (Label-md to Label-sm):** Use these for micro-copy, tags, and metadata. Always in uppercase with `0.05em` letter-spacing to ensure they don't get lost in the dark background.

## 4. Elevation & Depth
In this system, depth is a function of light, not lines.

*   **The Layering Principle:** Avoid shadows for static elements. Instead, stack your tokens. Place a `surface-container-lowest` (#000000) element inside a `surface-container` (#0f1930) to create a "recessed" or "cut-out" look.
*   **Ambient Shadows:** For floating modals or dropdowns, use an extra-diffused shadow. 
    *   *Value:* `0px 20px 40px rgba(0, 0, 0, 0.4)`
    *   The shadow should feel like a soft glow of "absence" rather than a harsh black drop-shadow.
*   **The "Ghost Border" Fallback:** If accessibility requirements demand a border, use the `outline-variant` (#40485d) at **15% opacity**. This creates a hint of a boundary without cluttering the visual field.

## 5. Components

### Buttons
*   **Primary:** Background: `primary` (#85adff) | Text: `on-primary` (#002c66). Use `rounded-md` (0.75rem). On hover, transition to `primary-dim`.
*   **Secondary:** Background: `secondary-container` (#213da1) | Text: `on-secondary-container`. 
*   **Tertiary/Ghost:** No background. Text: `primary`. Hover state uses a subtle `surface-bright` (#1f2b49) background.

### Input Fields
*   **Architecture:** Use `surface-container-highest` for the input background. No border. 
*   **State:** On focus, the background remains the same, but a 2px "Ghost Border" of `primary` appears at 40% opacity. 
*   **Label:** Always use `label-md` positioned above the field, never inside as a placeholder.

### Cards & Lists
*   **The "No-Divider" Rule:** Never use a horizontal line to separate list items. Use 16px (`spacing-4`) of vertical whitespace or a subtle background shift on hover (`surface-container-low`).
*   **Rounding:** All cards must use `rounded-lg` (1rem) to maintain the "Soft Minimalism" aesthetic.

### Additional Component: The "Content Spotlight"
A unique component for this system: A large, `surface-container` block with a subtle `primary` glow (5% opacity) in the top-left corner. Use this to highlight featured testimonials or key data points.

## 6. Do's and Don'ts

### Do:
*   **Use Asymmetric Padding:** Try using `spacing-10` on the left and `spacing-12` on the right for hero containers to create a custom, high-end feel.
*   **Embrace the Dark:** Let the `background` (#060e20) breathe. Massive white space (or "dark space") is the ultimate luxury.
*   **Use Subtle Transitions:** All hover states should have a `200ms ease-out` transition.

### Don't:
*   **Don't use Pure White:** Avoid `#ffffff` for body text. Use `on-surface` (#dee5ff) to prevent "halidom" (the bleeding effect of light text on dark backgrounds).
*   **Don't use 100% Opacity Outlines:** It breaks the "Architectural Void" illusion.
*   **Don't Over-round:** Stick to the scale. Do not use `full` (pill-shaped) buttons unless they are small action chips; stick to `md` (0.75rem) for a professional look.