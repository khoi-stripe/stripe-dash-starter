# Stripe Dashboard Starter Kit

A comprehensive starter kit for building Stripe-style dashboard interfaces, extracted from the dash-chrome prototype. This kit provides a complete design system, reusable components, and layout patterns for rapid prototyping.

## Features

### 🎨 Complete Design System
- **CSS Variables**: Comprehensive color palette, typography scale, spacing system
- **Component Library**: Pre-built UI components (buttons, forms, cards, navigation)
- **Dark Mode Support**: Built-in dark mode with CSS custom properties
- **Typography System**: Semantic text styles for consistent hierarchy

### 🧩 Core Components
- **Collapsible Navigation**: Two-panel layout with expandable/collapsible sidebar
- **Account Switcher**: Multi-account dropdown with avatars and organization support
- **Search Components**: Dashboard search with icon integration
- **Form Components**: Complete form system with validation states
- **Modal System**: Accessible modal components with backdrop

### 📱 Responsive Design
- Mobile-first approach
- Adaptive navigation (collapsible on mobile)
- Flexible grid system
- Touch-friendly interactions

## 🚀 Quick Start

1. **Clone or download** this repository
2. **Start a local server** (recommended):
   ```bash
   # Using Python
   python3 -m http.server 8080
   
   # Using Node.js
   npx serve .
   
   # Using PHP
   php -S localhost:8080
   ```
3. **Open your browser** to `http://localhost:8080`
4. **Explore the demos**:
   - **Main Dashboard**: `home.html` - Complete two-panel layout
   - **Components**: `examples/components-showcase.html` - Interactive component library
   - **Templates**: `examples/templates-showcase.html` - Ready-to-use page templates
5. **Start building** by copying a template and customizing it for your needs

### **Template Quick Start**
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My Dashboard</title>
  
  <!-- Import Stripe Dashboard Starter Kit -->
  <link rel="stylesheet" href="css/variables.css">
  <link rel="stylesheet" href="css/base.css">
  <link rel="stylesheet" href="css/components.css">
  <link rel="stylesheet" href="css/utilities.css">
</head>
<body>
  <!-- Use any template from examples/ as your starting point -->
</body>
</html>
```

## File Structure

```
stripe-dash-starter/
├── css/
│   ├── variables.css      # Design tokens and CSS custom properties
│   ├── base.css          # Reset, typography, and base styles
│   ├── components.css    # UI component library
│   ├── layout.css        # Layout utilities and grid system
│   └── utilities.css     # Helper classes and utilities
├── js/
│   ├── components/
│   │   ├── account-switcher.js
│   │   ├── navigation.js
│   │   └── modal.js
│   └── utils/
│       └── helpers.js
├── examples/
│   ├── basic-dashboard.html
│   ├── two-panel-layout.html
│   └── form-examples.html
├── assets/
│   └── icons/           # SVG icon library
└── home.html           # Main demo/template
```

## Design System

### Colors
The design system includes a complete color palette with semantic assignments:
- **Neutral**: 50-900 scale for UI elements
- **Brand**: Purple-based brand colors
- **Semantic**: Success, attention, critical, info colors
- **Dark Mode**: Automatic switching support

### Typography
Hierarchical text styles with consistent spacing:
- **Display**: Large headlines (56px - 32px)
- **Heading**: Section titles (28px - 16px) 
- **Body**: Content text (18px - 14px)
- **Label**: UI elements (16px - 12px)
- **Code**: Monospace styles

### Components
Pre-built components with consistent styling:
- Navigation items with hover states
- Form inputs with focus states
- Buttons with multiple variants
- Cards with shadows and borders
- Badges and status indicators

## Usage Examples

### Basic Two-Panel Layout
```html
<div class="layout-container">
  <div class="nav-panel">
    <!-- Navigation content -->
  </div>
  <div class="content-panel">
    <!-- Main content -->
  </div>
</div>
```

### Navigation Items
```html
<a href="#" class="nav-item active">
  <div class="nav-item-icon">
    <svg><!-- icon --></svg>
  </div>
  <span class="nav-item-label">Home</span>
</a>
```

### Account Switcher
```javascript
const accountSwitcher = new AccountSwitcher(
  document.getElementById('account-switcher'),
  {
    currentAccount: { id: 1, name: 'Acme Inc', type: 'organization' },
    accounts: [...],
    onAccountChange: (account) => {
      console.log('Switched to:', account.name);
    }
  }
);
```

## 🧩 Available Components

### JavaScript Components

#### Account Switcher
Multi-account dropdown with search and organization support.
- **File**: `js/components/account-switcher.js`
- **Features**: Account switching, search, avatars, organization support
- **Usage**: See example above

#### Modal
Flexible modal dialog system with customizable actions.
- **File**: `js/components/modal.js`
- **Features**: Custom content, primary/secondary actions, backdrop click
- **Usage**: 
```javascript
const modal = new Modal({
  title: 'Confirm Action',
  content: '<p>Are you sure?</p>',
  primaryAction: { label: 'Yes', action: () => true }
});
modal.open();
```

#### Popover
Contextual popovers for tooltips and dropdowns.
- **File**: `js/components/popover.js`
- **Features**: Multiple positions, click/hover triggers, auto-positioning
- **Usage**:
```javascript
new Popover(element, {
  content: 'Tooltip text',
  position: 'top',
  trigger: 'hover'
});
```

#### Navigation
Collapsible navigation with mobile support.
- **File**: `js/components/navigation.js`
- **Features**: Collapse/expand, tooltips, responsive behavior
- **Usage**: Automatically initialized in main layout

#### Date Control
Date range picker for filtering.
- **File**: `js/components/date-control.js`
- **Features**: Preset ranges, custom dates, callbacks
- **Usage**:
```javascript
new DateControl(container, {
  defaultRange: '30d',
  onRangeChange: (range) => updateData(range)
});
```

#### Dashboard Grid
Responsive grid system for dashboard widgets.
- **File**: `js/components/dashboard-grid.js`
- **Features**: Auto-layout, drag & drop, responsive breakpoints

#### Group Creation Modal
Specialized modal for creating account groups.
- **File**: `js/components/group-creation-modal.js`
- **Features**: Multi-step form, validation, account selection

### CSS Components

#### Form Components
Complete form styling system.
- **Classes**: `.form-group`, `.form-input`, `.form-select`, `.form-checkbox`
- **Features**: Multiple sizes, validation states, focus styles

#### Button System
Comprehensive button variants and sizes.
- **Classes**: `.btn-primary`, `.btn-secondary`, `.btn-ghost`, `.btn-danger`
- **Sizes**: `.btn-sm`, `.btn-lg`
- **States**: `:hover`, `:focus`, `:disabled`

#### Card Components
Flexible card system for content organization.
- **Classes**: `.card`, `.card-header`, `.card-title`, `.card-description`
- **Features**: Shadows, borders, hover effects

#### Badge System
Status indicators and labels.
- **Classes**: `.badge-success`, `.badge-attention`, `.badge-critical`, `.badge-info`
- **Features**: Semantic colors, multiple sizes

#### Navigation Components
Complete navigation styling.
- **Classes**: `.nav-item`, `.nav-item-icon`, `.nav-item-label`
- **Features**: Active states, hover effects, tooltips

## 📋 Ready-to-Use Templates

The starter kit includes production-ready page templates for common dashboard scenarios:

### **Dashboard Layouts**
- **Two-Panel Dashboard** (`home.html`) - Classic layout with collapsible sidebar
- **Analytics Dashboard** - Widget-based layout for metrics and KPIs
- **Header Navigation** - Top navigation with full-width content

### **Data Management**
- **Account Groups** (`examples/account-groups.html`) - Advanced filtering, tables, bulk operations
- **Financial Reports** (`examples/financial-reports.html`) - Analytics with charts and export functionality

### **Configuration**
- **Settings Page** (`examples/settings.html`) - Tabbed settings with form sections and toggles

### **Prototyping**
- **Wireframe Template** - Low-fidelity layouts for rapid prototyping
- **High-Fidelity Prototype** - Polished designs with interactions

### **Template Showcase**
Visit `examples/templates-showcase.html` to browse all available templates with live previews and copy-paste code snippets.

## 📁 File Structure

```
stripe-dash-starter/
├── css/
│   ├── variables.css      # Design tokens & CSS custom properties
│   ├── base.css          # Reset & base styles
│   ├── typography.css    # Text styles & utilities
│   ├── layout.css        # Layout system & grid
│   ├── components.css    # UI component styles
│   ├── modal.css         # Modal-specific styles
│   ├── account-groups-filter.css  # Advanced filtering styles
│   ├── figma-background-pattern.css  # Design mockup patterns
│   ├── wireframe.css     # Prototyping utilities
│   └── utilities.css     # Utility classes
├── js/
│   ├── components/       # 15+ reusable JavaScript components
│   └── utils/           # Helper functions & utilities
├── assets/
│   └── svgs/            # Complete icon library (25+ icons)
└── examples/            # Templates & example implementations
    ├── components-showcase.html    # Interactive component demo
    ├── templates-showcase.html     # Template gallery
    ├── account-groups.html         # Data management template
    ├── financial-reports.html      # Analytics template
    ├── settings.html              # Configuration template
    ├── basic-form.html            # Form components demo
    └── two-panel-layout.html      # Layout example
```

## 🎨 Design System

### Color Palette
- **Brand**: Primary brand colors (500, 400, 300)
- **Neutral**: Grayscale palette (25-900)
- **Semantic**: Success, attention, critical, info
- **Utilities**: Text, background, border color classes

### Typography Scale
- **Sizes**: xs (12px) → 4xl (36px)
- **Weights**: normal (400), medium (500), semibold (600), bold (700)
- **Families**: UI font stack, monospace for code

### Spacing System
- **Scale**: xs (4px) → xl (32px)
- **Utilities**: Margin, padding, gap classes
- **Responsive**: Consistent across breakpoints

## Customization

### CSS Custom Properties
Override design tokens in your CSS:
```css
:root {
  --brand-600: #your-brand-color;
  --font-family-ui: 'Your Font', sans-serif;
}
```

### Component Variants
Components support multiple variants via CSS classes:
```html
<!-- Button variants -->
<button class="btn btn-primary">Primary</button>
<button class="btn btn-secondary">Secondary</button>
<button class="btn btn-ghost">Ghost</button>

<!-- Input sizes -->
<input class="form-input small" />
<input class="form-input medium" />
<input class="form-input large" />
```

## Browser Support
- Chrome/Edge 88+
- Firefox 85+
- Safari 14+
- Mobile browsers with CSS Grid support

## Contributing
This starter kit is extracted from a larger prototyping system. Feel free to customize and extend it for your needs.

## License
MIT License - feel free to use in personal and commercial projects.
