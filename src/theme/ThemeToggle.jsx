import { Moon, Sun } from 'lucide-react';
import { useTheme } from './useTheme';

function ThemeToggle({ showLabel = false, className = '' }) {
  const { theme, isDark, toggleTheme } = useTheme();
  const nextLabel = isDark ? 'Switch to light mode' : 'Switch to dark mode';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={nextLabel}
      aria-pressed={isDark}
      title={nextLabel}
      className={`inline-flex items-center justify-center gap-2 rounded-[var(--sg-radius-pill)] border border-[var(--sg-border-glass)] bg-[var(--sg-glass-subtle-bg)] px-3 py-2 text-[var(--sg-text-primary)] shadow-[var(--sg-shadow-1)] backdrop-blur-md transition-[var(--sg-transition-button)] hover:border-[var(--sg-border-strong)] hover:bg-[var(--sg-bg-glass-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sg-border-focus)] cursor-pointer select-none ${className}`}
    >
      <span className="relative flex h-4 w-4 items-center justify-center" aria-hidden="true">
        {isDark ? (
          <Sun className="h-4 w-4 text-[var(--sg-accent-blue)] transition-transform duration-200" />
        ) : (
          <Moon className="h-4 w-4 text-[var(--sg-brand-primary)] transition-transform duration-200" />
        )}
      </span>
      {showLabel && (
        <span className="text-[length:var(--sg-text-nav-size)] font-medium leading-none">
          {isDark ? 'Light' : 'Dark'}
        </span>
      )}
      <span className="sr-only">Current theme: {theme}</span>
    </button>
  );
}

export default ThemeToggle;
