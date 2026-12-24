import * as React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { GoHome, GoPlusCircle } from 'react-icons/go';
import { MENU } from '../../utils/constants';

const Nav = (): React.ReactNode => {
  const [isOpen, setIsOpen] = React.useState(false);

  const location = useLocation();

  React.useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const className: (isActive?: boolean) => string = (isActive = false) =>
    `block py-2 px-3 rounded text-natagora ${isActive ? 'text-white bg-natagora' : 'md:hover:bg-gray-100 md:hover:text-natagora'}  focus:outline-none focus:ring-2 focus:ring-natagora/40`;

  return (
    <nav
      className="text-base bg-gray-50 border-gray-200"
      aria-label="Navigation principale"
    >
      <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
        <NavLink
          to="/"
          className="flex items-center space-x-3 relative focus:outline-none focus:ring-2 focus:ring-natagora/40"
        >
          <img
            src="/favicon.ico"
            className="h-8"
            alt=""
            width="32"
            height="32"
          />
          <h1 className="self-center text-2xl font-medium whitespace-nowrap uppercase">
            Raînne - comptage
          </h1>
        </NavLink>

        <button
          type="button"
          className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-natagora/40"
          aria-controls="navbar-default"
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          onClick={() => setIsOpen(!isOpen)}
        >
          <svg
            className="w-5 h-5"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 17 14"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M1 1h15M1 7h15M1 13h15"
            />
          </svg>
        </button>
        <div
          id="navbar-default"
          className={`w-full md:block md:w-auto ${!isOpen ? 'hidden' : ''}`}
        >
          <ul className="font-medium flex flex-col p-4 mt-4 md:flex-row md:space-x-4 lg:space-x-8 rtl:space-x-reverse md:p-0 md:mt-0 md:border-0">
            <li className="relative">
              <NavLink
                to={MENU.HOME.to}
                className={({ isActive }) => className(isActive)}
                title={MENU.HOME.title}
                aria-label={MENU.HOME.title}
              >
                <GoHome size="24" />
              </NavLink>
            </li>
            <li className="relative">
              <NavLink
                to={MENU.OBS.to}
                className={({ isActive }) => className(isActive)}
                title={MENU.OBS.title}
              >
                Compter
                <GoPlusCircle size="16" className="ml-2 mb-0.5 inline-flex" />
              </NavLink>
            </li>
            <li className="relative">
              <NavLink
                to={MENU.LEARN.to}
                className={({ isActive }) => className(isActive)}
                title={MENU.LEARN.title}
              >
                Apprendre
              </NavLink>
            </li>
            <li className="relative">
              <NavLink
                to={MENU.ABOUT.to}
                className={({ isActive }) => className(isActive)}
                title={MENU.ABOUT.title}
              >
                À propos
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Nav;
