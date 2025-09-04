/**
 * StripeModal - Self-contained Modal Component
 * 
 * A completely self-contained modal component that includes all necessary CSS,
 * HTML generation, and JavaScript functionality. Perfect for rapid prototyping
 * and consistent modal experiences across projects.
 * 
 * Features:
 * - Self-injecting CSS (no external stylesheets needed)
 * - Multiple modal variants (basic, confirmation, form, custom)
 * - Smooth animations and transitions
 * - Keyboard navigation (ESC to close)
 * - Backdrop click to close
 * - Focus management and accessibility
 * - Customizable actions and callbacks
 * 
 * Usage:
 * const modal = new StripeModal({
 *   title: 'Confirmation',
 *   content: 'Are you sure you want to delete this item?',
 *   variant: 'confirmation',
 *   actions: [
 *     { text: 'Cancel', variant: 'secondary', action: () => modal.hide() },
 *     { text: 'Delete', variant: 'destructive', action: () => deleteItem() }
 *   ]
 * });
 * modal.show();
 */

class StripeModal {
  constructor(options = {}) {
    this.options = {
      // Content
      title: options.title || 'Modal',
      content: options.content || '',
      
      // Behavior
      variant: options.variant || 'basic', // basic, confirmation, form, custom
      size: options.size || 'medium', // small, medium, large, xlarge
      closable: options.closable !== false,
      closeOnBackdrop: options.closeOnBackdrop !== false,
      closeOnEscape: options.closeOnEscape !== false,
      
      // Actions
      actions: options.actions || [],
      
      // Styling
      className: options.className || '',
      
      // Callbacks
      onShow: options.onShow || null,
      onHide: options.onHide || null,
      onAction: options.onAction || null,
      
      ...options
    };

    this.isVisible = false;
    this.overlay = null;
    this.modal = null;
    this.focusableElements = [];
    this.previouslyFocused = null;
    
    // Inject CSS on first instantiation
    if (!document.querySelector('#stripe-modal-styles')) {
      this.injectCSS();
    }
    
    this.init();
  }

  injectCSS() {
    const style = document.createElement('style');
    style.id = 'stripe-modal-styles';
    style.textContent = `
      /* StripeModal CSS - Self-contained component styles */
      
      /* Modal Overlay */
      .stripe-modal-overlay {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        z-index: 1001;
        opacity: 0;
        visibility: hidden;
        transition: opacity 0.2s ease, visibility 0.2s ease;
        backdrop-filter: blur(2px);
      }

      .stripe-modal-overlay.show {
        opacity: 1;
        visibility: visible;
      }

      /* Modal Container */
      .stripe-modal {
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%) scale(0.95);
        background: white;
        border-radius: 12px;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15), 0 8px 32px rgba(0, 0, 0, 0.12);
        z-index: 1002;
        opacity: 0;
        visibility: hidden;
        display: flex;
        flex-direction: column;
        overflow: hidden;
        transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
        max-height: 90vh;
        border: 1px solid var(--neutral-200, #e5e7eb);
      }

      .stripe-modal.show {
        opacity: 1;
        visibility: visible;
        transform: translate(-50%, -50%) scale(1);
      }

      /* Modal Sizes */
      .stripe-modal.size-small {
        width: 90%;
        max-width: 400px;
      }

      .stripe-modal.size-medium {
        width: 90%;
        max-width: 520px;
      }

      .stripe-modal.size-large {
        width: 90%;
        max-width: 720px;
      }

      .stripe-modal.size-xlarge {
        width: 95%;
        max-width: 1000px;
      }

      /* Modal Header */
      .stripe-modal-header {
        padding: 20px 24px 16px 24px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        border-bottom: 1px solid var(--neutral-200, #e5e7eb);
        flex-shrink: 0;
      }

      .stripe-modal-title {
        margin: 0;
        font-family: var(--font-family-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif);
        font-size: var(--font-size-18, 18px);
        font-weight: var(--font-weight-semibold, 600);
        line-height: var(--line-height-24, 24px);
        color: var(--neutral-900, #111827);
      }

      .stripe-modal-close {
        background: none;
        border: none;
        padding: 8px;
        margin: -8px -8px -8px 16px;
        cursor: pointer;
        color: var(--neutral-500, #6b7280);
        border-radius: 6px;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.15s ease;
        width: 32px;
        height: 32px;
      }

      .stripe-modal-close:hover {
        background: var(--neutral-100, #f3f4f6);
        color: var(--neutral-700, #374151);
      }

      .stripe-modal-close:focus {
        outline: 2px solid var(--brand-500, #6366f1);
        outline-offset: 2px;
      }

      /* Modal Content */
      .stripe-modal-content {
        padding: 20px 24px;
        flex: 1;
        overflow-y: auto;
        font-family: var(--font-family-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif);
        font-size: var(--font-size-14, 14px);
        line-height: var(--line-height-20, 20px);
        color: var(--neutral-700, #374151);
      }

      .stripe-modal-content::-webkit-scrollbar {
        width: 6px;
      }

      .stripe-modal-content::-webkit-scrollbar-track {
        background: var(--neutral-100, #f3f4f6);
        border-radius: 3px;
      }

      .stripe-modal-content::-webkit-scrollbar-thumb {
        background: var(--neutral-300, #d1d5db);
        border-radius: 3px;
      }

      .stripe-modal-content::-webkit-scrollbar-thumb:hover {
        background: var(--neutral-400, #9ca3af);
      }

      /* Modal Footer */
      .stripe-modal-footer {
        padding: 16px 24px 20px 24px;
        display: flex;
        justify-content: flex-end;
        gap: 12px;
        border-top: 1px solid var(--neutral-200, #e5e7eb);
        flex-shrink: 0;
      }

      /* Modal Actions */
      .stripe-modal-action {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        height: 32px;
        padding: 0 16px;
        border-radius: 6px;
        font-family: var(--font-family-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif);
        font-size: var(--font-size-14, 14px);
        font-weight: var(--font-weight-medium, 500);
        line-height: var(--line-height-20, 20px);
        cursor: pointer;
        transition: all 0.15s ease;
        border: 1px solid;
        text-decoration: none;
        white-space: nowrap;
      }

      .stripe-modal-action:focus {
        outline: 2px solid var(--brand-500, #6366f1);
        outline-offset: 2px;
      }

      /* Primary Action */
      .stripe-modal-action.primary {
        background: var(--brand-600, #6366f1);
        border-color: var(--brand-600, #6366f1);
        color: white;
      }

      .stripe-modal-action.primary:hover {
        background: var(--brand-700, #5b21b6);
        border-color: var(--brand-700, #5b21b6);
      }

      .stripe-modal-action.primary:active {
        background: var(--brand-800, #4c1d95);
        border-color: var(--brand-800, #4c1d95);
      }

      /* Secondary Action */
      .stripe-modal-action.secondary {
        background: white;
        border-color: var(--neutral-300, #d1d5db);
        color: var(--neutral-700, #374151);
      }

      .stripe-modal-action.secondary:hover {
        background: var(--neutral-50, #f9fafb);
        border-color: var(--neutral-400, #9ca3af);
      }

      .stripe-modal-action.secondary:active {
        background: var(--neutral-100, #f3f4f6);
      }

      /* Destructive Action */
      .stripe-modal-action.destructive {
        background: var(--red-600, #dc2626);
        border-color: var(--red-600, #dc2626);
        color: white;
      }

      .stripe-modal-action.destructive:hover {
        background: var(--red-700, #b91c1c);
        border-color: var(--red-700, #b91c1c);
      }

      .stripe-modal-action.destructive:active {
        background: var(--red-800, #991b1b);
        border-color: var(--red-800, #991b1b);
      }

      /* Modal Variants */
      
      /* Confirmation Modal */
      .stripe-modal.variant-confirmation .stripe-modal-content {
        text-align: center;
        padding: 24px;
      }

      .stripe-modal.variant-confirmation .stripe-modal-title {
        text-align: center;
      }

      /* Form Modal */
      .stripe-modal.variant-form .stripe-modal-content {
        padding: 24px;
      }

      .stripe-modal.variant-form .stripe-modal-footer {
        padding: 20px 24px 24px 24px;
      }

      /* Custom Modal - minimal styling for maximum flexibility */
      .stripe-modal.variant-custom .stripe-modal-header {
        border-bottom: none;
        padding: 0;
      }

      .stripe-modal.variant-custom .stripe-modal-content {
        padding: 0;
      }

      .stripe-modal.variant-custom .stripe-modal-footer {
        border-top: none;
        padding: 0;
      }

      /* Animation Classes */
      .stripe-modal-overlay.hiding {
        opacity: 0;
        visibility: hidden;
      }

      .stripe-modal.hiding {
        opacity: 0;
        transform: translate(-50%, -50%) scale(0.95);
      }

      /* Focus Management */
      .stripe-modal-focus-trap {
        position: absolute;
        left: -9999px;
        width: 1px;
        height: 1px;
        opacity: 0;
      }

      /* Responsive Design */
      @media (max-width: 640px) {
        .stripe-modal {
          width: 95%;
          margin: 20px;
          max-height: calc(100vh - 40px);
        }

        .stripe-modal.size-small,
        .stripe-modal.size-medium,
        .stripe-modal.size-large,
        .stripe-modal.size-xlarge {
          width: 95%;
          max-width: none;
        }

        .stripe-modal-header,
        .stripe-modal-content,
        .stripe-modal-footer {
          padding-left: 20px;
          padding-right: 20px;
        }

        .stripe-modal-footer {
          flex-direction: column;
        }

        .stripe-modal-action {
          width: 100%;
          justify-content: center;
        }
      }
    `;
    
    document.head.appendChild(style);
  }

  init() {
    this.createModal();
    this.attachEventListeners();
  }

  createModal() {
    // Create overlay
    this.overlay = document.createElement('div');
    this.overlay.className = 'stripe-modal-overlay';
    
    // Create modal
    this.modal = document.createElement('div');
    this.modal.className = `stripe-modal variant-${this.options.variant} size-${this.options.size}`;
    
    if (this.options.className) {
      this.modal.classList.add(this.options.className);
    }
    
    // Build modal HTML
    this.modal.innerHTML = this.buildModalHTML();
    
    // Append to body
    document.body.appendChild(this.overlay);
    document.body.appendChild(this.modal);
  }

  buildModalHTML() {
    const showHeader = this.options.title || this.options.closable;
    const showFooter = this.options.actions && this.options.actions.length > 0;
    
    return `
      ${showHeader ? `
        <div class="stripe-modal-header">
          ${this.options.title ? `<h2 class="stripe-modal-title">${this.options.title}</h2>` : '<div></div>'}
          ${this.options.closable ? `
            <button class="stripe-modal-close" type="button" aria-label="Close modal">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M12 4L4 12M4 4l8 8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>
          ` : ''}
        </div>
      ` : ''}
      
      <div class="stripe-modal-content">
        ${this.options.content}
      </div>
      
      ${showFooter ? `
        <div class="stripe-modal-footer">
          ${this.options.actions.map(action => this.buildActionHTML(action)).join('')}
        </div>
      ` : ''}
      
      <!-- Focus trap elements -->
      <div class="stripe-modal-focus-trap" tabindex="0"></div>
    `;
  }

  buildActionHTML(action) {
    const variant = action.variant || 'secondary';
    const disabled = action.disabled ? 'disabled' : '';
    
    return `
      <button 
        class="stripe-modal-action ${variant}" 
        type="button"
        ${disabled}
        data-action="${action.id || ''}"
      >
        ${action.text || 'Action'}
      </button>
    `;
  }

  attachEventListeners() {
    // Close button
    const closeBtn = this.modal.querySelector('.stripe-modal-close');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => this.hide());
    }
    
    // Backdrop click
    if (this.options.closeOnBackdrop) {
      this.overlay.addEventListener('click', (e) => {
        if (e.target === this.overlay) {
          this.hide();
        }
      });
    }
    
    // Action buttons
    const actionBtns = this.modal.querySelectorAll('.stripe-modal-action');
    actionBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const actionId = e.target.dataset.action;
        const action = this.options.actions.find(a => a.id === actionId || a.text === e.target.textContent);
        
        if (action && action.action) {
          action.action(e, this);
        }
        
        if (this.options.onAction) {
          this.options.onAction(action, e, this);
        }
      });
    });
    
    // Keyboard events
    if (this.options.closeOnEscape) {
      document.addEventListener('keydown', this.handleKeyDown.bind(this));
    }
    
    // Focus trap
    this.setupFocusTrap();
  }

  handleKeyDown(e) {
    if (!this.isVisible) return;
    
    if (e.key === 'Escape' && this.options.closeOnEscape) {
      e.preventDefault();
      this.hide();
    }
    
    if (e.key === 'Tab') {
      this.handleTabKey(e);
    }
  }

  setupFocusTrap() {
    this.focusableElements = this.modal.querySelectorAll(
      'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"]):not([disabled])'
    );
  }

  handleTabKey(e) {
    if (this.focusableElements.length === 0) return;
    
    const firstElement = this.focusableElements[0];
    const lastElement = this.focusableElements[this.focusableElements.length - 1];
    
    if (e.shiftKey) {
      if (document.activeElement === firstElement) {
        e.preventDefault();
        lastElement.focus();
      }
    } else {
      if (document.activeElement === lastElement) {
        e.preventDefault();
        firstElement.focus();
      }
    }
  }

  show() {
    if (this.isVisible) return;
    
    this.isVisible = true;
    this.previouslyFocused = document.activeElement;
    
    // Prevent body scroll
    document.body.style.overflow = 'hidden';
    
    // Show modal
    requestAnimationFrame(() => {
      this.overlay.classList.add('show');
      this.modal.classList.add('show');
    });
    
    // Focus first focusable element
    setTimeout(() => {
      this.setupFocusTrap();
      if (this.focusableElements.length > 0) {
        this.focusableElements[0].focus();
      }
    }, 200);
    
    if (this.options.onShow) {
      this.options.onShow(this);
    }
  }

  hide() {
    if (!this.isVisible) return;
    
    this.isVisible = false;
    
    // Add hiding class for animation
    this.overlay.classList.add('hiding');
    this.modal.classList.add('hiding');
    
    // Remove after animation
    setTimeout(() => {
      this.overlay.classList.remove('show', 'hiding');
      this.modal.classList.remove('show', 'hiding');
      
      // Restore body scroll
      document.body.style.overflow = '';
      
      // Restore focus
      if (this.previouslyFocused) {
        this.previouslyFocused.focus();
      }
    }, 200);
    
    if (this.options.onHide) {
      this.options.onHide(this);
    }
  }

  destroy() {
    this.hide();
    
    setTimeout(() => {
      if (this.overlay && this.overlay.parentNode) {
        this.overlay.parentNode.removeChild(this.overlay);
      }
      if (this.modal && this.modal.parentNode) {
        this.modal.parentNode.removeChild(this.modal);
      }
      
      // Remove event listeners
      document.removeEventListener('keydown', this.handleKeyDown.bind(this));
    }, 200);
  }

  updateContent(content) {
    const contentEl = this.modal.querySelector('.stripe-modal-content');
    if (contentEl) {
      contentEl.innerHTML = content;
    }
  }

  updateTitle(title) {
    const titleEl = this.modal.querySelector('.stripe-modal-title');
    if (titleEl) {
      titleEl.textContent = title;
    }
  }

  // Static factory methods for common modal types
  static confirm(options) {
    return new StripeModal({
      variant: 'confirmation',
      size: 'small',
      title: options.title || 'Confirm Action',
      content: options.message || 'Are you sure?',
      actions: [
        { 
          text: options.cancelText || 'Cancel', 
          variant: 'secondary', 
          action: () => {
            if (options.onCancel) options.onCancel();
            modal.hide();
          }
        },
        { 
          text: options.confirmText || 'Confirm', 
          variant: options.destructive ? 'destructive' : 'primary',
          action: () => {
            if (options.onConfirm) options.onConfirm();
            modal.hide();
          }
        }
      ],
      ...options
    });
  }

  static alert(options) {
    return new StripeModal({
      variant: 'confirmation',
      size: 'small',
      title: options.title || 'Alert',
      content: options.message || '',
      actions: [
        { 
          text: options.buttonText || 'OK', 
          variant: 'primary', 
          action: () => {
            if (options.onOK) options.onOK();
            modal.hide();
          }
        }
      ],
      ...options
    });
  }
}

// Global reference for easy access
window.StripeModal = StripeModal;
