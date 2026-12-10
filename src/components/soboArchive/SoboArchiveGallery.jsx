import { soboArchiveGalleryContent } from '../../data/sobo/archiveContent';
import { GlassCard, SectionContainer, SectionHeader } from '../ui';
import SoboArchiveCTA from './SoboArchiveCTA';

/**
 * Historical Media & Certificate Artwork Gallery (#sobo-gallery).
 * Displays verified static repository templates cleanly without fabricated stock media.
 */
function SoboArchiveGallery({ id = 'sobo-gallery', surface = 'alt' }) {
  const headingId = `${id}-heading`;
  const surfaceClass = surface === 'alt' ? 'bg-[var(--sg-bg-secondary)]' : '';

  return (
    <SectionContainer
      as="section"
      id={id}
      aria-labelledby={headingId}
      className={`sg-naivisense-section ${surfaceClass}`.trim()}
    >
      <SectionHeader
        id={headingId}
        as="h2"
        eyebrow={soboArchiveGalleryContent.eyebrow}
        title={soboArchiveGalleryContent.title}
        description={soboArchiveGalleryContent.description}
        className="mb-8"
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {soboArchiveGalleryContent.artifacts.map((artifact) => (
          <GlassCard key={artifact.id} variant="standard" padding="md">
            <figure className="space-y-3">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-[var(--sg-radius-md)] border border-[var(--sg-border-subtle)] bg-[var(--sg-bg-elevated)] p-2 flex items-center justify-center">
                <img
                  src={artifact.src}
                  alt={artifact.alt}
                  loading="lazy"
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <figcaption className="space-y-1">
                <h3 className="text-[length:var(--sg-text-body-sm-size)] font-semibold text-[var(--sg-text-primary)]">
                  {artifact.title}
                </h3>
                <p className="text-[length:var(--sg-text-caption-size)] text-[var(--sg-text-secondary)]">
                  {artifact.caption}
                </p>
              </figcaption>
            </figure>
          </GlassCard>
        ))}
      </div>

      <SoboArchiveCTA />
    </SectionContainer>
  );
}

export default SoboArchiveGallery;
