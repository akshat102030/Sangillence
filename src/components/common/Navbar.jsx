import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import sangillenceLogo from '../../../assets/sangillenceLogo.png';
import { brandConfig, navigationItems } from '../../config/navigation';
import { ThemeToggle } from '../../theme';
import { GlassDivider, GlassIconButton } from '../ui';

/**
 * Shared sticky Sangillence global navigation bar.
 * Consumes centralized navigationItems for desktop/mobile parity and supports
 * optional productContext and actions slots for integrated products (e.g. NaiviSense).
 */
function Navbar({
  items = navigationItems,
  productContext = null,
  actions = null,
  className = '',
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const headerRef = useRef(null);
  const menuButtonRef = useRef(null);

  const closeMenu = useCallback(() => {
    setIsMenuOpen(false);
  }, []);

  const toggleMenu = useCallback(() => {
    setIsMenuOpen((prev) => !prev);
  }, []);

  // Close mobile drawer automatically on route navigation
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  // Handle Escape, outside clicks, and body scroll lock while mobile drawer is open
  useEffect(() => {
    if (!isMenuOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const handlePointerDown = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown, { passive: true });

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
    };
  }, [isMenuOpen]);

  return (
    <header ref={headerRef} className={`sg-navbar ${className}`.trim()}>
      <div className="sg-navbar__inner">
        {/* Sangillence Brand & Optional Product Context */}
        <div className="sg-navbar__brand-group">
          <Link
            to={brandConfig.homePath}
            className="sg-navbar__brand"
            aria-label={`${brandConfig.name} home`}
            onClick={closeMenu}
          >
            <img
              src={sangillenceLogo}
              alt=""
              width={42}
              height={42}
              loading="eager"
              decoding="async"
              className="sg-navbar__logo"
            />
            <span className="sg-navbar__wordmark">{brandConfig.name}</span>
          </Link>

          {productContext?.label && (
            <>
              <GlassDivider
                orientation="vertical"
                variant="standard"
                spacing="sm"
                className="hidden sm:block lg:hidden xl:block"
              />
              {productContext.path ? (
                <Link
                  to={productContext.path}
                  className="sg-navbar__product-pill hidden sm:inline-flex lg:hidden xl:inline-flex"
                  onClick={closeMenu}
                >
                  {productContext.label}
                </Link>
              ) : (
                <span className="sg-navbar__product-pill hidden sm:inline-flex lg:hidden xl:inline-flex">
                  {productContext.label}
                </span>
              )}
            </>
          )}
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-3">
          <nav aria-label="Primary navigation">
            <ul className="sg-navbar__list">
              {items.map((item) => (
                <li key={item.id || item.path}>
                  <NavLink
                    to={item.path}
                    end={item.end ?? false}
                    className={({ isActive }) =>
                      `sg-navbar__link ${isActive ? 'sg-navbar__link--active' : ''}`.trim()
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          {actions && <div className="flex items-center gap-2">{actions}</div>}
          <ThemeToggle />
        </div>

        {/* Mobile / Tablet Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <GlassIconButton
            ref={menuButtonRef}
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
            aria-controls="sg-mobile-nav"
            variant="standard"
            size="medium"
            shape="rounded"
            onClick={toggleMenu}
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </GlassIconButton>
        </div>
      </div>

      {/* Mobile / Tablet Overlay & Menu Drawer */}
      {isMenuOpen && (
        <>
          <div
            className="sg-navbar__mobile-backdrop lg:hidden"
            aria-hidden="true"
            onClick={closeMenu}
          />
          <div id="sg-mobile-nav" className="sg-navbar__mobile-drawer lg:hidden">
            <nav aria-label="Mobile navigation">
              <ul className="sg-navbar__mobile-list">
                {items.map((item) => (
                  <li key={item.id || item.path}>
                    <NavLink
                      to={item.path}
                      end={item.end ?? false}
                      onClick={closeMenu}
                      className={({ isActive }) =>
                        `sg-navbar__mobile-link ${isActive ? 'sg-navbar__mobile-link--active' : ''}`.trim()
                      }
                    >
                      <span>{item.label}</span>
                    </NavLink>
                  </li>
                ))}
                {actions && (
                  <li className="pt-2 border-t border-[var(--sg-border-subtle)] mt-2">
                    {actions}
                  </li>
                )}
              </ul>
            </nav>
          </div>
        </>
      )}
    </header>
  );
}

export default Navbar;
