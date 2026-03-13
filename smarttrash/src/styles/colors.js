// SmartTrash Design System - Colors (Bolt/Uber inspired)

export const colors = {
  // Primary Colors
  primary: '#32B34A', // Bolt Green - trust, cleanliness, environment
  primaryLight: '#4CAF50',
  primaryDark: '#1B8C3E',

  // Secondary Colors
  secondary: '#1E3A8A', // Deep Blue - Uber Black alternative
  secondaryLight: '#3B5998',
  secondaryDark: '#0F1F47',

  // Status Colors
  success: '#32B34A', // Same as primary
  warning: '#FFD600', // Yango Yellow
  error: '#EF4444', // Red
  info: '#3B82F6', // Blue info

  // Neutrals
  white: '#FFFFFF',
  darkGray: '#1F2937', // Primary text
  mediumGray: '#6B7280', // Secondary text
  lightGray: '#F5F5F5', // Cards & backgrounds
  lightGrayAlt: '#E5E7EB', // Borders
  darkestGray: '#111827', // Darkest text

  // Specific use cases
  background: '#FFFFFF',
  cardBackground: '#F5F5F5',
  borderColor: '#E5E7EB',
  disabled: '#D1D5DB',
  placeholder: '#9CA3AF',

  // Overlay & transparency
  overlayLight: 'rgba(0, 0, 0, 0.3)',
  overlayMedium: 'rgba(0, 0, 0, 0.5)',
  overlayDark: 'rgba(0, 0, 0, 0.7)',
};

// Semantic color mappings
export const semanticColors = {
  button: {
    primary: colors.primary,
    primaryHover: colors.primaryDark,
    primaryActive: colors.primaryDark,
    secondary: colors.darkGray,
    secondaryHover: colors.mediumGray,
    disabled: colors.disabled,
    disabledText: colors.placeholder,
  },
  text: {
    primary: colors.darkGray,
    secondary: colors.mediumGray,
    tertiary: colors.placeholder,
    inverse: colors.white,
    success: colors.success,
    error: colors.error,
    warning: colors.warning,
  },
  background: {
    primary: colors.white,
    secondary: colors.lightGray,
    overlay: colors.overlayMedium,
  },
  border: {
    light: colors.lightGrayAlt,
    medium: colors.mediumGray,
    dark: colors.darkGray,
  },
  status: {
    pending: colors.warning,
    active: colors.primary,
    completed: colors.success,
    error: colors.error,
    disabled: colors.disabled,
  },
};
