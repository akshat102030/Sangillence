import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NavLink, Link } from 'react-router-dom';
import sangillenceLogo from './../../../assets/sangillenceLogo.png';
import { ThemeToggle } from '../../theme';

const Navbar = () => {
   const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="mb-4">
      <header className="relative font-family-givonic-bold z-50 pt-3 bg-[var(--sg-glass-nav-bg)] border-b border-[var(--sg-glass-nav-border)] backdrop-blur-md transition-[var(--sg-transition-nav)]">
        <div className="flex justify-between h-16 items-center px-4 sm:px-6 md:px-16">
          {/* Logo */}
          <Link to={"/"} className='flex items-center space-x-2'>
          <div className="h-16 w-12 lg:w-16 rounded-lg flex items-center justify-center">
              <img src={sangillenceLogo} alt="Sangillence logo" className="h-full w-full object-contain" />
          </div>
              <span className="text-4xl font-family-givonic-bold tracking-wide text-[var(--sg-text-primary)] font-bold">Sangillence</span>
          </Link>
          

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-3">
            <nav className="flex space-x-2 text-[var(--sg-text-secondary)] font-medium">
                <NavLink to="/ai-hackathon" className={({isActive}) => `${isActive? "text-[var(--sg-text-on-dark)] bg-[var(--sg-brand-primary)]":"bg-transparent text-[var(--sg-text-secondary)]"} hover:text-[var(--sg-text-on-dark)] hover:bg-[var(--sg-brand-primary)] rounded-4xl px-3 py-2 transition-colors`}>
                 HOME
                </NavLink>
                <NavLink to="/explora" className={({isActive}) => `${isActive? "text-[var(--sg-text-on-dark)] bg-[var(--sg-brand-primary)]":"bg-transparent text-[var(--sg-text-secondary)]"} hover:text-[var(--sg-text-on-dark)] hover:bg-[var(--sg-brand-primary)] rounded-4xl px-3 py-2 transition-colors`}>
                  EXPLORA
                </NavLink>
                <NavLink to="/sobo" className={({isActive}) => `${isActive? "text-[var(--sg-text-on-dark)] bg-[var(--sg-brand-primary)]":"bg-transparent text-[var(--sg-text-secondary)]"} hover:text-[var(--sg-text-on-dark)] hover:bg-[var(--sg-brand-primary)] rounded-4xl px-3 py-2 transition-colors`}>
                    SOBO
                </NavLink>
                {/* <NavLink to="/mentorship" className={({isActive}) => `${isActive? "text-white bg-[#1e3366]":"bg-transparent text-gray-700"} rounded-4xl px-3 py-2 hover:text-white hover:bg-[#1e3366] transition-colors`}>
                    Mentorship
                </NavLink>
                <NavLink to="/olympiad" className={({isActive}) => `${isActive? "text-white bg-[#1e3366]":"bg-transparent text-gray-700"} rounded-4xl px-3 py-2 hover:text-white hover:bg-[#1e3366] transition-colors`}>
                    Olympiad
                </NavLink> */}
                <NavLink to="/contactUs" className={({isActive}) => `${isActive? "text-[var(--sg-text-on-dark)] bg-[var(--sg-brand-primary)]":"bg-transparent text-[var(--sg-text-secondary)]"} rounded-4xl px-3 py-2 hover:text-[var(--sg-text-on-dark)] hover:bg-[var(--sg-brand-primary)] transition-colors`}>
                    Contact
                </NavLink>
                <NavLink to="/careers" className={({isActive}) => `${isActive? "text-[var(--sg-text-on-dark)] bg-[var(--sg-brand-primary)]":"bg-transparent text-[var(--sg-text-secondary)]"} rounded-4xl px-3 py-2 hover:text-[var(--sg-text-on-dark)] hover:bg-[var(--sg-brand-primary)] transition-colors`}>
                    Careers
                </NavLink>
                <NavLink to="/about" className={({isActive}) => `${isActive? "text-[var(--sg-text-on-dark)] bg-[var(--sg-brand-primary)]":"bg-transparent text-[var(--sg-text-secondary)]"} rounded-4xl px-3 py-2 hover:text-[var(--sg-text-on-dark)] hover:bg-[var(--sg-brand-primary)] transition-colors`}>
                    About
                </NavLink>
                
            </nav>
            <ThemeToggle />
          </div>

          {/* Mobile Controls */}
          <div className="md:hidden flex items-center gap-2">
            <ThemeToggle />
            <button 
              type="button"
              onClick={toggleMenu}
              aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMenuOpen}
              className="p-2 rounded-lg text-[var(--sg-text-primary)] hover:bg-[var(--sg-brand-tint)] transition-colors cursor-pointer"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      
        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-20 left-0 right-0 z-50 border-t-0 border-2 rounded-b-2xl border-[var(--sg-glass-strong-border)] bg-[var(--sg-glass-strong-bg)] backdrop-blur-md shadow-[var(--sg-shadow-3)]">
            <nav className="flex flex-col space-y-1 p-4">
              <NavLink to="/home" className={({isActive}) => `${isActive?'bg-[var(--sg-brand-primary)] text-[var(--sg-text-on-dark)]':'bg-transparent text-[var(--sg-text-primary)]'} hover:bg-[var(--sg-brand-primary)] hover:text-[var(--sg-text-on-dark)] rounded-2xl px-4 py-2 font-medium transition-colors`}>
              Home
              </NavLink>
              <NavLink to="/sobo" className={({isActive}) => `${isActive?'bg-[var(--sg-brand-primary)] text-[var(--sg-text-on-dark)]':'bg-transparent text-[var(--sg-text-primary)]'} hover:bg-[var(--sg-brand-primary)] hover:text-[var(--sg-text-on-dark)] rounded-2xl px-4 py-2 font-medium transition-colors`}>
              SOBO
              </NavLink>
              <NavLink to="/mentorship" className={({isActive}) => `${isActive?'bg-[var(--sg-brand-primary)] text-[var(--sg-text-on-dark)]':'bg-transparent text-[var(--sg-text-primary)]'} hover:bg-[var(--sg-brand-primary)] hover:text-[var(--sg-text-on-dark)] rounded-2xl px-4 py-2 font-medium transition-colors`}>
              Mentorship
              </NavLink>
              <NavLink to="/olympiad" className={({isActive}) => `${isActive?'bg-[var(--sg-brand-primary)] text-[var(--sg-text-on-dark)]':'bg-transparent text-[var(--sg-text-primary)]'} hover:bg-[var(--sg-brand-primary)] hover:text-[var(--sg-text-on-dark)] rounded-2xl px-4 py-2 font-medium transition-colors`}>
              Olympiad
              </NavLink>
              <NavLink to="/contactUs" className={({isActive}) => `${isActive?'bg-[var(--sg-brand-primary)] text-[var(--sg-text-on-dark)]':'bg-transparent text-[var(--sg-text-primary)]'} hover:bg-[var(--sg-brand-primary)] hover:text-[var(--sg-text-on-dark)] rounded-2xl px-4 py-2 font-medium transition-colors`}>
              Contact
              </NavLink>
              <NavLink to="/careers" className={({isActive}) => `${isActive?'bg-[var(--sg-brand-primary)] text-[var(--sg-text-on-dark)]':'bg-transparent text-[var(--sg-text-primary)]'} hover:bg-[var(--sg-brand-primary)] hover:text-[var(--sg-text-on-dark)] rounded-2xl px-4 py-2 font-medium transition-colors`}>
              Careers
              </NavLink>
              <NavLink to="/about" className={({isActive}) => `${isActive?'bg-[var(--sg-brand-primary)] text-[var(--sg-text-on-dark)]':'bg-transparent text-[var(--sg-text-primary)]'} hover:bg-[var(--sg-brand-primary)] hover:text-[var(--sg-text-on-dark)] rounded-2xl px-4 py-2 font-medium transition-colors`}>
              About
              </NavLink>
            </nav>
          </div>
        )}
      </header>

    </nav>
  );
};

export default Navbar;
