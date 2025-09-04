# Stripe Design System Reference

## 🎯 Purpose
This document serves as the **single source of truth** for all design decisions in this project. When building new features or components, **always reference this guide** to maintain consistency.

## 🎨 Color System

### Neutral Colors
```css
--neutral-0: #FFFFFF;    /* Pure white */
--neutral-25: #FCFCFD;   /* Near white */
--neutral-50: #F9FAFB;   /* Light gray */
--neutral-100: #F2F4F7;  /* Very light gray */
--neutral-200: #EAECF0;  /* Light gray border */
--neutral-300: #D0D5DD;  /* Medium light gray */
--neutral-400: #98A2B3;  /* Medium gray */
--neutral-500: #667085;  /* Text secondary */
--neutral-600: #475467;  /* Text primary */
--neutral-700: #344054;  /* Dark text */
--neutral-800: #1D2939;  /* Very dark text */
--neutral-900: #101828;  /* Near black */
```

### Brand Colors
```css
--brand-25: #FCFAFF;     /* Very light purple */
--brand-50: #F9F5FF;     /* Light purple background */
--brand-100: #F4EBFF;    /* Light purple */
--brand-200: #E9D7FE;    /* Medium light purple */
--brand-300: #D6BBFB;    /* Medium purple */
--brand-400: #B692F6;    /* Purple */
--brand-500: #9E77ED;    /* Primary purple */
--brand-600: #7F56D9;    /* Dark purple */
--brand-700: #6941C6;    /* Darker purple */
--brand-800: #53389E;    /* Very dark purple */
--brand-900: #42307D;    /* Near black purple */
```

### Icon Colors
```css
--icon-primary: var(--neutral-600);
--icon-secondary: var(--neutral-500);
--icon-tertiary: var(--neutral-400);
--icon-disabled: var(--neutral-300);
--icon-brand: var(--brand-600);
```

### Semantic Colors
```css
--error-25: #FFFBFA;     /* Light error background */
--error-50: #FEF3F2;     /* Error background */
--error-500: #F04438;    /* Error primary */
--error-600: #D92D20;    /* Error dark */

--warning-25: #FFFCF5;   /* Light warning background */
--warning-50: #FFFAEB;   /* Warning background */
--warning-500: #F79009;  /* Warning primary */
--warning-600: #DC6803;  /* Warning dark */

--success-25: #F6FEF9;   /* Light success background */
--success-50: #ECFDF3;   /* Success background */
--success-500: #12B76A;  /* Success primary */
--success-600: #039855;  /* Success dark */
```

## 📝 Typography

### Font Weights
```css
--font-weight-regular: 400;
--font-weight-medium: 500;
--font-weight-semibold: 600;
--font-weight-bold: 700;
```

### Type Scale
```css
/* Display Styles */
.display-2xl { font-size: 72px; line-height: 90px; font-weight: 600; }
.display-xl { font-size: 60px; line-height: 72px; font-weight: 600; }
.display-lg { font-size: 48px; line-height: 60px; font-weight: 600; }
.display-md { font-size: 36px; line-height: 44px; font-weight: 600; }
.display-sm { font-size: 30px; line-height: 38px; font-weight: 600; }
.display-xs { font-size: 24px; line-height: 32px; font-weight: 600; }

/* Heading Styles */
.text-xl { font-size: 20px; line-height: 30px; font-weight: 600; }
.text-lg { font-size: 18px; line-height: 28px; font-weight: 600; }
.text-md { font-size: 16px; line-height: 24px; font-weight: 600; }
.text-sm { font-size: 14px; line-height: 20px; font-weight: 600; }
.text-xs { font-size: 12px; line-height: 18px; font-weight: 600; }

/* Body Styles */
.body-xl { font-size: 20px; line-height: 30px; font-weight: 400; }
.body-lg { font-size: 18px; line-height: 28px; font-weight: 400; }
.body-md { font-size: 16px; line-height: 24px; font-weight: 400; }
.body-sm { font-size: 14px; line-height: 20px; font-weight: 400; }
.body-xs { font-size: 12px; line-height: 18px; font-weight: 400; }

/* Label Styles */
.label-xl { font-size: 20px; line-height: 30px; font-weight: 500; }
.label-lg { font-size: 18px; line-height: 28px; font-weight: 500; }
.label-md { font-size: 16px; line-height: 24px; font-weight: 500; }
.label-sm { font-size: 14px; line-height: 20px; font-weight: 500; }
.label-xs { font-size: 12px; line-height: 18px; font-weight: 500; }
```

## 🔘 Button System

### Button Sizes
```css
/* Small Button */
.btn-small {
  display: inline-flex;
  height: 24px;
  min-height: 24px;
  padding: var(--Spacing-xsmall, 4px) var(--Spacing-small, 8px);
  justify-content: center;
  align-items: center;
  gap: var(--Spacing-xsmall, 4px);
}

/* Medium Button */
.btn-medium {
  display: inline-flex;
  height: 28px;
  min-height: 28px;
  padding: var(--Spacing-xsmall, 4px) var(--Spacing-small, 8px);
  justify-content: center;
  align-items: center;
  gap: var(--Spacing-75, 6px);
}

/* Large Button */
.btn-large {
  display: inline-flex;
  height: 40px;
  min-height: 40px;
  padding: var(--Spacing-small, 8px) var(--Spacing-medium, 16px);
  justify-content: center;
  align-items: center;
  gap: var(--Spacing-small, 8px);
}
```

### Button Styles
```css
/* Primary Button */
.btn-primary {
  border-radius: var(--Border-radius-action, 6px);
  border: 1px solid var(--border-action-primary-default, #675DFF);
  background: var(--background-action-primary-default, #675DFF);
  color: white;
}

/* Secondary Button */
.btn-secondary {
  border-radius: var(--Border-radius-action, 6px);
  border: 1px solid var(--border-action-secondary-default, #D8DEE4);
  background: var(--background-action-secondary-default, #FFF);
  color: var(--neutral-700);
}

/* Destructive Button */
.btn-destructive {
  border-radius: var(--Border-radius-action, 6px);
  border: 1px solid var(--border-action-destructive-default, #E61947);
  background: var(--background-action-destructive-default, #E61947);
  color: white;
}

/* Disabled Button */
.btn-disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
```

## 🧩 Available Components

### Self-Sufficient Components (Use These!)
```javascript
// Navigation Component
new StripeNavigation(container, options);

// Modal Component  
new StripeModal(options);
```

### Components with Dependencies
```javascript
// Account Switcher (requires components.css)
new AccountSwitcher(container, options);
```

### Component Usage Examples
```javascript
// Navigation
const nav = new StripeNavigation(document.getElementById('nav-panel'), {
  collapsible: true,
  accountSwitcher: true,
  mainNavItems: [...],
  workloads: [...],
  bottomNavItems: [...]
});

// Modal
const modal = new StripeModal({
  type: 'basic', // 'basic', 'confirmation', 'form', 'custom', 'alert'
  title: 'Modal Title',
  content: 'Modal content...',
  primaryButton: { text: 'Confirm', action: () => {} },
  secondaryButton: { text: 'Cancel', action: () => {} }
});
modal.show();
```

## 📐 Spacing System
```css
--Spacing-xsmall: 4px;
--Spacing-small: 8px;
--Spacing-75: 6px;
--Spacing-medium: 16px;
--Spacing-large: 24px;
--Spacing-xlarge: 32px;
--Spacing-xxlarge: 48px;
```

## 🎛️ Border Radius
```css
--Border-radius-action: 6px;
--Border-radius-small: 4px;
--Border-radius-medium: 8px;
--Border-radius-large: 12px;
```

## 🎬 Transitions
```css
--transition-fast: 150ms ease;
--transition-normal: 250ms ease;
--transition-slow: 350ms ease;
```

## 📋 Form Components

### Input Field
```html
<div class="form-field">
  <label class="label-sm">Field Label</label>
  <input type="text" class="form-input" placeholder="Placeholder text">
  <span class="form-help body-xs">Help text goes here</span>
</div>
```

### Select Dropdown
```html
<div class="form-field">
  <label class="label-sm">Select Label</label>
  <select class="form-select">
    <option>Option 1</option>
    <option>Option 2</option>
  </select>
</div>
```

### Textarea
```html
<div class="form-field">
  <label class="label-sm">Message</label>
  <textarea class="form-textarea" placeholder="Enter your message"></textarea>
</div>
```

## 🎯 Usage Guidelines

### When Building New Pages:

**🏗️ CRITICAL: Always Start with Dashboard Template**
1. **Copy `page-template.html` structure** - Never build pages from scratch
2. **Keep all dashboard chrome** - Navigation, layout, containers, spacing
3. **Replace only main content area** - Preserve the app shell
4. **Update navigation active states** - Show correct page as active
5. **Maintain visual continuity** - Same backgrounds, spacing, hierarchy

### When Building New Features:

1. **Colors**: Always use CSS variables from the color system above
2. **Typography**: Use the predefined type scale classes
3. **Buttons**: Use the button system with proper sizing and styles
4. **Components**: Prefer self-sufficient components when possible
5. **Spacing**: Use the spacing system variables
6. **Consistency**: Match existing patterns in the codebase

### File Structure:
```
css/
├── variables.css      # All CSS variables
├── base.css          # Base styles
├── typography.css    # Typography classes
├── components.css    # Component styles
└── layout.css        # Layout utilities

js/components/
├── stripe-navigation.js  # ✅ Self-sufficient
├── stripe-modal.js       # ✅ Self-sufficient  
├── account-switcher.js   # ❌ Has dependencies
└── unused/              # Legacy components
```

### Page Template Structure:
```html
<!-- ✅ GOOD: Copy from page-template.html -->
<!DOCTYPE html>
<html lang="en">
<head>
  <!-- Same head section as page-template.html -->
  <link rel="stylesheet" href="css/variables.css">
  <link rel="stylesheet" href="css/base.css">
  <!-- ... all CSS imports ... -->
</head>
<body>
  <div class="app-container">
    <!-- Keep navigation panel -->
    <div id="nav-panel"></div>
    
    <!-- Main content area - ONLY modify this section -->
    <div class="main-content">
      <div class="content-container">
        <!-- Your page-specific content here -->
      </div>
    </div>
  </div>
  
  <!-- Keep all JavaScript imports and navigation setup -->
  <script src="js/utils/helpers.js"></script>
  <script src="js/components/account-switcher.js"></script>
  <script src="js/components/stripe-navigation.js"></script>
  <!-- Navigation initialization code -->
</body>
</html>

<!-- ❌ BAD: Building from scratch -->
<div class="page-header">
  <h1>New Page</h1>
</div>
<!-- Missing navigation, layout, chrome -->
```

### Component Implementation:
```html
<!-- ✅ GOOD: Using design system -->
<div class="form-field">
  <label class="label-sm">Email Address</label>
  <input type="email" class="form-input" placeholder="Enter your email">
  <button class="btn-primary btn-medium">Subscribe</button>
</div>

<!-- ❌ BAD: Custom styles -->
<div style="margin-bottom: 20px;">
  <label style="font-size: 14px; font-weight: bold;">Email</label>
  <input style="padding: 10px; border: 1px solid gray;">
  <button style="background: blue; color: white;">Submit</button>
</div>
```

## 🚀 Quick Reference

**Need a button?** → Use `.btn-primary`, `.btn-secondary`, or `.btn-destructive` with `.btn-small`, `.btn-medium`, or `.btn-large`

**Need colors?** → Use `var(--neutral-*)`, `var(--brand-*)`, or semantic colors

**Need typography?** → Use `.text-*`, `.body-*`, `.label-*`, or `.display-*` classes

**Need a modal?** → Use `new StripeModal(options)`

**Need navigation?** → Use `new StripeNavigation(container, options)`

**Need spacing?** → Use `var(--Spacing-*)` variables

---

💡 **Remember**: This design system ensures consistency, maintainability, and a professional look across all features. Always reference this guide before implementing new UI elements!
