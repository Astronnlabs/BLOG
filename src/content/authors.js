/**
 * Blog Author Definitions
 * ─────────────────────────────────────────
 * CMS-READY: Replace with database/API when admin panel is built.
 */

export const AUTHORS = [
  {
    id: 'astron-labs',
    name: 'Astron Labs',
    role: 'Technology & Strategy Team',
    avatar: '/astron-labs-logo.png',
    bio: 'Astron Labs is an AI-powered software engineering studio empowering modern businesses with precision technology solutions.',
    website: 'https://astronlabs.com',
  },
];

export function getAuthorById(id) {
  return AUTHORS.find(a => a.id === id);
}
