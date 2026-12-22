import { IconProp } from '@fortawesome/fontawesome-svg-core';

export interface Social {
  label: string;
  handle: string;
  href: string;
  icon: IconProp;
}

export const CONTACT_EMAIL = 'contact@ozzygomez.com';

// Beli has no Font Awesome icon, so it uses the "utensils" icon.
export const BELI_URL = 'https://beliapp.co/profile/ozzygomez';

export const socials: Social[] = [
  {
    label: 'Strava',
    handle: 'Running log',
    href: 'https://www.strava.com/athletes/61524944',
    icon: ['fab', 'strava'],
  },
  {
    label: 'YouTube',
    handle: '@ozzygomeztv',
    href: 'https://youtube.com/ozzygomeztv',
    icon: ['fab', 'youtube'],
  },
  {
    label: 'Instagram',
    handle: '@ozvision',
    href: 'https://instagram.com/ozvision',
    icon: ['fab', 'instagram'],
  },
  {
    label: 'TikTok',
    handle: '@ozzygomez',
    href: 'https://tiktok.com/@ozzygomez',
    icon: ['fab', 'tiktok'],
  },
  {
    label: 'Beli',
    handle: '@ozzygomez',
    href: BELI_URL,
    icon: 'utensils',
  },
];
