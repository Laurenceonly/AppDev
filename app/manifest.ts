import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'StaffDesk',
    short_name: 'StaffDesk',
    description: 'Staff assignments and leave decisions.',
    start_url: '/workspace',
    display: 'standalone',
    background_color: '#fcf9ee',
    theme_color: '#3e1b0c',
    icons: [{ src: '/icon', sizes: '32x32', type: 'image/png', purpose: 'any' }, { src: '/apple-icon', sizes: '180x180', type: 'image/png', purpose: 'any' }],
  };
}
