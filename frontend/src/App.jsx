import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { ToastProvider } from './contexts/ToastContext.jsx';
import { ThemeProvider, useTheme } from './contexts/ThemeContext.jsx';
import Home from './pages/Home.jsx';
import Learning from './pages/Learning.jsx';
import Words from './pages/Words.jsx';
import Profile from './pages/Profile.jsx';
import Notebook from './pages/Notebook.jsx';

/**
 * Navigation component - Fully responsive with mobile menu
 */
const Navigation = () => {
  const location = useLocation();
  const { isDark, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { path: '/', label: 'Ana Sayfa', icon: '🏠' },
    { path: '/words', label: 'Kelimeler', icon: '📖' },
    { path: '/learning', label: 'Öğrenme', icon: '📚' },
    { path: '/profile', label: 'Profil', icon: '👤' },
    { path: '/notebook', label: 'Notlar', icon: '📝' },
  ];

  return (
    <nav className="bg-white shadow-card sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="text-xl sm:text-2xl font-bold text-primary">
            LinguaCard
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex gap-2">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`px-3 xl:px-4 py-2 rounded-lg font-medium transition-colors text-sm xl:text-base ${isActive
                    ? 'bg-primary text-white'
                    : 'text-text-secondary hover:bg-gray-100'
                    }`}
                >
                  <span className="mr-1 xl:mr-2">{item.icon}</span>
                  <span className="hidden xl:inline">{item.label}</span>
                  <span className="xl:hidden">{item.label.split(' ')[0]}</span>
                </Link>
              );
            })}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-text-secondary hover:bg-gray-100 transition-colors"
            aria-label="Menü"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {mobileMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden overflow-hidden"
            >
              <div className="py-4 space-y-2 border-t border-gray-200">
                {navItems.map((item) => {
                  const isActive = location.pathname === item.path;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`block px-4 py-3 rounded-lg font-medium transition-colors ${isActive
                        ? 'bg-primary text-white'
                        : 'text-text-secondary hover:bg-gray-100'
                        }`}
                    >
                      <span className="mr-2">{item.icon}</span>
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

/**
 * Main App component with routing
 */
function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <Router
          future={{
            v7_startTransition: true,
            v7_relativeSplatPath: true,
          }}
        >
          <div className="min-h-screen bg-background-secondary dark:bg-gray-900">
            <Navigation />
            <AnimatePresence mode="wait">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/words" element={<Words />} />
                <Route path="/learning" element={<Learning />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/notebook" element={<Notebook />} />
              </Routes>
            </AnimatePresence>
          </div>
        </Router>
      </ToastProvider>
    </ThemeProvider>
  );
}

export default App;
