// SmartTrash Design System - Typography

export const typography = {
  // Font families
  fontFamily: {
    base: '"Inter", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "Oxygen", "Ubuntu", "Cantarell", sans-serif',
    mono: '"Courier New", monospace',
  },

  // Font sizes (mobile-first, scale for readability)
  fontSize: {
    xs: '12px',
    sm: '13px',
    base: '14px',
    lg: '16px',
    xl: '18px',
    '2xl': '20px',
    '3xl': '24px',
    '4xl': '28px',
    '5xl': '32px',
  },

  // Font weights
  fontWeight: {
    light: 300,
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },

  // Line heights
  lineHeight: {
    tight: 1.2,
    snug: 1.375,
    normal: 1.5,
    relaxed: 1.625,
    loose: 2,
  },

  // Letter spacing
  letterSpacing: {
    tight: '-0.5px',
    normal: '0px',
    wide: '0.5px',
  },

  // Text styles (pre-configured combinations)
  styles: {
    // Headings
    h1: {
      fontSize: '32px',
      fontWeight: 700,
      lineHeight: 1.2,
      letterSpacing: '-0.5px',
    },
    h2: {
      fontSize: '28px',
      fontWeight: 700,
      lineHeight: 1.2,
      letterSpacing: '-0.3px',
    },
    h3: {
      fontSize: '24px',
      fontWeight: 700,
      lineHeight: 1.2,
    },
    h4: {
      fontSize: '20px',
      fontWeight: 600,
      lineHeight: 1.3,
    },
    h5: {
      fontSize: '18px',
      fontWeight: 600,
      lineHeight: 1.375,
    },
    h6: {
      fontSize: '16px',
      fontWeight: 600,
      lineHeight: 1.5,
    },

    // Body text
    body1: {
      fontSize: '16px',
      fontWeight: 400,
      lineHeight: 1.5,
    },
    body2: {
      fontSize: '14px',
      fontWeight: 400,
      lineHeight: 1.5,
    },
    body3: {
      fontSize: '13px',
      fontWeight: 400,
      lineHeight: 1.5,
    },

    // Button text
    button: {
      fontSize: '16px',
      fontWeight: 600,
      lineHeight: 1.5,
      letterSpacing: 'normal',
    },
    buttonSmall: {
      fontSize: '14px',
      fontWeight: 600,
      lineHeight: 1.5,
    },

    // Labels
    label: {
      fontSize: '12px',
      fontWeight: 600,
      lineHeight: 1.5,
      letterSpacing: '0.5px',
      textTransform: 'uppercase',
    },
    labelSmall: {
      fontSize: '11px',
      fontWeight: 600,
      lineHeight: 1.5,
      letterSpacing: '0.5px',
      textTransform: 'uppercase',
    },

    // Captions
    caption: {
      fontSize: '12px',
      fontWeight: 400,
      lineHeight: 1.5,
    },
    captionSmall: {
      fontSize: '11px',
      fontWeight: 400,
      lineHeight: 1.5,
    },

    // Overline (for steps, badges)
    overline: {
      fontSize: '11px',
      fontWeight: 700,
      lineHeight: 1.5,
      letterSpacing: '1px',
      textTransform: 'uppercase',
    },
  },
};

// CSS-in-JS ready text style generator
export const getTextStyle = (style) => {
  return typography.styles[style] || typography.styles.body2;
};
