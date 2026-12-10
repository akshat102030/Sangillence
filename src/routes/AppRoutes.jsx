import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { CorporateLayout, SoboLayout } from '../layouts';
import RouteFallback from './RouteFallback';
import { ROUTE_PATHS } from './routePaths';

// Corporate & Flagship Product Pages (lazy-loaded per route)
const NaiviSensePage = lazy(() => import('../pages/NaiviSensePage'));
const SoboArchivePage = lazy(() => import('../pages/SoboArchivePage'));
const AboutPage = lazy(() => import('../pages/AboutPage'));
const CareersPage = lazy(() => import('../pages/CareersPage'));
const ContactUsPage = lazy(() => import('../pages/ContactUsPage'));
const MentorShipPage = lazy(() => import('../pages/Mentorship.page'));
const OlympiadPage = lazy(() => import('../pages/OlympiadPage'));
const NotFoundPage = lazy(() => import('../pages/NotFoundPage'));

// SOBO Application & Historical Landing
const SoboLandingPage = lazy(() => import('../pages/SoboLandingPage'));
const SoboPage = lazy(() => import('../pages/SoboPage'));
const SoboExamPage = lazy(() => import('../pages/SoboExamPage'));
const StudentLoginForm = lazy(() => import('../components/Forms/StudentLoginForm'));
const StudentDashboard = lazy(() => import('../pages/StudentDashboard'));

// Independent Programmes & Legacy Flows
const ExploraPage = lazy(() => import('../pages/Explora'));
const AiHackathonPage = lazy(() => import('../pages/AiHackathonPage'));
const MentorshipTestPage = lazy(() => import('../pages/Mentorship_test/Mentorship_test.page'));
const JeePredictionForm = lazy(() => import('../components/Forms/JeePredictionForm'));

/**
 * Centralized application router configuration.
 * Separates corporate marketing pages, SOBO portal/exam interfaces,
 * and standalone programme experiences while preserving all existing URLs.
 */
function AppRoutes() {
  return (
    <Suspense fallback={<RouteFallback />}>
      <Routes>
        {/* Entry redirects (preserved from existing landing flow) */}
        <Route
          path={ROUTE_PATHS.ROOT}
          element={<Navigate to={ROUTE_PATHS.AI_HACKATHON} replace />}
        />
        <Route
          path={ROUTE_PATHS.HOME}
          element={<Navigate to={ROUTE_PATHS.AI_HACKATHON} replace />}
        />

        {/* Shared Sangillence Corporate Layout */}
        <Route element={<CorporateLayout />}>
          <Route path={ROUTE_PATHS.ABOUT} element={<AboutPage />} />
          <Route path={ROUTE_PATHS.CAREERS} element={<CareersPage />} />
          <Route path={ROUTE_PATHS.CONTACT} element={<ContactUsPage />} />
          <Route path={ROUTE_PATHS.MENTORSHIP} element={<MentorShipPage />} />
          <Route path={ROUTE_PATHS.OLYMPIAD} element={<OlympiadPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>

        {/* Flagship Product Showcase (reuses CorporateLayout with productContext pill) */}
        <Route
          element={
            <CorporateLayout
              productContext={{
                label: 'NaiviSense',
                path: ROUTE_PATHS.NAIVISENSE,
              }}
            />
          }
        >
          <Route path={ROUTE_PATHS.NAIVISENSE} element={<NaiviSensePage />} />
        </Route>

        {/* Dedicated SOBO Historical Archive (reuses CorporateLayout; static path outranks /sobo/:schoolId) */}
        <Route
          element={
            <CorporateLayout
              productContext={{
                label: "SOBO'25 Archive",
                path: ROUTE_PATHS.SOBO_ARCHIVE,
              }}
            />
          }
        >
          <Route path={ROUTE_PATHS.SOBO_ARCHIVE} element={<SoboArchivePage />} />
        </Route>

        {/* SOBO Portal & School-Access Layout (Navbar + Footer, no corporate re-wrapping of exam UI) */}
        <Route element={<SoboLayout />}>
          <Route path={ROUTE_PATHS.SOBO} element={<SoboLandingPage />} />
          <Route path={ROUTE_PATHS.SOBO_ACCESS} element={<SoboPage />} />
          <Route path={ROUTE_PATHS.SOBO_SCHOOL} element={<SoboPage />} />
          <Route path={ROUTE_PATHS.STUDENT_LOGIN_LEGACY} element={<StudentLoginForm />} />
        </Route>

        {/* Standalone Chrome-Free Examination & Result Routes */}
        <Route path={ROUTE_PATHS.SOBO_EXAM} element={<SoboExamPage />} />
        <Route path={ROUTE_PATHS.STUDENT_LOGIN} element={<StudentLoginForm />} />
        <Route path={ROUTE_PATHS.STUDENT_DASHBOARD} element={<StudentDashboard />} />

        {/* Independent Programme & Assessment Flows */}
        <Route path={ROUTE_PATHS.EXPLORA} element={<ExploraPage />} />
        <Route path={ROUTE_PATHS.AI_HACKATHON} element={<AiHackathonPage />} />
        <Route path={ROUTE_PATHS.JEE_PREDICTOR} element={<MentorshipTestPage />} />
        <Route path={ROUTE_PATHS.JEE_PREDICTOR_FORM} element={<JeePredictionForm />} />
      </Routes>
    </Suspense>
  );
}

export default AppRoutes;
