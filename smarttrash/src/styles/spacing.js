// SmartTrash Design System - Spacing & Layout

export const spacing = {
  // Base unit: 8px
  0: '0',
  xs: '4px',
  sm: '8px',
  md: '16px',
  lg: '24px',
  xl: '32px',
  '2xl': '48px',
  '3xl': '64px',

  // Padding shortcuts
  p: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px',
  },

  // Margins
  m: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px',
  },

  // Container sizes
  container: {
    xs: '320px',
    sm: '375px', // Mobile target width (iPhone SE/6)
    md: '540px',
    lg: '720px',
    xl: '960px',
  },

  // Border radius (following Bolt/Uber style)
  radius: {
    none: '0',
    sm: '4px',
    md: '8px',
    lg: '12px',
    xl: '16px',
    full: '24px', // For bottom sheets
    circle: '999px', // For buttons and avatars
  },

  // Z-indexes
  zIndex: {
    dropdown: 1000,
    sticky: 1020,
    fixed: 1030,
    backdrop: 1040,
    modal: 1050,
    popover: 1060,
    tooltip: 1070,
  },
};

// Box shadow styles (Bolt/Uber subtle approach)
export const shadows = {
  none: 'none',
  sm: '0px 1px 2px rgba(0, 0, 0, 0.05)',
  md: '0px 2px 8px rgba(0, 0, 0, 0.1)',
  lg: '0px 4px 12px rgba(0, 0, 0, 0.15)',
  xl: '0px 8px 24px rgba(0, 0, 0, 0.2)',
  bottom: '0px -4px 12px rgba(0, 0, 0, 0.08)',
};

// Transitions
export const transitions = {
  fast: '150ms ease-in-out',
  base: '200ms ease-in-out',
  slow: '300ms ease-in-out',
};

// Breakpoints (mobile-first design)
export const breakpoints = {
  xs: '320px',
  sm: '375px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
};
