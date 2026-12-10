import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from './scrollUtils';

/**
 * Compact sticky horizontal navigation strip for mobile and tablet viewports (< 1024px).
 * Sits directly beneath the sticky Sangillence Navbar without hiding content or causing horizontal overflow.
 */
function NaiviSenseMobileNav({ sections, activeSectionId, onNavigate }) {
  const listRef = useRef(null);
  const itemRefs = useRef(new Map());

  useEffect(() => {
    const container = listRef.current;
    const activeLink = itemRefs.current.get(activeSectionId);
    if (!container || !activeLink) return;

    const targetLeft =
      activeLink.offsetLeft -
      container.clientWidth / 2 +
      activeLink.clientWidth / 2;

    container.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  }, [activeSectionId]);

  return (
    <div className="sg-naivisense-mobile-nav lg:hidden">
      <nav aria-label="NaiviSense sections" className="sg-naivisense-mobile-nav__inner">
        <ul ref={listRef} className="sg-naivisense-mobile-nav__list">
          {sections.map((section) => {
            const isActive = section.id === activeSectionId;
            return (
              <li key={section.id} className="shrink-0">
                <a
                  ref={(node) => {
                    if (node) {
                      itemRefs.current.set(section.id, node);
                    } else {
                      itemRefs.current.delete(section.id);
                    }
                  }}
                  href={`#${section.id}`}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={(event) => onNavigate(section.id, event)}
                  className={`sg-naivisense-mobile-nav__link ${
                    isActive ? 'sg-naivisense-mobile-nav__link--active' : ''
                  }`.trim()}
                >
                  {section.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}

export default NaiviSenseMobileNav;
