# AI Assistant Instructions for Stripe Design System

## 🎯 Core Directive
**ALWAYS reference `/Users/khoi/Cursor/stripe-dash-starter/DESIGN_SYSTEM.md` before implementing any UI elements.**

## 📋 Pre-Implementation Checklist

Before writing any HTML, CSS, or JavaScript:

1. ✅ **Read the design system** - Check `DESIGN_SYSTEM.md` for:
   - Available color variables
   - Typography classes
   - Button styles and sizes
   - Existing components
   - Spacing system

2. ✅ **CRITICAL: Start with dashboard template** - For new pages:
   - **NEVER build pages from scratch**
   - **ALWAYS copy `page-template.html` structure first**
   - **Keep all dashboard chrome** (navigation, layout, containers)
   - **Replace only the main content area**
   - **Update navigation active states appropriately**

3. ✅ **Use existing components** - Prioritize:
   - `StripeNavigation` for any navigation needs
   - `StripeModal` for modals/dialogs
   - `AccountSwitcher` for account selection (note: has dependencies)

4. ✅ **Follow established patterns** - Match:
   - Color usage from the defined palette
   - Typography scale and classes
   - Button sizing and variants
   - Spacing using CSS variables

## 🛠️ Implementation Rules

### Colors
```css
/* ✅ GOOD - Use design system variables */
background-color: var(--neutral-50);
color: var(--neutral-700);
border: 1px solid var(--neutral-200);

/* ❌ BAD - Custom colors */
background-color: #f5f5f5;
color: #333333;
border: 1px solid #ddd;
```

### Typography
```html
<!-- ✅ GOOD - Use typography classes -->
<h1 class="display-md">Page Title</h1>
<p class="body-md">Body content</p>
<label class="label-sm">Form Label</label>

<!-- ❌ BAD - Inline styles -->
<h1 style="font-size: 36px; font-weight: bold;">Title</h1>
<p style="font-size: 16px;">Content</p>
```

### 🎯 BUTTONS - COMPREHENSIVE SYSTEM

**ALWAYS use the 3-class pattern for consistent styling:**

```html
<!-- ✅ CORRECT - Refined button system -->
<button class="btn-refined btn-refined-[SIZE] btn-refined-[VARIANT]">Button Text</button>

<!-- ⚠️ AVOID - Inconsistent with design system -->
<button>Save</button>
<button class="btn-primary">Save</button>
<button style="background: blue;">Save</button>
```

#### **Button Sizes:**
- **Small (24px):** `.btn-refined-small` - Table actions, compact interfaces
- **Medium (28px):** `.btn-refined-medium` - Default for forms, modals  
- **Large (40px):** `.btn-refined-large` - Primary CTAs, hero sections

#### **Button Variants:**
- **Primary:** `.btn-refined-primary` - Main actions (Save, Submit, Create)
- **Secondary:** `.btn-refined-secondary` - Supporting actions (Cancel, Back)
- **Destructive:** `.btn-refined-destructive` - Dangerous actions (Delete, Remove)

#### **Quick Copy-Paste Templates:**
```html
<!-- Modal Actions -->
<button class="btn-refined btn-refined-medium btn-refined-secondary" onclick="closeModal()">Cancel</button>
<button class="btn-refined btn-refined-medium btn-refined-primary" onclick="saveChanges()">Save changes</button>

<!-- Table Actions -->
<button class="btn-refined btn-refined-small btn-refined-secondary">View</button>
<button class="btn-refined btn-refined-small btn-refined-primary">Edit</button>
<button class="btn-refined btn-refined-small btn-refined-destructive">Delete</button>

<!-- Form Actions -->
<button class="btn-refined btn-refined-large btn-refined-primary" type="submit">Create account</button>
<button class="btn-refined btn-refined-large btn-refined-secondary" type="button">Go back</button>

<!-- Bulk Actions -->
<button class="btn-refined btn-refined-small btn-refined-secondary">Select all</button>
<button class="btn-refined btn-refined-small btn-refined-primary" disabled>Activate selected</button>
```

#### **Implementation Rules:**
1. ✅ Use the 3-class pattern: `.btn-refined` + size + variant
2. ✅ Choose appropriate size: small (tables), medium (default), large (CTAs)  
3. ✅ Choose appropriate variant: primary (main action), secondary (supporting), destructive (dangerous)
4. ✅ Add `disabled` attribute for inactive states
5. ✅ Include `onclick` or form attributes as needed

#### **Never:**
- ❌ Use plain `<button>` tags
- ❌ Use old `.btn` classes  
- ❌ Mix button systems
- ❌ Create custom button styles

**This ensures consistent Stripe-style buttons across all pages.**

### Components
```javascript
// ✅ GOOD - Use existing components
const modal = new StripeModal({
  type: 'confirmation',
  title: 'Delete Item',
  content: 'Are you sure you want to delete this item?',
  primaryButton: { text: 'Delete', action: deleteItem },
  secondaryButton: { text: 'Cancel', action: () => modal.hide() }
});

// ❌ BAD - Building custom modal from scratch
```

## 🎨 Design System Quick Access

### Most Common Elements:

**Colors:**
- Background: `var(--neutral-0)`, `var(--neutral-25)`, `var(--neutral-50)`
- Text: `var(--neutral-600)`, `var(--neutral-700)`, `var(--neutral-500)`
- Borders: `var(--neutral-200)`, `var(--neutral-300)`
- Brand: `var(--brand-500)`, `var(--brand-600)`

**Typography:**
- Page titles: `.display-sm` or `.display-xs`
- Section headers: `.text-lg` or `.text-md`
- Body text: `.body-md` or `.body-sm`
- Labels: `.label-sm` or `.label-xs`

**Buttons:**
- Primary action: `.btn-primary .btn-medium`
- Secondary action: `.btn-secondary .btn-medium`
- Destructive: `.btn-destructive .btn-medium`
- Small actions: `.btn-secondary .btn-small`

**Spacing:**
- Small gaps: `var(--Spacing-small)` (8px)
- Medium gaps: `var(--Spacing-medium)` (16px)
- Large gaps: `var(--Spacing-large)` (24px)

## 🔄 Workflow

### For New Pages:
1. **User Request** → Read `DESIGN_SYSTEM.md`
2. **Copy Template** → Start with `page-template.html` structure
3. **Preserve Chrome** → Keep navigation, layout, containers
4. **Replace Content** → Only modify main content area
5. **Update Navigation** → Set correct active states
6. **Review** → Ensure visual continuity with existing pages

### For Features/Components:
1. **User Request** → Read `DESIGN_SYSTEM.md`
2. **Plan Implementation** → Choose appropriate:
   - Colors from the palette
   - Typography classes
   - Existing components
   - Button styles
3. **Implement** → Use design system consistently
4. **Review** → Ensure all elements follow the system

## ⚠️ Common Mistakes to Avoid

### Page Building:
- ❌ **NEVER build pages from scratch** - Always copy `page-template.html` structure
- ❌ **Missing dashboard chrome** - Navigation, layout, containers must be preserved
- ❌ **Inconsistent layouts** - Pages should look like part of the same app
- ❌ **Wrong navigation states** - Active states must match current page

### Component/Styling:
- ❌ Using custom colors instead of CSS variables
- ❌ Inline styles for typography instead of classes
- ❌ Building components from scratch when they exist
- ❌ Inconsistent spacing (use CSS variables)
- ❌ Custom button styles instead of the button system

## 🎯 Success Criteria

### For New Pages:
- ✅ **Preserves dashboard chrome** - Navigation, layout, containers intact
- ✅ **Visual continuity** - Looks like part of the same application as `page-template.html`
- ✅ **Correct navigation states** - Shows appropriate active states
- ✅ **Consistent structure** - Same app container, content layout patterns

### For All Implementations:
- ✅ Uses only colors from the design system
- ✅ Uses typography classes consistently
- ✅ Leverages existing components when possible
- ✅ Follows spacing and layout patterns
- ✅ Looks cohesive with the existing UI
- ✅ Maintains accessibility standards

## 📞 When in Doubt

1. Check `DESIGN_SYSTEM.md` first
2. Look at existing implementations in:
   - `index.html` (showcase page)
   - `page-template.html` (dashboard template)
   - `js/components/stripe-*.js` (self-sufficient components)
3. Ask for clarification if the design system doesn't cover the use case

---

**Remember**: Consistency is key. The design system exists to ensure a professional, cohesive user experience. Always use it as your foundation!
