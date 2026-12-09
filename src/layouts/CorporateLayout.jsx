import { Outlet } from 'react-router-dom';
import { Footer, Navbar } from '../components';

/**
 * Shared layout for Sangillence corporate and future flagship product pages
 * (including NaiviSense in Prompt 07+). Renders sticky Navbar, main Outlet, and Footer.
 */
function CorporateLayout({ productContext = null, navActions = null }) {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--sg-bg-primary)] text-[var(--sg-text-primary)]">
      <Navbar productContext={productContext} actions={navActions} />
      <main className="flex-1 min-w-0">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default CorporateLayout;
