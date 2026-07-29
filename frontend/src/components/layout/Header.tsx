import { Link, NavLink } from 'react-router-dom';
import { FiBookmark, FiMap, FiMoon, FiPlusCircle, FiSun } from 'react-icons/fi';

type HeaderProps = {
  darkMode: boolean;
  onToggleTheme: () => void;
};

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 ${
    isActive
      ? 'bg-white/20 text-white shadow-sm'
      : 'text-blue-100/80 hover:bg-white/10 hover:text-white'
  }`;

export const Header = ({ darkMode, onToggleTheme }: HeaderProps) => {
  return (
    <header className="sticky top-0 z-40 print:hidden" style={{ background: 'linear-gradient(135deg, #0a223d 0%, #122d55 100%)' }}>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3 group" aria-label="TripCraft AI home">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl text-white shadow-lg transition-transform duration-200 group-hover:scale-110" style={{ background: 'linear-gradient(135deg, #ff6d38, #e65c2b)' }}>
            <FiMap aria-hidden="true" size={20} />
          </span>
          <span>
            <span className="block text-xl font-extrabold leading-tight tracking-tight text-white">
              TripCraft<span style={{ color: '#ff6d38' }}> AI</span>
            </span>
            <span className="hidden text-xs font-medium text-blue-200/70 sm:block">AI-powered travel planner</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
          <NavLink to="/" end className={navLinkClass}>
            <FiPlusCircle aria-hidden="true" />
            Plan Trip
          </NavLink>
          <NavLink to="/saved" className={navLinkClass}>
            <FiBookmark aria-hidden="true" />
            My Trips
          </NavLink>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/saved"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-all duration-200 hover:bg-white/20 hover:scale-105 md:hidden"
            aria-label="Saved trips"
          >
            <FiBookmark aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-all duration-200 hover:bg-white/20 hover:scale-105"
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {darkMode ? <FiSun aria-hidden="true" /> : <FiMoon aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  );
};
