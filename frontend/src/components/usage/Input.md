# Input Component

A reusable, accessible form input component built for React + TypeScript. It automatically links labels using `useId()`, supports validation status colors, helper/error messages, left/right icons, and includes a built-in Show/Hide toggle for password fields.

---

## Files Required

1. **`tokens.css`** — Color tokens for backgrounds, borders, focus rings, and validation states.
2. **`Input.css`** — Height-matched input containers (`32px`, `40px`, `48px`), shapes, and status styles.
3. **`Input.tsx`** — React component with TypeScript props, accessibility linking, and password toggle state.

---

## Props Reference

| Prop | Options / Type | Default | Description |
| :--- | :--- | :--- | :--- |
| **`label`** | `string` | `undefined` | Renders a `<label>` automatically linked to the input via `htmlFor`. |
| **`status`** | `'default'` \| `'green'` \| `'red'` \| `'yellow'` | `'default'` | Controls border color, focus ring, and message text color. |
| **`errorMessage`** | `string` | `undefined` | Automatically sets `status="red"`, `aria-invalid="true"`, and displays the error below. |
| **`helperText`** | `string` | `undefined` | Displays subtle guidance text below the input (overridden if `errorMessage` is set). |
| **`size`** | `'sm'` \| `'md'` \| `'lg'` | `'md'` | Matches `Button` heights (`32px`, `40px`, `48px`) for clean inline form alignment. |
| **`shape`** | `'rounded'` \| `'pill'` \| `'square'` | `'rounded'` | Matches `Button` border radius (`6px`, `9999px`, or `0px`). |
| **`leftIcon`** | `React.ReactNode` | `undefined` | Renders an icon inside the left side of the input box. |
| **`rightIcon`** | `React.ReactNode` | `undefined` | Renders an icon inside the right side (hidden when `type="password"` uses the toggle button). |
| **`fullWidth`** | `boolean` | `false` | Stretches the input wrapper to `100%` of its parent container's width. |
| **`required`** | `boolean` | `false` | Marks the field required and appends a red `*` to the label. |
| **`disabled`** | `boolean` | `false` | Applies a muted background (`--input-bg-disabled`) and blocks user input. |
| **`type`** | `React.HTMLInputTypeAttribute` | `'text'` | Supports `'text'`, `'email'`, `'number'`, etc., and adds a Show/Hide toggle for `'password'`. |
| **`className`** | `string` | `''` | Appends custom CSS classes to the outer `.input-wrapper`. |
| **`...props`** | `Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'>` | — | Forwards standard HTML input attributes (`value`, `onChange`, `placeholder`, `name`). |

---

## Status Color Guide

| Status | Best Used For |
| :--- | :--- |
| **`default`** | Standard neutral input fields |
| **`green`** | Validated fields (e.g., `"Username available"`, `"Valid promo code"`) |
| **`red`** | Validation errors (automatically triggered when `errorMessage` is provided) |
| **`yellow`** | Caution warnings (e.g., `"Weak password"`, `"Caps Lock is on"`) |

---

## Usage Examples

### 1. Basic & Password Inputs
```tsx
import { Input } from './components/Input';

export function AuthInputs() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '360px' }}>
      <Input
        label="Email Address"
        type="email"
        placeholder="you@example.com"
        leftIcon={<span>✉️</span>}
        required
        fullWidth
      />

      {/* Automatically includes a Show/Hide toggle button */}
      <Input
        label="Password"
        type="password"
        placeholder="Enter your password"
        helperText="Must be at least 8 characters"
        fullWidth
      />
    </div>
  );
}
```

### 2. Validation & Status States
```tsx
import { Input } from './components/Input';

export function ValidationExamples() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '360px' }}>
      <Input
        label="Username"
        defaultValue="alex_dev"
        status="green"
        helperText="Username is available!"
        fullWidth
      />

      <Input
        label="Backup Email"
        defaultValue="alex@domain.com"
        status="yellow"
        helperText="Unverified email address"
        fullWidth
      />

      <Input
        label="Promo Code"
        defaultValue="EXPIRED10"
        errorMessage="This promo code is no longer valid."
        fullWidth
      />
    </div>
  );
}
```

### 3. Inline Search Bar (Aligned with `Button`)
```tsx
import { Input } from './components/Input';
import { Button } from './components/Button';

export function SearchBar() {
  return (
    <div style={{ display: 'flex', gap: '8px', maxWidth: '420px' }}>
      <Input
        placeholder="Search students..."
        size="md"
        shape="pill"
        leftIcon={<span>🔍</span>}
        fullWidth
      />
      <Button variant="primary" size="md" shape="pill">
        Search
      </Button>
    </div>
  );
}
```
