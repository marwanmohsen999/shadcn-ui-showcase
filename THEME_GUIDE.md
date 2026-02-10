# Glass UI Theme System

## Overview

The Glass UI project features a comprehensive light and dark mode theme system with iOS-inspired glassmorphism effects. The theme automatically adapts to system preferences and can be manually toggled.

## Color Schemes

### Light Mode (Default)
- **Background**: Soft blue-gray (`hsl(220 20% 97%)`)
- **Foreground**: Deep blue-gray (`hsl(220 20% 10%)`)
- **Accent**: Vibrant blue (`hsl(214 100% 50%)`)
- **Glass**: Light frosted effect with white-based transparency

### Dark Mode
- **Background**: Deep blue-black (`hsl(220 15% 8%)`)
- **Foreground**: Light gray-blue (`hsl(220 13% 92%)`)
- **Accent**: Brighter blue (`hsl(214 100% 60%)`)
- **Glass**: Dark frosted effect with subtle dark transparency

## CSS Variables

All theme variables are defined in `/app/globals.css` under the `:root` and `.dark` selectors:

### Semantic Colors
- `--background`: Page background
- `--foreground`: Primary text color
- `--card`: Card/panel backgrounds
- `--primary`: Primary interactive elements
- `--secondary`: Secondary elements
- `--muted`: Disabled/inactive states
- `--accent`: Highlight and interactive states
- `--destructive`: Error/danger states
- `--border`: Border colors
- `--input`: Input field backgrounds

### Glass Morphism Variables
- `--glass-bg`: Standard glass background
- `--glass-border`: Glass border transparency
- `--glass-shadow`: Glass shadow effect
- `--glass-subtle-bg`: Subtle glass variant background
- `--glass-subtle-border`: Subtle glass border
- `--glass-strong-bg`: Strong/opaque glass background
- `--glass-strong-border`: Strong glass border
- `--glass-strong-shadow`: Strong glass shadow

## Utility Classes

### Glass Effects
Three glass morphism utilities are available in Tailwind:

```html
<!-- Standard glass -->
<div class="glass">Content</div>

<!-- Subtle glass (light blur) -->
<div class="glass-subtle">Content</div>

<!-- Strong glass (high opacity) -->
<div class="glass-strong">Content</div>
```

## Implementation Details

### Theme Provider
- Located in `/components/theme-provider.tsx`
- Uses `next-themes` library for client-side theme switching
- Configured with `defaultTheme="light"` and `enableSystem` for system preference detection
- Storage key: `glass-ui-theme`

### Theme Toggle
- Located in `/components/theme-toggle.tsx`
- Client-side button component with smooth transitions
- Located in the site header
- Icons: Sun (light mode) and Moon (dark mode)

### Layout Setup
- Root layout (`/app/layout.tsx`) wraps all content with `ThemeProvider`
- Added `suppressHydrationWarning` to `<html>` tag for proper SSR handling

## Usage

### Accessing Theme in Components
```tsx
'use client'

import { useTheme } from 'next-themes'

export function MyComponent() {
  const { theme, setTheme } = useTheme()
  
  return (
    <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
      Current: {theme}
    </button>
  )
}
```

### Using Theme Variables in CSS
```css
.my-element {
  background: hsl(var(--background));
  color: hsl(var(--foreground));
  border-color: hsl(var(--border));
}
```

### Using Glass Classes
```tsx
export function GlassCard() {
  return (
    <div className="glass p-6 rounded-lg">
      <h2 className="text-foreground">Glassmorphic Card</h2>
    </div>
  )
}
```

## Dark Mode Prefers-Color-Scheme

The theme respects the user's system color scheme preference. Add `enableSystem` to use automatic detection:

```tsx
<ThemeProvider enableSystem>
  {children}
</ThemeProvider>
```

## Browser Support

- Light/Dark mode switching: All modern browsers
- `backdrop-filter`: Supported in all modern browsers (Safari requires `-webkit-` prefix, handled automatically)
- `color-scheme`: CSS property support in modern browsers

## Customization

To modify the theme colors, edit the CSS variables in `/app/globals.css`:

1. **Light mode**: Update values in `:root` selector
2. **Dark mode**: Update values in `.dark` selector
3. **Glass effects**: Modify `--glass-*` variables for different blur/opacity levels

All components using the design tokens will automatically update when these variables are changed.
