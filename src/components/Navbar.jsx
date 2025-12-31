import React, { useState } from 'react';
import { AppView } from '../types'; // make sure AppView is available in JS or replace with strings/enums

export const Navbar = ({ onNavigate, currentView }) => {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (view) => {
    onNavigate(view);
    setMobileMenuOpen(false); // close mobile menu on click
  };

  const linkClasses = (view) =>
    `font-medium ${
      currentView === view ? 'text-emerald-900' : 'text-emerald-800 hover:text-emerald-600'
    }`;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-emerald-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <div
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => handleNavClick(AppView.LANDING)}
          >
            <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-200">
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                />
              </svg>
            </div>
            <span className="text-xl font-bold text-emerald-900 tracking-tight">
              KrushiMithra AI
            </span>
          </div>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className={linkClasses(AppView.FEATURES)}>
              Features
            </a>
            <a href="#schemes" className={linkClasses(AppView.SCHEMES)}>
              Schemes
            </a>
            <button
              onClick={() => handleNavClick(AppView.LOGIN)}
              className="px-5 py-2 rounded-full bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition shadow-md shadow-emerald-100"
            >
              Sign In
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-emerald-800"
              aria-label="Toggle mobile menu"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {isMobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16m-7 6h7"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white shadow-md flex flex-col items-center gap-4 py-4">
          <a
            href="#features"
            className={linkClasses(AppView.FEATURES)}
            onClick={() => handleNavClick(AppView.FEATURES)}
          >
            Features
          </a>
          <a
            href="#schemes"
            className={linkClasses(AppView.SCHEMES)}
            onClick={() => handleNavClick(AppView.SCHEMES)}
          >
            Schemes
          </a>
          <button
            onClick={() => handleNavClick(AppView.LOGIN)}
            className="px-5 py-2 rounded-full bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition shadow-md shadow-emerald-100"
          >
            Sign In
          </button>
        </div>
      )}
    </nav>
  );
};
// At the bottom
export default Navbar;
