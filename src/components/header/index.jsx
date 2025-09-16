import React, { useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { HEADER_TABS, HEADER_TAB_SUB_LIST } from '../../helper/Constants';
import Logo from '../../assets/APP_LOGO.png';
import { Drawer, IconButton } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import AddIcon from '@mui/icons-material/Add';
import { motion, AnimatePresence } from 'framer-motion';

const MotionNavLink = motion(NavLink);

const Header = () => {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState(null);

  const toggleMobile = () => setMobileOpen((o) => !o);

  // Get current path
  const currentPath = location.pathname;

  return (
    <motion.header
      className="bg-black px-4 md:px-12 h-[12vh] flex items-center justify-between sticky top-0 z-50 shadow-lg"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Link to="/">
        <motion.img
          src={Logo}
          alt="Logo"
          className="w-24 h-14 object-contain"
          whileHover={{ scale: 1.1 }}
          transition={{ type: 'spring', stiffness: 300 }}
        />
      </Link>

      <nav className="hidden md:flex gap-10 items-center">
        {HEADER_TABS.map((tab) => {
          // Check if tab or any of its subitems is active
          const isDirectActive = currentPath === tab.redirectTo;
          const isSubmenuActive =
            tab.isSubHeader &&
            HEADER_TAB_SUB_LIST.some((sub) => currentPath.startsWith(sub.to));
          const isActive = isDirectActive || isSubmenuActive;

          return (
            <div
              key={tab.header}
              className="relative group"
              onMouseEnter={() => tab.isSubHeader && setOpenSubmenu(tab.header)}
              onMouseLeave={() => tab.isSubHeader && setOpenSubmenu(null)}
            >
              <NavLink
                to={!tab?.isSubHeader && tab.redirectTo}
                className="relative inline-block px-1 py-2 text-lg font-semibold transition duration-300 ease-in-out"
              >
                <span
                  className={`flex items-center gap-1 ${
                    isActive ? 'text-purple-300' : 'text-white'
                  } hover:text-purple-300`}
                >
                  {tab.header}
                  {tab.isSubHeader && (
                    <AddIcon
                      fontSize="small"
                      className="text-purple-300 animate-pulse"
                    />
                  )}
                </span>
                <span
                  className={`absolute bottom-0 left-1/2 h-[2px] bg-purple-400 transition-all duration-300 transform -translate-x-1/2 ${
                    isActive ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </NavLink>

              <AnimatePresence>
                {tab.isSubHeader && openSubmenu === tab.header && (
                  <motion.div
                    className="absolute top-full left-0 mt-4 w-52 py-3 bg-[#1e1e1e] shadow-2xl z-50 overflow-hidden border border-gray-200"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                  >
                    {HEADER_TAB_SUB_LIST.map((item, i) => (
                      <MotionNavLink
                        key={i}
                        to={item.to}
                        whileHover={{ scale: 1.05, x: 5 }}
                        transition={{ type: 'spring', stiffness: 300 }}
                        className={({ isActive }) =>
                          `flex items-center gap-2 px-5 py-2 text-sm font-semibold transition-colors duration-300 ${
                            isActive
                              ? '!text-white'
                              : '!text-gray-400 hover:!text-white'
                          }`
                        }
                      >
                        {item.label || item}
                      </MotionNavLink>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </nav>

      {/* Mobile Menu */}
      <div className="md:hidden">
        <IconButton onClick={toggleMobile} sx={{ color: 'white' }}>
          <MenuIcon />
        </IconButton>
      </div>

      <Drawer anchor="right" open={mobileOpen} onClose={toggleMobile}>
        <div className="w-72 bg-black h-full p-5 text-white">
          {HEADER_TABS.map((tab) => {
            const isDirectActive = currentPath === tab.redirectTo;
            const isSubmenuActive =
              tab.isSubHeader &&
              HEADER_TAB_SUB_LIST.some((sub) => currentPath.startsWith(sub.to));
            const isActive = isDirectActive || isSubmenuActive;

            return (
              <div key={tab.header} className="mb-4">
                <NavLink
                  to={!tab.isSubHeader ? tab.redirectTo : '#'}
                  onClick={!tab.isSubHeader ? toggleMobile : undefined}
                  className={({ isActive }) =>
                    `block px-2 py-2 text-base font-semibold flex justify-between items-center transition-colors ${
                      isActive || isActive
                        ? 'text-purple-400'
                        : 'text-white hover:text-purple-300'
                    }`
                  }
                >
                  {tab.header}
                  {tab.isSubHeader && <AddIcon fontSize="small" />}
                </NavLink>

                {tab.isSubHeader && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="ml-4 mt-2 space-y-2"
                  >
                    {HEADER_TAB_SUB_LIST.map((item, i) => (
                      <MotionNavLink
                        key={i}
                        to={item.to || item}
                        onClick={toggleMobile}
                        whileHover={{ scale: 1.05, x: 5 }}
                        transition={{ type: 'spring', stiffness: 300 }}
                        className={({ isActive }) =>
                          `block px-3 py-2 text-sm rounded transition-colors duration-300 font-semibold ${
                            isActive
                              ? '!text-white'
                              : '!text-gray-400 hover:!text-white'
                          }`
                        }
                      >
                        {item.label || item}
                      </MotionNavLink>
                    ))}
                  </motion.div>
                )}
              </div>
            );
          })}
        </div>
      </Drawer>
    </motion.header>
  );
};

export default Header;
