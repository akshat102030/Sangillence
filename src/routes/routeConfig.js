import { ROUTE_PATHS } from './routePaths';

/**
 * Structured route inventory metadata used to document and organize
 * corporate, SOBO, and independent programme route groups.
 */
export const routeGroups = {
  corporate: {
    layout: 'CorporateLayout',
    routes: [
      { id: 'naivisense', path: ROUTE_PATHS.NAIVISENSE, title: 'NaiviSense by Sangillence' },
      { id: 'sobo-archive', path: ROUTE_PATHS.SOBO_ARCHIVE, title: "SOBO'25 Archive" },
      { id: 'about', path: ROUTE_PATHS.ABOUT, title: 'About Sangillence' },
      { id: 'careers', path: ROUTE_PATHS.CAREERS, title: 'Careers' },
      { id: 'contact', path: ROUTE_PATHS.CONTACT, title: 'Contact Us' },
      { id: 'mentorship', path: ROUTE_PATHS.MENTORSHIP, title: 'Mentorship' },
      { id: 'olympiad', path: ROUTE_PATHS.OLYMPIAD, title: 'Olympiad Champions' },
    ],
  },
  sobo: {
    layout: 'SoboLayout',
    routes: [
      { id: 'sobo-landing', path: ROUTE_PATHS.SOBO, title: 'SOBO' },
      { id: 'sobo-access', path: ROUTE_PATHS.SOBO_ACCESS, title: 'SOBO Access' },
      { id: 'sobo-school', path: ROUTE_PATHS.SOBO_SCHOOL, title: 'School SOBO Access' },
      { id: 'student-login-legacy', path: ROUTE_PATHS.STUDENT_LOGIN_LEGACY, title: 'Student Result Login' },
    ],
  },
  soboStandalone: {
    layout: 'none',
    routes: [
      { id: 'sobo-exam', path: ROUTE_PATHS.SOBO_EXAM, title: 'SOBO Examination' },
      { id: 'student-login', path: ROUTE_PATHS.STUDENT_LOGIN, title: 'Student Result Login' },
      { id: 'student-dashboard', path: ROUTE_PATHS.STUDENT_DASHBOARD, title: 'Student Cognitive Dashboard' },
    ],
  },
  programmes: {
    layout: 'page-owned',
    routes: [
      { id: 'explora', path: ROUTE_PATHS.EXPLORA, title: 'ExplorA' },
      { id: 'ai-hackathon', path: ROUTE_PATHS.AI_HACKATHON, title: 'AI Synergy Hackathon 2026' },
      { id: 'jee-predictor', path: ROUTE_PATHS.JEE_PREDICTOR, title: 'JEE Trajectory Predictor' },
      { id: 'jee-predictor-form', path: ROUTE_PATHS.JEE_PREDICTOR_FORM, title: 'JEE Prediction Form' },
    ],
  },
};

// Routes where scroll position should not be forcefully reset on search/param changes
export const PRESERVE_SCROLL_PATTERNS = [
  /^\/sobo\/[^/]+\/EXAM_PAGE$/,
  /^\/jee-trajectory-predictor$/,
  /^\/student-dashboard\/[^/]+$/,
];
