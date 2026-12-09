import { Outlet } from 'react-router-dom';
import { Footer, Navbar } from '../components';

/**
 * Shared layout for SOBO portal, school access, and landing routes.
 * Examination routes (/sobo/:schoolId/EXAM_PAGE) deliberately remain outside this layout.
 */
function SoboLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--sg-bg-primary)] text-[var(--sg-text-primary)]">
      <Navbar />
      <main className="flex-1 min-w-0">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default SoboLayout;
