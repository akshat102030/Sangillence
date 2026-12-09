/**
 * Authoritative navigation configuration shared by desktop and mobile menus.
 * All paths are validated against routes defined in src/App.jsx.
 *
 * Future NaiviSense integration (Prompt 07+):
 * Add { id: 'naivisense', label: 'NaiviSense', path: '/naivisense', end: false }
 * once the /naivisense route is registered.
 */
export const navigationItems = [
  { id: 'sobo', label: 'SOBO', path: '/sobo', end: false },
  { id: 'mentorship', label: 'Mentorship', path: '/mentorship', end: false },
  { id: 'olympiad', label: 'Olympiad', path: '/olympiad', end: false },
  { id: 'about', label: 'About', path: '/about', end: false },
  { id: 'careers', label: 'Careers', path: '/careers', end: false },
  { id: 'contact', label: 'Contact', path: '/contactUs', end: false },
];

export const brandConfig = {
  name: 'Sangillence',
  homePath: '/',
  logoAlt: 'Sangillence logo',
};
