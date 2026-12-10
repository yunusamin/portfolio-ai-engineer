/**
 * Centralized Theme Tokens
 */
export const theme = {
  colors: {
    primary: '#2563EB',
    primaryHover: '#1D4ED8',
    indigo: '#4F46E5',
    navy: '#0B1B3A',
    sky50: '#EFF6FF',
    sky100: '#DBEAFE',
    teal: '#14B8A6',
    amber: '#F59E0B',
    heading: '#0F172A',
    body: '#475569',
    muted: '#64748B',
    slate50: '#F8FAFC',
    slate400: '#94A3B8',
    blue400: '#60A5FA',
    white: '#FFFFFF'
  },
  gradients: {
    brand: 'linear-gradient(135deg, #2563EB, #4F46E5)',
    heroBg: 'linear-gradient(180deg, #EFF6FF 0%, #FFFFFF 100%)',
    ctaBg: 'linear-gradient(135deg, #0B1B3A 0%, #2563EB 100%)'
  },
  shadows: {
    card: '0 2px 10px rgba(37, 99, 235, 0.06)',
    cardHover: '0 12px 28px rgba(37, 99, 235, 0.12)',
    button: '0 4px 14px rgba(37, 99, 235, 0.25)',
    graphCard: '0 14px 36px rgba(37, 99, 235, 0.12)'
  }
};

export const isPlaceholder = (value) =>
  typeof value === 'string' && /^\[.*\]$/.test(value.trim());
