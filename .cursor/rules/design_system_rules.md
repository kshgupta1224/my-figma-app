# Design System Rules

## Overview
This document defines the design system rules for integrating Figma designs into this React + TypeScript + Vite application. The rules ensure consistency, maintainability, and accurate translation from design to code.

## Design Tokens

### Colors
Design tokens extracted from Figma should be converted to CSS custom properties (CSS variables) for consistency and theming support.

**Current Figma Variables:**
- `--color-toolbar-primary`: `#986565` (Your Color - toolbar background)
- `--color-gray-neutral`: `#d9d9d9` (My color - neutral gray)

**Token Structure:**
```css
:root {
  /* Primary Colors */
  --color-toolbar-primary: #986565;
  
  /* Neutral Colors */
  --color-gray-neutral: #d9d9d9;
  --color-white: #ffffff;
  --color-background: #f5f5f5;
  
  /* Semantic Colors (expand as needed) */
  --color-text-primary: rgba(0, 0, 0, 0.87);
  --color-text-secondary: rgba(0, 0, 0, 0.6);
}
```

**Token Location:**
- Define in `src/index.css` or create `src/styles/tokens.css`
- Import tokens in `src/index.css` for global availability

### Spacing
Use consistent spacing scale. Convert Figma pixel values to a spacing system:

```css
:root {
  --spacing-xs: 4px;
  --spacing-sm: 8px;
  --spacing-md: 16px;
  --spacing-lg: 24px;
  --spacing-xl: 32px;
  --spacing-2xl: 48px;
}
```

### Typography
Define typography scale based on Figma text styles:

```css
:root {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
  
  --font-size-xs: 12px;
  --font-size-sm: 14px;
  --font-size-base: 16px;
  --font-size-lg: 18px;
  --font-size-xl: 24px;
  --font-size-2xl: 32px;
  
  --line-height-tight: 1.2;
  --line-height-normal: 1.5;
  --line-height-relaxed: 1.75;
  
  --font-weight-normal: 400;
  --font-weight-medium: 500;
  --font-weight-semibold: 600;
  --font-weight-bold: 700;
}
```

### Layout Dimensions
Device-specific dimensions from Figma:

```css
:root {
  /* iPhone 16 Pro dimensions */
  --device-width: 402px;
  --device-height: 873px;
  --toolbar-height: 80px;
}
```

## Component Architecture

### Component Structure
- **Location**: `src/components/`
- **Naming**: PascalCase (e.g., `Toolbar.tsx`, `IPhoneContainer.tsx`)
- **Pattern**: Functional components with TypeScript

**Component Template:**
```tsx
import './ComponentName.css';

interface ComponentNameProps {
  className?: string;
  // Add other props as needed
}

export function ComponentName({ className }: ComponentNameProps) {
  return (
    <div className={`component-name ${className || ''}`} data-name="ComponentName">
      {/* Component content */}
    </div>
  );
}
```

### Figma Integration Patterns

1. **Preserve Figma Node IDs**: Always include `data-node-id` attributes for traceability
2. **Component Naming**: Use Figma layer names as component names when possible
3. **Data Attributes**: Include `data-name` attribute matching Figma layer name

**Example:**
```tsx
<div className="toolbar" data-name="Toolbar" data-node-id="23:102">
  {/* content */}
</div>
```

## Styling Approach

### Current Stack
- **Primary**: Plain CSS with CSS Modules recommended
- **Alternative**: Tailwind CSS (installed but not configured)
- **Build Tool**: Vite with PostCSS

### Styling Guidelines

1. **CSS Modules**: Use for component-specific styles
   - File naming: `ComponentName.module.css`
   - Import: `import styles from './ComponentName.module.css'`

2. **Global Styles**: Use `src/index.css` for:
   - Design tokens (CSS variables)
   - Reset/normalize styles
   - Base typography
   - Utility classes

3. **Component Styles**: Use component-level CSS files for:
   - Component-specific layouts
   - Component-specific animations
   - Scoped styling

4. **Positioning Strategy**:
   - Use CSS Grid or Flexbox for layouts when possible
   - Use absolute positioning only when matching Figma's exact positioning
   - Prefer relative positioning with margins/padding for responsive behavior

### Responsive Design
- Mobile-first approach
- Use CSS custom properties for responsive values
- Media queries at breakpoints: 320px, 768px, 1024px, 1440px

## Asset Management

### Image Assets from Figma
- **Storage**: Figma assets are provided as URLs with 7-day expiration
- **Download Strategy**: Download and store in `src/assets/images/` directory
- **Naming Convention**: `{component-name}-{element-name}.{ext}` (e.g., `toolbar-ellipse.png`)

### Asset Organization
```
src/
  assets/
    images/
      components/
      icons/
      illustrations/
```

### Asset Usage
```tsx
import toolbarEllipse from './assets/images/toolbar-ellipse.png';

<img src={toolbarEllipse} alt="Toolbar ellipse" />
```

### SVG Assets
- Store SVGs in `src/assets/icons/` or `src/assets/svgs/`
- Prefer inline SVG for icons when possible for better control
- Use `<img>` tags for complex illustrations

## Project Structure

### Recommended Structure
```
src/
  components/
    Toolbar/
      Toolbar.tsx
      Toolbar.module.css
      index.ts
    IPhoneContainer/
      IPhoneContainer.tsx
      IPhoneContainer.module.css
      index.ts
  styles/
    tokens.css
    reset.css
    utilities.css
  assets/
    images/
    icons/
    fonts/
  App.tsx
  main.tsx
  index.css
```

### File Naming Conventions
- **Components**: PascalCase (`Toolbar.tsx`)
- **CSS Modules**: PascalCase with `.module.css` suffix (`Toolbar.module.css`)
- **Utilities**: camelCase (`utils.ts`)
- **Constants**: UPPER_SNAKE_CASE for constants (`API_BASE_URL.ts`)

## Figma to Code Conversion Workflow

### Step-by-Step Process

1. **Extract Design Context**
   - Use Figma MCP tools to get design context
   - Capture all node IDs and layer names
   - Extract variable definitions

2. **Identify Design Tokens**
   - Extract colors, spacing, typography
   - Add to design token system
   - Update CSS custom properties

3. **Create Components**
   - Map Figma layers to React components
   - Preserve component hierarchy
   - Add TypeScript interfaces

4. **Apply Styling**
   - Convert Figma styles to CSS
   - Use design tokens instead of hardcoded values
   - Ensure responsive behavior

5. **Handle Assets**
   - Download Figma assets
   - Optimize images (compress, convert formats)
   - Store in appropriate asset directory

6. **Add Data Attributes**
   - Include `data-node-id` for each element
   - Include `data-name` matching Figma layer name
   - This enables traceability and debugging

### Conversion Checklist
- [ ] Design tokens extracted and defined
- [ ] Components created with proper structure
- [ ] TypeScript interfaces defined
- [ ] CSS modules created with design tokens
- [ ] Assets downloaded and optimized
- [ ] Data attributes added (node-id, name)
- [ ] Responsive behavior implemented
- [ ] Code follows project conventions

## Code Quality Standards

### TypeScript
- Use strict TypeScript configuration
- Define interfaces for all component props
- Avoid `any` types
- Use type inference where appropriate

### CSS
- Use semantic class names
- Follow BEM methodology if not using CSS Modules
- Avoid inline styles (except for dynamic values)
- Use CSS custom properties for theming

### React
- Use functional components
- Prefer hooks over class components
- Use React.memo for performance optimization when needed
- Follow React best practices (key props, controlled components)

## Integration Examples

### Example: Converting Toolbar Component

**Figma Structure:**
- Toolbar (container)
  - Background (color: #986565)
  - Ellipse image

**React Component:**
```tsx
// src/components/Toolbar/Toolbar.tsx
import { ToolbarProps } from './Toolbar.types';
import styles from './Toolbar.module.css';
import ellipseImage from '../../assets/images/toolbar-ellipse.png';

export function Toolbar({ className }: ToolbarProps) {
  return (
    <div className={`${styles.toolbar} ${className || ''}`} data-name="Toolbar" data-node-id="23:102">
      <div className={styles.background} data-node-id="23:97"></div>
      <div className={styles.imageContainer} data-node-id="23:99">
        <img src={ellipseImage} alt="" className={styles.ellipse} />
      </div>
    </div>
  );
}
```

**CSS Module:**
```css
/* src/components/Toolbar/Toolbar.module.css */
.toolbar {
  position: absolute;
  height: 80px;
  left: 0;
  top: 0;
  width: var(--device-width);
}

.background {
  position: absolute;
  background-color: var(--color-toolbar-primary);
  inset: 0;
}

.imageContainer {
  position: absolute;
  top: 22.5%;
  right: 84.33%;
  bottom: 22.5%;
  left: 4.73%;
}

.ellipse {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
}
```

## Best Practices

1. **Always use design tokens** instead of hardcoded values
2. **Preserve Figma structure** in component hierarchy
3. **Maintain traceability** with data attributes
4. **Document component props** with TypeScript interfaces
5. **Test responsive behavior** across breakpoints
6. **Optimize assets** before committing
7. **Follow naming conventions** consistently
8. **Keep components focused** and single-purpose

## Tailwind CSS Integration (Optional)

If choosing to use Tailwind CSS:

1. **Configure Tailwind**: Create `tailwind.config.js`
2. **Extend with design tokens**: Map Figma variables to Tailwind theme
3. **Use Tailwind classes**: Convert CSS to Tailwind utility classes
4. **Custom utilities**: Create custom utilities for design-specific patterns

**Example Tailwind Config:**
```js
export default {
  theme: {
    extend: {
      colors: {
        'toolbar-primary': '#986565',
        'gray-neutral': '#d9d9d9',
      },
      spacing: {
        'toolbar': '80px',
      },
    },
  },
}
```

## Maintenance

### Updating Design Tokens
- Update CSS custom properties in `src/styles/tokens.css`
- Update component styles to use new tokens
- Document breaking changes

### Adding New Components
- Follow component structure template
- Create TypeScript interfaces
- Add CSS module
- Update component exports
- Document component usage

### Figma Sync
- Regularly sync with Figma designs
- Update components when designs change
- Maintain data-node-id mapping
- Update design tokens as needed

## Resources

- **Figma File**: [Untitled Design](https://www.figma.com/design/azsSrBYUZyyKwHJPK4863a/Untitled)
- **Figma Node**: `23:96` (iPhone 16 Pro - 1)
- **Design Tokens**: Extracted from Figma variables
- **Component Library**: Located in `src/components/`

## Notes

- Figma assets expire after 7 days - download and store locally
- Always preserve Figma node IDs for traceability
- Use semantic HTML elements
- Ensure accessibility (alt text, ARIA labels)
- Test on target devices when possible

