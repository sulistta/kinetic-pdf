# Design System Strategy: The Kinetic Canvas

## 1. Overview & Creative North Star
### The Creative North Star: "The Kinetic Canvas"
Traditional PDF editors feel like static filing cabinets. This design system reimagines the document as a "Kinetic Canvas"—a fluid, high-end editorial environment where the interface recedes to let the content breathe. By moving away from the "gray-on-gray" industrial aesthetic of legacy software, we embrace **Soft Minimalism**. 

We break the "template" look through **Intentional Asymmetry**. Instead of a centered, rigid grid, we use expansive white space and off-center focal points to guide the eye. Depth is created not through lines, but through a sophisticated layering of surfaces that mimic stacked sheets of premium vellum.

---

## 2. Colors & Surface Philosophy
The palette is grounded in clinical whites and professional blues, but its soul lies in the "Surface-Container" logic.

### The "No-Line" Rule
**Strict Mandate:** Designers are prohibited from using 1px solid borders for sectioning. 
Structure must be defined through background shifts. For example:
- **Main Workspace:** `surface` (#f8f9fa)
- **Sidebars:** `surface_container_low` (#f1f4f6)
- **Active Inspection Panels:** `surface_container_high` (#e2e9ec)
Separation is felt, not seen.

### Surface Hierarchy & Nesting
Treat the UI as a physical stack. 
- Use `surface_container_lowest` (#ffffff) for the document itself to make it "pop" against the `surface` background. 
- Floating toolbars should utilize a **Glassmorphism** effect: `surface_container_highest` at 80% opacity with a `20px` backdrop blur. This ensures the document remains visible beneath the tools, creating a sense of spatial awareness.

### Signature Textures
Main CTAs (e.g., "Export" or "Sign") must not be flat. Apply a subtle linear gradient from `primary` (#0053db) to `primary_dim` (#0048c1) at a 135-degree angle. This adds a "lithographic" quality that feels expensive and tactile.

---

## 3. Typography
We utilize **Inter** to bridge the gap between technical precision and editorial elegance.

*   **Display (lg/md/sm):** Used for empty states or dashboard greetings. Set with tight tracking (-0.02em) to feel authoritative.
*   **Headline (lg/md):** For major section headers. Use `on_surface` (#2b3437) to ensure high contrast against the subtle background shifts.
*   **Body (lg/md):** The workhorse. `body-md` (0.875rem) is the default for most UI text, providing a balance of density and readability.
*   **Labels (md/sm):** Reserved for metadata and button text. Use `on_surface_variant` (#586064) to create a clear secondary hierarchy.

**Editorial Tip:** Use `display-sm` for "Page 1 of 20" indicators to turn a mundane utility into a design statement.

---

## 4. Elevation & Depth
In this system, light is our primary architect. 

### The Layering Principle
Avoid shadows for standard layout elements. To lift a card, place a `surface_container_lowest` container on a `surface_container` background. The slight shift in brightness creates a "Natural Lift."

### Ambient Shadows
For floating menus or modals, use **Ambient Shadows**:
- **Color:** A tinted version of `on_surface` (e.g., `#2b3437` at 6% opacity).
- **Blur:** Large and diffused (e.g., `Y: 8px, Blur: 24px`). 
This mimics the way a document casts a shadow on a desk under soft studio lighting.

### The "Ghost Border" Fallback
If a boundary is required for accessibility (e.g., text inputs), use the **Ghost Border**:
- Token: `outline_variant` (#abb3b7) at **15% opacity**. 
- Rule: Never use 100% opaque borders for decorative containment.

---

## 5. Components

### Buttons
- **Primary:** Gradient fill (`primary` to `primary_dim`), `on_primary` text, `DEFAULT` (0.5rem) roundedness.
- **Secondary:** `surface_container_high` background with `on_surface` text. No border.
- **Tertiary:** Pure text using `primary` color. Use for low-emphasis actions like "Cancel."

### Input Fields
- **Styling:** `surface_container_lowest` background. 
- **Focus State:** Transition the "Ghost Border" from 15% to 100% opacity of the `primary` token. Avoid thick focus rings; use a subtle `primary_container` glow.

### Cards & Toolbars
- **The Divider Ban:** Do not use `<hr>` tags or lines. Use a `2.5` (0.5rem) spacing gap or a color shift to `surface_container_low` to denote a new section.

### Signature Component: The "Precision Floating Bar"
A floating pill-shaped container (Rounded: `full`) for PDF annotation tools. 
- **Background:** `surface_container_highest` at 85% opacity with backdrop blur.
- **Shadow:** Ambient Shadow (8% opacity).
- **Interaction:** Tool icons should scale 105% on hover with a `surface_bright` highlight.

---

## 6. Do’s and Don’ts

### Do
- **Do** use the `24` (5.5rem) spacing token for top-level margins to create an "Art Gallery" feel.
- **Do** overlap elements. Let a floating comment card slightly overlap the edge of the PDF page to create depth.
- **Do** use `title-sm` for sidebar labels to ensure they are legible but don't compete with the document content.

### Don’t
- **Don't** use pure black (#000000). Always use `on_surface` (#2b3437) for a softer, more professional look.
- **Don't** use standard 8px padding for everything. Vary your spacing using the scale (e.g., `4` for internal elements, `8` for external clusters) to create rhythmic hierarchy.
- **Don't** use high-contrast borders. If the "Ghost Border" isn't enough, rethink your background color tiers.