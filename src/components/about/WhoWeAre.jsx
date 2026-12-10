import { whoWeAreContent } from '../../data/company/aboutContent';
import { GlassCard, GlassPanel, SectionContainer, SectionHeader } from '../ui';

/**
 * Who We Are section preserving Sangillence's "Sangat से Intelligence है"
 * philosophy alongside verified collaborative learning photography.
 */
function WhoWeAre({ id = 'who-we-are', surface = 'alt' }) {
  const headingId = `${id}-heading`;
  const surfaceClass = surface === 'alt' ? 'bg-[var(--sg-bg-secondary)]' : '';

  return (
    <SectionContainer
      as="section"
      id={id}
      aria-labelledby={headingId}
      className={`sg-naivisense-section ${surfaceClass}`.trim()}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Company Story */}
        <div className="lg:col-span-6 space-y-5">
          <SectionHeader
            id={headingId}
            as="h2"
            eyebrow={whoWeAreContent.eyebrow}
            title={whoWeAreContent.title}
            className="!mb-0"
          />

          <GlassPanel variant="standard" padding="lg">
            <div className="space-y-4">
              <p className="inline-flex px-3 py-1 rounded-[var(--sg-radius-pill)] bg-[var(--sg-brand-tint)] border border-[var(--sg-border-subtle)] text-[length:var(--sg-text-body-sm-size)] font-semibold text-[var(--sg-accent-blue)]">
                {whoWeAreContent.beliefPhrase}
              </p>

              {whoWeAreContent.paragraphs.map((text, index) => (
                <p
                  key={index}
                  className="text-[length:var(--sg-text-body-size)] leading-[var(--sg-leading-body)] text-[var(--sg-text-secondary)]"
                >
                  {text}
                </p>
              ))}
            </div>
          </GlassPanel>
        </div>

        {/* Verified Repository Photographs */}
        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {whoWeAreContent.media.map((photo) => (
            <GlassCard key={photo.id} variant="standard" padding="sm">
              <figure className="space-y-2.5">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-[var(--sg-radius-md)] border border-[var(--sg-border-subtle)] bg-[var(--sg-bg-elevated)]">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    onError={(event) => {
                      event.currentTarget.onerror = null;
                      event.currentTarget.src = '/assets/placeholder.png';
                    }}
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="px-1 text-[length:var(--sg-text-caption-size)] text-[var(--sg-text-secondary)]">
                  {photo.caption}
                </figcaption>
              </figure>
            </GlassCard>
          ))}
        </div>
      </div>
    </SectionContainer>
  );
}

export default WhoWeAre;
