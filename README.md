# Redbutton Design System Component

A JSON-based design system component for Figma integration, following modern UX principles with clean, professional styling.

## Features

- **Three Variants**: Primary, Secondary, and Ghost Redbuttons
- **Three Sizes**: Small, Medium, and Large
- **Complete States**: Default, Hover, Active, and Disabled
- **Design Tokens**: Colors, typography, spacing, and shadows
- **Figma Ready**: JSON structure optimized for Figma integration

## Quick Start

1. **Serve the component**:
   ```bash
   node serve.js
   ```

2. **Access the JSON endpoint**:
   ```
   http://localhost:8080/design-system.json
   ```

3. **Preview the component**:
   ```
   http://localhost:8080/preview.html
   ```

## Figma Integration

The `design-system.json` file contains all the Redbutton component data in a structured format that Figma can consume. The JSON includes:

- Component properties and variants
- Design tokens (colors, typography, spacing)
- State definitions (hover, active, disabled)
- Size variations
- Usage examples

## Design Principles

- **Clean & Modern**: No emojis, professional appearance
- **Inter Typography**: Consistent with design system standards
- **Accessible Colors**: WCAG compliant color contrast
- **Smooth Interactions**: 0.2s transitions for all state changes
- **Consistent Spacing**: 8px grid system

## Color Palette

- **Red 600**: #DC2626 (Primary)
- **Red 700**: #B91C1C (Hover)
- **Red 800**: #991B1B (Active)
- **Red 300**: #FCA5A5 (Disabled)

## Usage Examples

### Primary Redbutton
```json
{
  "variant": "primary",
  "size": "medium",
  "text": "Click me"
}
```

### Secondary Redbutton
```json
{
  "variant": "secondary",
  "size": "medium",
  "text": "Cancel"
}
```

### Ghost Redbutton
```json
{
  "variant": "ghost",
  "size": "small",
  "text": "Learn more"
}
```

## Deployment

For production deployment to your CDN or file server:

1. Upload all files to your server
2. Ensure CORS headers are configured
3. Update the JSON endpoint URL in your Figma integration
4. Test the Redbutton component rendering in Figma

## File Structure

```
/
├── design-system.json    # Main Redbutton component data
├── preview.html          # Visual preview
├── serve.js             # Local development server
├── package.json         # Project configuration
└── README.md           # Documentation
```
