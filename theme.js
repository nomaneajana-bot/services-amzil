/* Services Amzil — locked Tailwind theme. See DESIGN.md.
   Scales are replaced, not extended, so off-system values do not exist. */
tailwind.config = {
  theme: {
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      white: '#FFFFFF',
      paper: 'var(--paper)',
      surface: 'var(--surface)',
      well: 'var(--well)',
      line: 'var(--line)',
      ink: 'var(--ink)',
      'ink-2': 'var(--ink-2)',
      'ink-3': 'var(--ink-3)',
      accent: 'var(--accent)',
      'accent-soft': 'var(--accent-soft)',
      ok: 'var(--ok)',
      'ok-soft': 'var(--ok-soft)',
      warn: 'var(--warn)',
      'warn-soft': 'var(--warn-soft)',
      danger: 'var(--danger)',
      'danger-soft': 'var(--danger-soft)'
    },
    fontFamily: {
      sans: ['"Plus Jakarta Sans"', '-apple-system', 'BlinkMacSystemFont', 'system-ui', 'sans-serif']
    },
    fontSize: {
      label: ['11px', { lineHeight: '16px', letterSpacing: '0.08em' }],
      caption: ['12px', { lineHeight: '16px' }],
      small: ['13px', { lineHeight: '18px' }],
      body: ['14px', { lineHeight: '20px' }],
      head: ['16px', { lineHeight: '22px', letterSpacing: '-0.01em' }],
      title: ['22px', { lineHeight: '28px', letterSpacing: '-0.015em' }],
      display: ['32px', { lineHeight: '36px', letterSpacing: '-0.025em' }]
    },
    borderRadius: {
      none: '0',
      sm: '8px',
      DEFAULT: '12px',
      md: '12px',
      lg: '16px',
      full: '9999px'
    },
    extend: {
      borderColor: { DEFAULT: 'var(--line)' },
      transitionTimingFunction: { DEFAULT: 'cubic-bezier(0.2, 0, 0, 1)' },
      transitionDuration: { DEFAULT: '200ms' }
    }
  }
};
