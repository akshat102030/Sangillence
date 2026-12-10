/**
 * Authoritative route path constants for the Sangillence application.
 * Existing public URLs and dynamic parameters are preserved for backward compatibility.
 */
export const ROUTE_PATHS = {
  ROOT: '/',
  HOME: '/home',

  // Corporate & Flagship Product Pages
  NAIVISENSE: '/naivisense',
  ABOUT: '/about',
  CAREERS: '/careers',
  CONTACT: '/contactUs',

  // SOBO Application & Historical Archive
  SOBO: '/sobo',
  SOBO_ARCHIVE: '/sobo/archive',
  SOBO_ACCESS: '/sobo/access',
  SOBO_SCHOOL: '/sobo/:schoolId',
  SOBO_EXAM: '/sobo/:schoolId/EXAM_PAGE',
  STUDENT_LOGIN: '/student-login',
  STUDENT_LOGIN_LEGACY: '/studentLogin',
  STUDENT_DASHBOARD: '/student-dashboard/:resultId',

  // Independent Programmes & Legacy Flows
  OLYMPIAD: '/olympiad',
  MENTORSHIP: '/mentorship',
  EXPLORA: '/explora',
  AI_HACKATHON: '/ai-hackathon',
  JEE_PREDICTOR: '/jee-trajectory-predictor',
  JEE_PREDICTOR_FORM: '/new/student',
};
