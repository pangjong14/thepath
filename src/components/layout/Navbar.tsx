import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Compass, Bookmark, Scale, User as UserIcon, Menu, X, Shield, Sparkles, Search, LogOut } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { currentRoute, navigateTo, savedIds, compareIds, currentUser, logout } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const navLinks = [
    { label: 'Home', route: '/' },
    { label: 'Institutes', route: '/institutes' },
    { label: 'Courses', route: '/courses' },
    { label: 'Compare', route: '/compare', badge: compareIds.length },
  ];

  const handleNav = (route: string) => {
    navigateTo(route);
    setMobileMenuOpen(false);
    setUserDropdownOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F7F5EF]/95 backdrop-blur-md border-b border-[#D9DED5]">
      <div className="w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 py-2">
          
          {/* Logo & Branding */}
          <div className="flex items-center gap-2.5 cursor-pointer group" onClick={() => handleNav('/')}>
            <div className="w-9 h-9 rounded-xl bg-[#879A77] flex items-center justify-center text-white shadow-xs group-hover:bg-[#344238] transition-colors">
              {/* Simple leaf/path-style icon */}
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M17 8C8 10 59 16.5 18 19C17 19 16 19 15 19C7 19 3 13 3 8C3 8 7 2 17 8ZM12.5 12C10 13.5 7 15 5 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" />
                <path d="M12 3C17.5 3 22 7.5 22 13C22 17.5 18.5 21 14 21C9.5 21 6 17.5 6 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="2 2" fill="none" />
              </svg>
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight text-[#344238] font-sans">
                The<span className="text-[#879A77]">Path</span>
              </span>
              <p className="text-[10px] text-[#6B746D] font-medium tracking-tight -mt-0.5">
                Find Your Right Institute
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map(link => {
              const isActive = currentRoute === link.route;
              return (
                <button
                  key={link.route}
                  onClick={() => handleNav(link.route)}
                  className={`relative py-2 text-xs font-bold transition-all duration-150 flex items-center gap-1 ${
                    isActive
                      ? 'text-[#879A77]'
                      : 'text-[#344238] hover:text-[#879A77]'
                  }`}
                >
                  <span>{link.label}</span>
                  {typeof link.badge === 'number' && link.badge > 0 && (
                    <span className="ml-0.5 px-1.5 py-0.2 text-[9px] font-extrabold bg-[#879A77] text-white rounded-full">
                      {link.badge}
                    </span>
                  )}
                  {/* Small underline for active item */}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#879A77] rounded-full animate-fadeIn" />
                  )}
                </button>
              );
            })}
            
            {/* Saved button */}
            <button
              onClick={() => handleNav('/saved')}
              className={`relative py-2 text-xs font-bold transition-all duration-150 flex items-center gap-1 ${
                currentRoute === '/saved'
                  ? 'text-[#879A77]'
                  : 'text-[#344238] hover:text-[#879A77]'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              <span>Saved</span>
              {savedIds.length > 0 && (
                <span className="ml-0.5 px-1.5 py-0.2 text-[9px] font-extrabold bg-[#879A77] text-white rounded-full">
                  {savedIds.length}
                </span>
              )}
              {currentRoute === '/saved' && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#879A77] rounded-full animate-fadeIn" />
              )}
            </button>
          </nav>

          {/* Action Buttons & Auth */}
          <div className="hidden md:flex items-center gap-3">
            {currentUser ? (
              <div className="relative">
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-[#E8EDE4] transition-colors border border-[#D9DED5] bg-white"
                >
                  <img
                    src={currentUser.avatarUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80'}
                    alt={currentUser.name}
                    className="w-7 h-7 rounded-lg object-cover border border-[#879A77]"
                  />
                  <span className="text-xs font-bold text-[#263129] max-w-[90px] truncate">
                    {currentUser.name}
                  </span>
                </button>

                {userDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-52 bg-white rounded-2xl shadow-md border border-[#D9DED5] py-2 z-50">
                    <div className="px-4 py-2 border-b border-[#D9DED5]">
                      <p className="text-xs font-bold text-[#263129]">{currentUser.name}</p>
                      <p className="text-[11px] text-[#6B746D] truncate">{currentUser.email}</p>
                      <span className="inline-block mt-1 px-2 py-0.5 text-[9px] uppercase font-bold bg-[#E8EDE4] text-[#344238] rounded">
                        {currentUser.role}
                      </span>
                    </div>
                    <button
                      onClick={() => handleNav('/recommendation')}
                      className="w-full text-left px-4 py-2 text-xs text-[#263129] hover:bg-[#F7F5EF] flex items-center gap-2 font-medium"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-[#C6A15B]" />
                      Find Path Quiz
                    </button>
                    <button
                      onClick={() => handleNav('/admin')}
                      className="w-full text-left px-4 py-2 text-xs text-[#263129] hover:bg-[#F7F5EF] flex items-center gap-2 font-medium"
                    >
                      <Shield className="w-3.5 h-3.5 text-[#879A77]" />
                      Admin Portal
                    </button>
                    <div className="border-t border-[#D9DED5] mt-1 pt-1">
                      <button
                        onClick={() => {
                          logout();
                          setUserDropdownOpen(false);
                        }}
                        className="w-full text-left px-4 py-2 text-xs text-rose-700 hover:bg-rose-50 flex items-center gap-2 font-bold"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleNav('/login')}
                  className="px-4 py-2 text-xs font-bold text-white bg-[#879A77] hover:bg-[#344238] rounded-xl shadow-xs transition-all"
                >
                  Sign In
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={() => handleNav('/saved')}
              className="p-2 text-[#344238] hover:bg-[#E8EDE4] rounded-xl relative"
            >
              <Bookmark className="w-5 h-5 text-[#879A77]" />
              {savedIds.length > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-[#879A77] text-white rounded-full text-[10px] font-bold flex items-center justify-center">
                  {savedIds.length}
                </span>
              )}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#263129] hover:bg-[#E8EDE4] rounded-xl transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-[#D9DED5] bg-[#F7F5EF] px-4 pt-2 pb-6 space-y-2">
          <div className="grid grid-cols-1 gap-1">
            {navLinks.map(link => (
              <button
                key={link.route}
                onClick={() => handleNav(link.route)}
                className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium flex items-center justify-between ${
                  currentRoute === link.route
                    ? 'bg-[#E8EDE4] text-[#344238] font-semibold'
                    : 'text-[#263129] hover:bg-white'
                }`}
              >
                <span className="flex items-center gap-2">
                  {link.label}
                </span>
                {typeof link.badge === 'number' && link.badge > 0 && (
                  <span className="px-2 py-0.5 text-xs font-bold bg-[#879A77] text-white rounded-full">
                    {link.badge}
                  </span>
                )}
              </button>
            ))}
          </div>

          <div className="pt-3 border-t border-[#D9DED5] flex flex-col gap-2">
            <button
              onClick={() => handleNav('/admin')}
              className="w-full text-left px-4 py-2.5 rounded-lg text-xs font-semibold text-[#344238] bg-[#EDE9DF] flex items-center gap-2"
            >
              <Shield className="w-4 h-4 text-[#C6A15B]" />
              Switch to Admin Portal
            </button>

            {currentUser ? (
              <div className="p-3 bg-white border border-[#D9DED5] rounded-xl flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={currentUser.avatarUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80'}
                    alt={currentUser.name}
                    className="w-9 h-9 rounded-full"
                  />
                  <div>
                    <p className="text-xs font-bold text-[#263129]">{currentUser.name}</p>
                    <p className="text-[11px] text-[#6B746D]">{currentUser.email}</p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    logout();
                    setMobileMenuOpen(false);
                  }}
                  className="px-3 py-1.5 text-xs font-medium text-rose-700 bg-white border border-rose-200 rounded-lg"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <div className="pt-1">
                <button
                  onClick={() => handleNav('/login')}
                  className="w-full py-2.5 text-xs font-semibold text-center text-white bg-[#879A77] rounded-lg shadow-xs"
                >
                  Sign In
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
