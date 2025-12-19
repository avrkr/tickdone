import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { LogOut, Menu, X, Sun, Moon, Monitor, LayoutDashboard, Settings } from 'lucide-react';
import { useState, useEffect } from 'react';
import logo from '../assets/logo.svg';

const Navbar = () => {
    const { user, logout } = useAuth();
    const { theme, isDark } = useTheme();
    const navigate = useNavigate();
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleLogout = async () => {
        try {
            await logout();
            setIsOpen(false);
            navigate('/login');
        } catch (error) {
            console.error('Logout error:', error);
            // Forced logout
            localStorage.clear();
            sessionStorage.clear();
            navigate('/login');
        }
    };

    const ThemeModeIcon = () => {
        if (theme === 'auto') return <Monitor size={18} className="text-primary-500" />;
        if (isDark) return <Moon size={18} className="text-amber-400" />;
        return <Sun size={18} className="text-amber-500" />;
    };

    return (
        <nav className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 shadow-sm' : 'bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex items-center">
                        <Link to="/" className="flex items-center space-x-2 group">
                            <div className="relative">
                                <img src={logo} alt="TickDone" className="w-8 h-8 transition-transform group-hover:rotate-12" />
                            </div>
                            <span className="text-xl font-bold text-slate-900 dark:text-white tracking-tight group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">TickDone</span>
                        </Link>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-6">
                        {user ? (
                            <>
                                <Link to="/dashboard" className="flex items-center space-x-1.5 text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 font-semibold px-2 py-2 transition-colors">
                                    <LayoutDashboard size={18} />
                                    <span>Dashboard</span>
                                </Link>
                                <div className="h-4 w-px bg-slate-200 dark:bg-slate-700 mx-2"></div>
                                <div className="flex items-center space-x-2">
                                    <Link to="/settings" title="Settings" className="p-2 text-slate-500 hover:text-primary-600 dark:text-slate-400 dark:hover:text-primary-400 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-all">
                                        <Settings size={20} />
                                    </Link>
                                    <div className="flex items-center space-x-3 ml-2 pl-4 border-l border-slate-100 dark:border-slate-800">
                                        <div className="flex flex-col items-end text-xs mr-1 hidden lg:flex">
                                            <span className="font-bold text-slate-900 dark:text-white truncate max-w-[120px]">{user.name}</span>
                                            <span className="text-slate-400 font-medium">Verified User</span>
                                        </div>
                                        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-indigo-600 flex items-center justify-center text-white font-bold shadow-lg shadow-primary-500/20">
                                            {user.name.charAt(0).toUpperCase()}
                                        </div>
                                        <button
                                            onClick={handleLogout}
                                            className="p-2.5 text-slate-400 hover:text-rose-600 dark:text-slate-500 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/10 rounded-xl transition-all"
                                            title="Logout"
                                        >
                                            <LogOut size={20} />
                                        </button>
                                    </div>
                                </div>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 font-bold px-3 py-2 transition-colors">Login</Link>
                                <Link to="/signup" className="btn btn-primary px-6 shadow-indigo-500/25">Get Started</Link>
                            </>
                        )}

                        <div className="flex items-center pl-4 border-l border-slate-100 dark:border-slate-800">
                            <Link to="/settings" className="p-2 bg-slate-50 dark:bg-slate-800 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors" title={`Theme: ${theme.charAt(0).toUpperCase() + theme.slice(1)}`}>
                                <ThemeModeIcon />
                            </Link>
                        </div>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center space-x-4">
                        <div className="p-2 bg-slate-50 dark:bg-slate-800 rounded-lg">
                            <ThemeModeIcon />
                        </div>
                        <button onClick={() => setIsOpen(!isOpen)} className="text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 p-2 rounded-lg bg-slate-50 dark:bg-slate-800">
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 overflow-hidden"
                    >
                        <div className="px-4 pt-2 pb-6 space-y-2">
                            {user && (
                                <div className="flex items-center space-x-3 px-3 py-4 border-b border-slate-100 dark:border-slate-800 mb-2">
                                    <div className="w-10 h-10 rounded-xl bg-primary-600 flex items-center justify-center text-white font-bold">
                                        {user.name.charAt(0).toUpperCase()}
                                    </div>
                                    <div>
                                        <div className="font-bold text-slate-900 dark:text-white">{user.name}</div>
                                        <div className="text-xs text-slate-500">{user.email}</div>
                                    </div>
                                </div>
                            )}
                            {user ? (
                                <>
                                    <Link onClick={() => setIsOpen(false)} to="/dashboard" className="flex items-center space-x-3 px-3 py-3 rounded-xl text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 font-medium">
                                        <LayoutDashboard size={20} />
                                        <span>Dashboard</span>
                                    </Link>
                                    <Link onClick={() => setIsOpen(false)} to="/settings" className="flex items-center space-x-3 px-3 py-3 rounded-xl text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 font-medium">
                                        <Settings size={20} />
                                        <span>Settings</span>
                                    </Link>
                                    <button onClick={handleLogout} className="flex items-center space-x-3 w-full text-left px-3 py-3 rounded-xl text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/10 font-bold">
                                        <LogOut size={20} />
                                        <span>Logout</span>
                                    </button>
                                </>
                            ) : (
                                <>
                                    <Link onClick={() => setIsOpen(false)} to="/login" className="block px-3 py-3 rounded-xl text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 font-bold">Login</Link>
                                    <Link onClick={() => setIsOpen(false)} to="/signup" className="block px-3 py-3 rounded-xl bg-primary-600 text-white text-center font-bold shadow-lg shadow-primary-600/20">Get Started</Link>
                                </>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
