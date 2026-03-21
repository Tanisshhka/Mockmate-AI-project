import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const { user, logout } = useAuth();
    const { isDark, toggleTheme } = useTheme();
    const navigate = useNavigate();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className="glass sticky top-0 z-50 border-b border-white/10"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <Link to={user ? '/dashboard' : '/'} className="flex items-center space-x-2">
                        <div className="w-10 h-10 bg-gradient-to-r from-primary-600 to-purple-600 rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-xl">M</span>
                        </div>
                        <span className="text-xl font-bold gradient-text">MockMate AI</span>
                    </Link>

                    {/* Navigation Links - Desktop */}
                    <div className="hidden md:flex items-center space-x-6">
                        {user ? (
                            <>
                                <Link to="/dashboard" className="text-slate-700 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 transition-smooth">
                                    Dashboard
                                </Link>
                                <Link to="/practice" className="text-slate-700 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 transition-smooth">
                                    Practice
                                </Link>
                                <Link to="/analytics" className="text-slate-700 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 transition-smooth">
                                    Analytics
                                </Link>
                                <Link to="/bookmarks" className="text-slate-700 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 transition-smooth">
                                    Bookmarks
                                </Link>

                                {/* User Menu */}
                                <div className="flex items-center space-x-4">
                                    <div className="text-sm">
                                        <p className="font-semibold text-slate-800 dark:text-slate-200">{user.name}</p>
                                        <p className="text-xs text-slate-600 dark:text-slate-400">Level {user.level} • {user.xp} XP</p>
                                    </div>
                                    <button
                                        onClick={handleLogout}
                                        className="text-sm text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 transition-smooth"
                                    >
                                        Logout
                                    </button>
                                </div>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="text-slate-700 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 transition-smooth">
                                    Login
                                </Link>
                                <Link to="/register" className="px-4 py-2 bg-gradient-to-r from-primary-600 to-purple-600 text-white rounded-lg hover:from-primary-700 hover:to-purple-700 transition-smooth">
                                    Get Started
                                </Link>
                            </>
                        )}

                        {/* Theme Toggle */}
                        <button
                            onClick={toggleTheme}
                            className="p-2 rounded-lg glass hover:bg-white/20 dark:hover:bg-slate-800/50 transition-smooth"
                            aria-label="Toggle theme"
                        >
                            {isDark ? (
                                <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
                                </svg>
                            ) : (
                                <svg className="w-5 h-5 text-slate-700" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                                </svg>
                            )}
                        </button>
                    </div>
                    
                    {/* Hamburger Button for Mobile */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="p-2 text-slate-700 dark:text-slate-300 focus:outline-none"
                            aria-label="Toggle menu"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                {isMobileMenuOpen ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                )}
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden glass border-b border-white/10 overflow-hidden"
                    >
                        <div className="px-4 py-6 space-y-4">
                            {user ? (
                                <>
                                    <div className="flex flex-col space-y-4">
                                        <Link to="/dashboard" onClick={() => setIsMobileMenuOpen(false)} className="text-slate-700 dark:text-slate-300 font-medium">Dashboard</Link>
                                        <Link to="/practice" onClick={() => setIsMobileMenuOpen(false)} className="text-slate-700 dark:text-slate-300 font-medium">Practice</Link>
                                        <Link to="/analytics" onClick={() => setIsMobileMenuOpen(false)} className="text-slate-700 dark:text-slate-300 font-medium">Analytics</Link>
                                        <Link to="/bookmarks" onClick={() => setIsMobileMenuOpen(false)} className="text-slate-700 dark:text-slate-300 font-medium">Bookmarks</Link>
                                    </div>
                                    <div className="pt-4 border-t border-slate-200/50 dark:border-slate-700/50">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <p className="font-semibold text-slate-800 dark:text-slate-200">{user.name}</p>
                                                <p className="text-xs text-slate-600 dark:text-slate-400">Level {user.level} • {user.xp} XP</p>
                                            </div>
                                            <div className="flex items-center space-x-3">
                                                <button onClick={toggleTheme} className="p-2 rounded-lg glass" aria-label="Toggle theme">
                                                    {isDark ? "🌞" : "🌙"}
                                                </button>
                                                <button onClick={() => { handleLogout(); setIsMobileMenuOpen(false); }} className="text-sm px-3 py-1.5 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-lg hover:bg-red-200 dark:hover:bg-red-900/50 transition-smooth font-medium">
                                                    Logout
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </>
                            ) : (
                                <div className="flex flex-col space-y-4">
                                    <Link to="/login" onClick={() => setIsMobileMenuOpen(false)} className="text-slate-700 dark:text-slate-300 font-medium">Login</Link>
                                    <Link to="/register" onClick={() => setIsMobileMenuOpen(false)} className="text-center px-4 py-2 bg-gradient-to-r from-primary-600 to-purple-600 text-white rounded-lg font-medium">Get Started</Link>
                                    <button onClick={toggleTheme} className="flex items-center justify-between p-3 rounded-lg glass mt-2 text-slate-700 dark:text-slate-300 font-medium">
                                        <span>Toggle Theme</span>
                                        <span>{isDark ? "🌞 Light" : "🌙 Dark"}</span>
                                    </button>
                                </div>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
};

export default Navbar;
