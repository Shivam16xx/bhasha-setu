import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { useLanguage } from "../../contexts/LanguageContext";
import { useLesson } from "../../contexts/LessonContext";
import { useOnlineStatus } from "../../hooks/useOnlineStatus";
import {
  Mic,
  BookOpen,
  Bookmark,
  History,
  ShieldCheck,
  Building,
  Menu,
  X,
  Globe,
  LogOut,
  User,
  WifiOff,
  Sparkles
} from "lucide-react";

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isAuthenticated, logout, loginAsDemoTeacher, loginAsDemoAdmin } = useAuth();
  const { uiLanguage, setUiLanguage, sourceInfo, targetInfo } = useLanguage();
  const { savedLessonIds } = useLesson();
  const isOnline = useOnlineStatus();

  const isLinkActive = (path: string) => {
    if (path === "/" && location.pathname === "/") return true;
    if (path !== "/" && location.pathname.startsWith(path)) return true;
    return false;
  };

  const navLinks = [
    { label: "Live Translation", path: "/translate", icon: Mic },
    { label: "Content Library", path: "/library", icon: BookOpen },
    { label: "My Lesson Set", path: "/library/saved", icon: Bookmark, badge: savedLessonIds.length },
    { label: "Session History", path: "/history", icon: History },
  ];

  if (user?.role === "admin") {
    navLinks.push(
      { label: "Coordinator Metrics", path: "/admin", icon: ShieldCheck },
      { label: "Teacher Roster", path: "/admin/teachers", icon: User }
    );
  } else {
    navLinks.push({ label: "For Schools", path: "/pricing", icon: Building });
  }

  return (
    <header className="sticky top-0 z-40 bg-cream-50/95 backdrop-blur-md border-b border-warmborder">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-22">
          {/* Logo & Brand */}
          <div className="flex items-center gap-3">
            <Link to="/" className="flex items-center gap-3 group focus:outline-none">
              <div className="w-12 h-12 rounded-2xl bg-indigo-600 flex items-center justify-center text-white shadow-warm group-hover:bg-indigo-700 transition-colors">
                <svg viewBox="0 0 40 40" fill="none" className="w-7 h-7">
                  <path d="M8 28C12 18 28 18 32 28" stroke="#F4A340" strokeWidth="4" strokeLinecap="round" />
                  <rect x="9" y="24" width="4" height="9" rx="1.5" fill="#FFFFFF" />
                  <rect x="27" y="24" width="4" height="9" rx="1.5" fill="#FFFFFF" />
                  <circle cx="20" cy="14" r="4" fill="#F4A340" />
                </svg>
              </div>
              <div>
                <span className="text-2xl font-black text-indigo-900 tracking-tight flex items-center gap-1.5">
                  Bhasha Setu
                  <span className="text-xs px-2 py-0.5 rounded-full bg-saffron-100 text-saffron-700 font-bold border border-saffron-300">
                    NEP 2020
                  </span>
                </span>
                <p className="text-xs text-indigo-600/80 font-medium hidden sm:block">
                  Primary Classroom Language Bridge
                </p>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-7" aria-label="Main Navigation">
            {navLinks.map((item) => {
              const Icon = item.icon;
              const active = isLinkActive(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl font-semibold text-sm transition-all touch-target ${
                    active
                      ? "bg-indigo-600 text-white shadow-sm"
                      : "text-indigo-800 hover:bg-cream-200/90 hover:text-indigo-950"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                  {item.badge !== undefined && item.badge > 0 && (
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full font-bold ${
                        active ? "bg-saffron-500 text-white" : "bg-saffron-200 text-saffron-900"
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Header Utility Controls */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* Offline Status Badge */}
            {!isOnline && (
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-100 border border-amber-300 text-amber-900 text-xs font-semibold">
                <WifiOff className="w-3.5 h-3.5 text-amber-700 animate-pulse" />
                <span className="hidden md:inline">Offline Mode</span>
              </div>
            )}

            {/* Language Switcher for UI chrome */}
            <div className="relative flex items-center bg-white border border-warmborder rounded-xl px-2 py-1 shadow-sm">
              <Globe className="w-4 h-4 text-indigo-500 mr-1.5" />
              <select
                value={uiLanguage}
                onChange={(e) => setUiLanguage(e.target.value as any)}
                aria-label="Select Interface Language"
                className="bg-transparent text-xs font-bold text-indigo-900 focus:outline-none cursor-pointer pr-1"
              >
                <option value="en">English (EN)</option>
                <option value="hi">हिन्दी (HI)</option>
                <option value="kn">ಕನ್ನಡ (KN)</option>
              </select>
            </div>

            {/* Auth / Account Controls */}
            {isAuthenticated && user ? (
              <div className="hidden sm:flex items-center gap-2">
                <Link
                  to="/settings"
                  className="flex items-center gap-2 px-3 py-1.5 bg-white border border-warmborder hover:border-indigo-300 rounded-xl transition-all shadow-sm"
                >
                  <div className="w-7 h-7 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-xs">
                    {user.name.slice(0, 2).toUpperCase()}
                  </div>
                  <div className="text-left leading-tight hidden xl:block">
                    <p className="text-xs font-bold text-indigo-950 truncate max-w-[110px]">{user.name}</p>
                    <p className="text-[10px] text-indigo-600 uppercase font-semibold">{user.role}</p>
                  </div>
                </Link>
                <button
                  onClick={logout}
                  aria-label="Logout"
                  className="p-2 rounded-xl text-gray-500 hover:text-destructivered hover:bg-red-50 transition-colors touch-target"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="hidden sm:flex items-center gap-2">
                <Link
                  to="/demo"
                  className="px-3.5 py-2 rounded-xl text-xs font-bold text-indigo-800 hover:bg-cream-200 border border-warmborder flex items-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5 text-saffron-500" />
                  Try Demo
                </Link>
                <Link
                  to="/login"
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-saffron-500 hover:bg-saffron-600 text-white shadow-sm transition-all"
                >
                  Teacher Login
                </Link>
              </div>
            )}

            {/* Mobile menu hamburger button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-indigo-900 hover:bg-cream-200 transition-colors touch-target"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-warmborder bg-cream-50 px-4 pt-3 pb-6 space-y-2 animate-fade-in shadow-xl">
          {navLinks.map((item) => {
            const Icon = item.icon;
            const active = isLinkActive(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center justify-between px-4 py-3 rounded-xl font-bold text-base transition-colors ${
                  active ? "bg-indigo-600 text-white" : "text-indigo-900 hover:bg-cream-200"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </div>
                {item.badge !== undefined && item.badge > 0 && (
                  <span
                    className={`text-xs px-2.5 py-0.5 rounded-full font-bold ${
                      active ? "bg-saffron-500 text-white" : "bg-saffron-200 text-saffron-900"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}

          <div className="pt-4 border-t border-warmborder/80 flex flex-col gap-2">
            <Link
              to="/settings"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-indigo-900 hover:bg-cream-200"
            >
              <User className="w-5 h-5" />
              <span>Account Settings</span>
            </Link>

            {isAuthenticated ? (
              <button
                onClick={() => {
                  logout();
                  setMobileMenuOpen(false);
                }}
                className="flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-destructivered hover:bg-red-50 text-left"
              >
                <LogOut className="w-5 h-5" />
                <span>Sign Out</span>
              </button>
            ) : (
              <div className="grid grid-cols-2 gap-2 pt-2">
                <Link
                  to="/demo"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-3 rounded-xl bg-white border border-warmborder font-bold text-center text-sm text-indigo-900"
                >
                  Try Demo
                </Link>
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-3 rounded-xl bg-saffron-500 font-bold text-center text-sm text-white"
                >
                  Login
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
