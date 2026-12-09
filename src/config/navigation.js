import { ROUTE_PATHS } from '../routes/routePaths';

/**
 * Authoritative navigation configuration shared by desktop and mobile menus.
 * All paths reference verified destinations from ROUTE_PATHS.
 */
export const navigationItems = [
  { id: 'naivisense', label: 'NaiviSense', path: ROUTE_PATHS.NAIVISENSE, end: false },
  { id: 'sobo', label: 'SOBO', path: ROUTE_PATHS.SOBO, end: false },
  { id: 'mentorship', label: 'Mentorship', path: ROUTE_PATHS.MENTORSHIP, end: false },
  { id: 'olympiad', label: 'Olympiad', path: ROUTE_PATHS.OLYMPIAD, end: false },
  { id: 'about', label: 'About', path: ROUTE_PATHS.ABOUT, end: false },
  { id: 'careers', label: 'Careers', path: ROUTE_PATHS.CAREERS, end: false },
  { id: 'contact', label: 'Contact', path: ROUTE_PATHS.CONTACT, end: false },
];

export const brandConfig = {
  name: 'Sangillence',
  homePath: ROUTE_PATHS.ROOT,
  logoAlt: 'Sangillence logo',
};
