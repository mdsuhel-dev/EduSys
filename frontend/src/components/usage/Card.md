# 3D Card Component

A tactile, 3D-styled container component built for React + TypeScript. It automatically wraps snugly around its inner content (`fit-content`) and can render as a `div`, `nav`, `aside`, `section`, or `header` for login boxes, alerts, navbars, and sidebars.

---

## Files Required

1. **`tokens.css`** — Color tokens for backgrounds, borders, and 3D bottom ledges.
2. **`Card.css`** — 3D depth shadows, hover/press animations, layout presets, and shapes.
3. **`Card.tsx`** — React component with TypeScript props and semantic HTML tag support.

---

## Props Reference

| Prop | Options / Type | Default | Description |
| :--- | :--- | :--- | :--- |
| **`as`** | `'div'` \| `'section'` \| `'article'` \| `'nav'` \| `'aside'` \| `'header'` \| `'footer'` | `'div'` | Sets the semantic HTML container element rendered in the DOM. |
| **`color`** | `'white'` \| `'primary'` \| `'blue'` \| `'green'` \| `'red'` \| `'yellow'` \| `'dark'` | `'white'` | Controls the surface background, border, text color, and 3D bottom ledge color. |
| **`padding`** | `'none'` \| `'sm'` \| `'md'` \| `'lg'` | `'md'` | Sets inner spacing (`0px`, `12px 16px`, `20px 24px`, `28px 32px`) of the card body. |
| **`shape`** | `'rounded'` \| `'pill'` \| `'square'` | `'rounded'` | Controls corner radius (`12px`, `9999px`, or `0px`). |
| **`direction`** | `'column'` \| `'row'` | `'column'` | Stacks children vertically (`column`) or spreads items horizontally (`row` for navbars). |
| **`header`** | `React.ReactNode` | `undefined` | Optional top header bar separated by a subtle divider line. |
| **`footer`** | `React.ReactNode` | `undefined` | Optional bottom footer bar separated by a subtle divider line. |
| **`hoverable`** | `boolean` | `false` | Adds a pointer cursor with 3D lift on hover and press-down feedback on click. |
| **`fullWidth`** | `boolean` | `false` | Overrides `fit-content` and stretches the card to `100%` of its parent width. |
| **`fullHeight`** | `boolean` | `false` | Stretches the card height to `100vh` (ideal for full-height sidebars). |
| **`className`** | `string` | `''` | Appends custom CSS classes alongside the built-in `.card--*` classes. |
| **`...props`** | `React.HTMLAttributes<HTMLElement>` | — | Forwards any standard HTML attributes (`onClick`, `style`, `id`, `aria-*`). |

---

## Color Variant Guide

| Color | Best Used For |
| :--- | :--- |
| **`white`** | Default login/signup forms, modals, and general content blocks |
| **`primary`** | Highlighted brand panels, navbars, or featured sections |
| **`blue`** | Informational callouts, tips, and neutral metric cards |
| **`green`** | Success messages, completed tasks, and positive stats |
| **`red`** | Error alerts, overdue warnings, and danger zones |
| **`yellow`** | Caution notices, pending states, and announcements |
| **`dark`** | High-contrast sidebars, pro feature cards, or dark banners |

---

## Usage Examples

### 1. Login / Signup Box (Auto-Sized to Form)
```tsx
import { Card } from './components/Card';
import { Input } from './components/Input';
import { Button } from './components/Button';

export function LoginCard() {
  return (
    <Card
      color="white"
      padding="lg"
      header={<span>Sign In to EduSys</span>}
      footer={<span style={{ fontSize: '0.85rem' }}>New here? Create an account</span>}
    >
      <div style={{ width: '300px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <Input label="Email" type="email" placeholder="you@example.com" fullWidth />
        <Input label="Password" type="password" placeholder="••••••••" fullWidth />
        <Button variant="primary" fullWidth>Login</Button>
      </div>
    </Card>
  );
}
```

### 2. Interactive Colored Status Cards
```tsx
import { Card } from './components/Card';

export function StatusCards() {
  return (
    <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
      <Card color="green" hoverable onClick={() => console.log('Success clicked')}>
        <strong>Success!</strong>
        <span>Your profile has been updated.</span>
      </Card>

      <Card color="red" hoverable>
        <strong>Action Required</strong>
        <span>3 assignments are overdue.</span>
      </Card>

      <Card color="yellow" hoverable>
        <strong>Notice</strong>
        <span>Scheduled maintenance tonight at 11 PM.</span>
      </Card>

      <Card color="dark" hoverable>
        <strong>Pro Plan</strong>
        <span>Active until Dec 2026</span>
      </Card>
    </div>
  );
}
```

### 3. Top Navbar (`as="nav"`)
```tsx
import { Card } from './components/Card';
import { Button } from './components/Button';

export function Navbar() {
  return (
    <Card as="nav" color="primary" shape="rounded" padding="sm" direction="row" fullWidth>
      <strong>EduSys</strong>
      <div style={{ display: 'flex', gap: '8px' }}>
        <Button variant="ghost" size="sm">Dashboard</Button>
        <Button variant="ghost" size="sm">Courses</Button>
        <Button variant="primary" size="sm">Logout</Button>
      </div>
    </Card>
  );
}
```

### 4. Left Sidebar (`as="aside"`)
```tsx
import { Card } from './components/Card';
import { Button } from './components/Button';

export function Sidebar() {
  return (
    <Card
      as="aside"
      color="dark"
      shape="square"
      padding="md"
      fullHeight
      style={{ width: '240px' }}
      header={<span>Navigation</span>}
      footer={<Button variant="secondary" size="sm" fullWidth>Settings</Button>}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        <Button variant="ghost" fullWidth style={{ justifyContent: 'flex-start', color: 'inherit' }}>
          Overview
        </Button>
        <Button variant="ghost" fullWidth style={{ justifyContent: 'flex-start', color: 'inherit' }}>
          Students
        </Button>
        <Button variant="ghost" fullWidth style={{ justifyContent: 'flex-start', color: 'inherit' }}>
          Reports
        </Button>
      </div>
    </Card>
  );
}
```
