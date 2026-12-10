import { GlassDivider, GlassPanel } from '../../ui';

/**
 * Connected desktop sticky left-side navigation for NaiviSense sections.
 * Stays within the two-column showcase grid between the Sangillence Navbar and Footer.
 */
function NaiviSenseSidebar({ sections, activeSectionId, onNavigate }) {
  return (
    <aside className="sg-naivisense-sidebar hidden lg:block">
      <GlassPanel variant="standard" padding="sm">
        <div className="px-2.5 pt-1 pb-2">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--sg-text-muted)]">
            NaiviSense
          </p>
          <p className="mt-0.5 text-[length:var(--sg-text-body-sm-size)] font-semibold text-[var(--sg-text-primary)]">
            On this page
          </p>
        </div>

        <GlassDivider spacing="none" className="mb-2" />

        <nav aria-label="NaiviSense sections">
          <ul className="sg-naivisense-sidebar__list">
            {sections.map((section) => {
              const isActive = section.id === activeSectionId;
              return (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={(event) => onNavigate(section.id, event)}
                    className={`sg-naivisense-sidebar__link ${
                      isActive ? 'sg-naivisense-sidebar__link--active' : ''
                    }`.trim()}
                  >
                    <span className="sg-naivisense-sidebar__indicator" aria-hidden="true" />
                    <span className="truncate">{section.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </GlassPanel>
    </aside>
  );
}

export default NaiviSenseSidebar;
