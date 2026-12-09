import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Compass, Home } from 'lucide-react';
import {
  GlassButton,
  GlassDivider,
  GlassPanel,
  SectionContainer,
  SectionHeader,
} from '../components/ui';
import { ROUTE_PATHS } from '../routes/routePaths';

function NotFoundPage() {
  const navigate = useNavigate();

  useEffect(() => {
    document.title = 'Page Not Found | Sangillence';
  }, []);

  return (
    <SectionContainer width="narrow" padding="lg">
      <GlassPanel variant="elevated" padding="xl" elevated className="text-center">
        <SectionHeader
          as="h1"
          alignment="center"
          eyebrow="404 — Route Not Found"
          title="We couldn't find that page"
          description="The URL you requested does not match an active Sangillence page. You can return to the previous view or explore one of the destinations below."
        />

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            to={ROUTE_PATHS.ROOT}
            className="sg-btn sg-btn--primary sg-btn--medium"
          >
            <span className="sg-btn__icon" aria-hidden="true">
              <Home size={16} />
            </span>
            <span>Go to Home</span>
          </Link>

          <Link
            to={ROUTE_PATHS.SOBO}
            className="sg-btn sg-btn--secondary sg-btn--medium"
          >
            <span className="sg-btn__icon" aria-hidden="true">
              <Compass size={16} />
            </span>
            <span>Visit SOBO</span>
          </Link>

          <GlassButton
            variant="outline"
            size="medium"
            leftIcon={<ArrowLeft size={16} />}
            onClick={() => navigate(-1)}
          >
            Go Back
          </GlassButton>
        </div>

        <GlassDivider spacing="lg" />

        <nav aria-label="Helpful destinations" className="flex flex-wrap justify-center gap-4 text-[length:var(--sg-text-body-sm-size)]">
          <Link to={ROUTE_PATHS.ABOUT} className="text-[var(--sg-text-link)] hover:text-[var(--sg-text-link-hover)] underline-offset-4 hover:underline">
            About Sangillence
          </Link>
          <Link to={ROUTE_PATHS.CAREERS} className="text-[var(--sg-text-link)] hover:text-[var(--sg-text-link-hover)] underline-offset-4 hover:underline">
            Careers
          </Link>
          <Link to={ROUTE_PATHS.CONTACT} className="text-[var(--sg-text-link)] hover:text-[var(--sg-text-link-hover)] underline-offset-4 hover:underline">
            Contact Us
          </Link>
          <Link to={ROUTE_PATHS.STUDENT_LOGIN} className="text-[var(--sg-text-link)] hover:text-[var(--sg-text-link-hover)] underline-offset-4 hover:underline">
            Student Results
          </Link>
        </nav>
      </GlassPanel>
    </SectionContainer>
  );
}

export default NotFoundPage;
