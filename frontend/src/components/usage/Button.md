# Button Component

A reusable, accessible button component built for React + TypeScript. It supports multiple color variants, sizes, shapes, left/right icons, icon-only mode, and built-in loading spinners.

---

## Files Required

1. **`tokens.css`** — Color tokens for backgrounds, hover states, text colors, and focus rings.
2. **`Button.css`** — Layout, hover/active animations, sizes, shapes, and spinner styles.
3. **`Button.tsx`** — React component with TypeScript props and accessibility attributes.

---

## Props Reference

| Prop | Options / Type | Default | Description |
| :--- | :--- | :--- | :--- |
| **`variant`** | `'primary'` \| `'secondary'` \| `'blue'` \| `'green'` \| `'red'` \| `'yellow'` \| `'outline'` \| `'ghost'` | `'primary'` | Controls background, border, text color, and focus ring tokens. |
| **`size`** | `'sm'` \| `'md'` \| `'lg'` | `'md'` | Sets fixed height (`32px`, `40px`, `48px`), padding, and font size. |
| **`shape`** | `'rounded'` \| `'pill'` \| `'square'` | `'rounded'` | Controls border radius (`6px`, `9999px`, or `0px`). |
| **`leftIcon`** | `React.ReactNode` | `undefined` | Renders an icon before the button label. |
| **`rightIcon`** | `React.ReactNode` | `undefined` | Renders an icon after the button label. |
| **`isLoading`** | `boolean` | `false` | Disables clicks, sets `aria-busy="true"`, and shows a loading spinner. |
| **`loadingText`** | `string` | `undefined` | Optional text displayed alongside the spinner when `isLoading` is `true`. |
| **`fullWidth`** | `boolean` | `false` | Stretches the button to `100%` of its parent container's width. |
| **`disabled`** | `boolean` | `false` | Reduces opacity (`0.55`) and blocks click events. |
| **`type`** | `'button'` \| `'submit'` \| `'reset'` | `'button'` | Sets HTML button behavior; defaults to `'button'` to prevent accidental form submits. |
| **`className`** | `string` | `''` | Appends custom CSS classes alongside the built-in `.btn--*` classes. |
| **`...props`** | `React.ButtonHTMLAttributes<HTMLButtonElement>` | — | Forwards any standard HTML attribute (`onClick`, `aria-label`, `id`, `data-*`). |

---

## Color Variant Guide

| Variant | Best Used For | Example Label |
| :--- | :--- | :--- |
| **`primary`** | Main page or form call-to-action | `"Save Changes"`, `"Submit"` |
| **`secondary`** | Neutral actions alongside a primary button | `"Cancel"`, `"Back"` |
| **`blue`** | Informational actions, links, or secondary highlights | `"View Details"`, `"Sync"` |
| **`green`** | Positive confirmations, approvals, or completions | `"Approve"`, `"Complete"` |
| **`red`** | Destructive or irreversible actions | `"Delete"`, `"Remove"` |
| **`yellow`** | Warnings, pauses, or actions requiring caution | `"Archive"`, `"Pause"` |
| **`outline`** | Medium-emphasis actions with a visible border | `"Filter"`, `"Export"` |
| **`ghost`** | Low-emphasis toolbar icons or inline actions | `"Skip"`, `"Dismiss"` |

---

## Usage Examples

### 1. Color Variants
```tsx
import { Button } from './components/Button';

export function ButtonColors() {
  return (
    <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="blue">Blue</Button>
      <Button variant="green">Green</Button>
      <Button variant="red">Red</Button>
      <Button variant="yellow">Yellow</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
    </div>
  );
}
```

### 2. Sizes & Shapes
```tsx
import { Button } from './components/Button';

export function ButtonSizesAndShapes() {
  return (
    <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>

      <Button shape="rounded">Rounded</Button>
      <Button shape="pill">Pill</Button>
      <Button shape="square">Square</Button>
    </div>
  );
}
```

### 3. Icons & Icon-Only Mode
```tsx
import { Button } from './components/Button';

export function IconButtons() {
  return (
    <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
      <Button leftIcon={<span>+</span>}>Add Item</Button>
      <Button variant="secondary" rightIcon={<span>→</span>}>Next Step</Button>

      {/* Always include aria-label when omitting button text */}
      <Button
        variant="outline"
        shape="pill"
        leftIcon={<span>🔍</span>}
        aria-label="Search"
      />
    </div>
  );
}
```

### 4. Loading & Form Submit
```tsx
import React, { useState } from 'react';
import { Button } from './components/Button';

export function SaveForm() {
  const [saving, setSaving] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setTimeout(() => setSaving(false), 1500);
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: '300px' }}>
      <Button type="submit" fullWidth isLoading={saving} loadingText="Saving...">
        Save Changes
      </Button>
    </form>
  );
}
```
