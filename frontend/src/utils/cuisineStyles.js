const CUISINE_PALETTES = {
  Indian: {
    bar: 'linear-gradient(90deg, #D97706 0%, #EA580C 100%)',
    softBg: 'rgba(217, 119, 6, 0.12)',
    text: '#9A3412',
    avatarBg: '#FFF7ED',
  },
  Italian: {
    bar: 'linear-gradient(90deg, #DC2626 0%, #16A34A 100%)',
    softBg: 'rgba(220, 38, 38, 0.10)',
    text: '#991B1B',
    avatarBg: '#FEF2F2',
  },
  Japanese: {
    bar: 'linear-gradient(90deg, #334155 0%, #BE123C 100%)',
    softBg: 'rgba(190, 18, 60, 0.10)',
    text: '#9F1239',
    avatarBg: '#FFF1F2',
  },
  Mexican: {
    bar: 'linear-gradient(90deg, #059669 0%, #D97706 100%)',
    softBg: 'rgba(5, 150, 105, 0.12)',
    text: '#065F46',
    avatarBg: '#ECFDF5',
  },
  Mediterranean: {
    bar: 'linear-gradient(90deg, #0284C7 0%, #0D9488 100%)',
    softBg: 'rgba(2, 132, 199, 0.11)',
    text: '#075985',
    avatarBg: '#F0F9FF',
  },
  Chinese: {
    bar: 'linear-gradient(90deg, #B91C1C 0%, #CA8A04 100%)',
    softBg: 'rgba(185, 28, 28, 0.10)',
    text: '#991B1B',
    avatarBg: '#FEF2F2',
  },
  Thai: {
    bar: 'linear-gradient(90deg, #7C3AED 0%, #059669 100%)',
    softBg: 'rgba(124, 58, 237, 0.10)',
    text: '#5B21B6',
    avatarBg: '#F5F3FF',
  },
  American: {
    bar: 'linear-gradient(90deg, #1D4ED8 0%, #B45309 100%)',
    softBg: 'rgba(29, 78, 216, 0.10)',
    text: '#1E40AF',
    avatarBg: '#EFF6FF',
  },
  French: {
    bar: 'linear-gradient(90deg, #4338CA 0%, #64748B 100%)',
    softBg: 'rgba(67, 56, 202, 0.10)',
    text: '#3730A3',
    avatarBg: '#EEF2FF',
  },
  'Cafe & Bakery': {
    bar: 'linear-gradient(90deg, #78350F 0%, #D97706 100%)',
    softBg: 'rgba(120, 53, 15, 0.11)',
    text: '#78350F',
    avatarBg: '#FFFBEB',
  },
};

const DEFAULT_PALETTE = {
  bar: 'linear-gradient(90deg, #B45309 0%, #1E293B 100%)',
  softBg: 'rgba(180, 83, 9, 0.10)',
  text: '#92400E',
  avatarBg: '#FFFBEB',
};

export const getCuisinePalette = (cuisine) => CUISINE_PALETTES[cuisine] || DEFAULT_PALETTE;

export const getInitials = (name = '') => {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return 'R';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0]}${words[1][0]}`.toUpperCase();
};

export const formatUpdatedDate = (dateValue) => {
  if (!dateValue) return '';
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

export const getTelHref = (contact = '') => `tel:${contact.replace(/[^0-9+]/g, '')}`;
