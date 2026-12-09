import React from 'react'
import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';

function ScrollToTop() {
 const { pathname } = useLocation();
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div>
      {/* Scroll to Top Button */}
        <button
          type="button"
          onClick={scrollToTop}
          className={`fixed z-50 bottom-8 right-8 text-[var(--sg-text-primary)] rounded-full shadow-[var(--sg-shadow-3)] transition-all transform hover:scale-110 backdrop-blur-md border border-[var(--sg-glass-elevated-border)] bg-[var(--sg-glass-elevated-bg)] cursor-pointer ${
            showScrollTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16 pointer-events-none'
          }`}
          aria-label="Scroll to top"
        >
          <div className="relative w-12 h-12 rounded-full flex items-center justify-center">
            <ArrowUp className="relative z-10 w-6 h-6 text-[var(--sg-text-primary)]" />
          </div>
        </button>
    </div>
  )
}

export default ScrollToTop
