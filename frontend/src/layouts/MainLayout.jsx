import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const MainLayout = ({ children }) => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    // Use dark background for Landing Page ('/'), light for others
    const bgClass = location.pathname === '/' ? 'bg-gray-900' : 'bg-gray-50';

    return (
        <div className={`min-h-screen ${bgClass} flex flex-col`}>
            <header className="fixed w-full top-0 z-50 transition-all duration-300 backdrop-blur-md bg-black/50 border-b border-white/10 supports-[backdrop-filter]:bg-black/20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
                    <div className="flex items-center group cursor-pointer">
                        <span className="text-3xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 group-hover:animate-pulse transition-all">
                            CUET Gym
                        </span>
                    </div>
                    <nav className="flex items-center space-x-8">
                        <Link to="/" className="relative text-sm font-medium text-gray-300 hover:text-white transition-colors duration-300 group py-2">
                            Home
                            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 group-hover:w-full transition-all duration-300"></span>
                        </Link>

                        {user && (
                            <Link
                                to={user.type === 'admin' ? '/dashboard' : '/user-dashboard'}
                                className="relative text-sm font-medium text-gray-300 hover:text-white transition-colors duration-300 group py-2"
                            >
                                Dashboard
                                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 group-hover:w-full transition-all duration-300"></span>
                            </Link>
                        )}

                        {user ? (
                            <button
                                onClick={handleLogout}
                                className="relative text-sm font-medium text-gray-300 hover:text-white transition-colors duration-300 group py-2"
                            >
                                Logout
                                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 group-hover:w-full transition-all duration-300"></span>
                            </button>
                        ) : (
                            <Link to="/login" className="relative text-sm font-medium text-gray-300 hover:text-white transition-colors duration-300 group py-2">
                                Login
                                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 group-hover:w-full transition-all duration-300"></span>
                            </Link>
                        )}
                    </nav>
                </div>
            </header>
            <main className="flex-grow">
                {children}
            </main>
            <footer className="bg-gray-900 text-white py-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <p>&copy; {new Date().getFullYear()} Gym Management System. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
};

export default MainLayout;
