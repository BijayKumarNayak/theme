/* eslint-disable @typescript-eslint/no-explicit-any */
import { useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from '../redux/store';
import { setTheme } from '../redux/themeSlice';
import { Link, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';

const Header = () => {
  const dispatch = useDispatch<AppDispatch>();
  const theme = useSelector((state: RootState) => state.theme.currentTheme);
  const isNavInHeader = theme === 'theme1' || theme === 'theme3';
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    if (window.innerWidth < 768) {
      setIsOpen(false); // Close nav on route change (for small screens)
    }
  }, [location.pathname]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b shadow">
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-bold text-cyan-500">ThemeApp</h1>
        </div>

        {/* Hamburger for small screens */}


        {/* Nav links for desktop */}
        {isNavInHeader && (
          <nav className="hidden gap-4 ml-6 md:flex">
            <Link to="/" className="hover:underline">Home</Link>
            <Link to="/about" className="hover:underline">About</Link>
            <Link to="/contact" className="hover:underline">Contact</Link>
          </nav>
        )}



        <select
          value={theme}
          onChange={(e) => dispatch(setTheme(e.target.value as any))}
          className="px-2 py-1 text-black bg-white border border-2 rounded"
        >
          <option value="theme1">Theme 1</option>
          <option value="theme2">Theme 2</option>
          <option value="theme3">Theme 3</option>
        </select>
        {isNavInHeader && (
          <button
            className="text-2xl md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            ☰
          </button>
        )}
      </div>

      {/* Nav links for small screens (dropdown) */}
      {isNavInHeader && isOpen && (
        <nav className="flex flex-col items-start gap-2 px-4 pb-4 md:hidden">
          <Link to="/" className="hover:underline">Home</Link>
          <Link to="/about" className="hover:underline">About</Link>
          <Link to="/contact" className="hover:underline">Contact</Link>
        </nav>
      )}
    </header>
  );
};

export default Header;
