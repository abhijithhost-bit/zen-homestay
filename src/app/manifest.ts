import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Zen Homestay Alleppey — Punnamada Lake',
    short_name: 'Zen Homestay',
    description:
      'Waterfront homestay on Punnamada Lake, Alleppey — direct lake views, complimentary speedboat pickup & authentic Kerala breakfast. Book direct with zero commission.',
    start_url: '/',
    display: 'standalone',
    background_color: '#f8fafc',
    theme_color: '#0f172a',
    icons: [
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
      {
        src: '/apple-touch-icon.png',
        sizes: '180x180',
        type: 'image/png',
      },
    ],
  };
}
