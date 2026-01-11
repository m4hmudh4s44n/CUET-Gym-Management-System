import React from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const DashboardLayout = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { logout } = useAuth();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const navigation = [
        { name: 'Overview', href: '/dashboard', icon: '📊' },
        { name: 'Members', href: '/dashboard/members', icon: '👥' },
        { name: 'Trainers', href: '/dashboard/trainers', icon: '💪' },
        { name: 'Equipment', href: '/dashboard/equipment', icon: '🏋️' },
        { name: 'Attendance', href: '/dashboard/attendance', icon: '🕒' },
        { name: 'Settings', href: '/dashboard/settings', icon: '⚙️' },
        { name: 'Schedule', href: '/dashboard/schedule', icon: '📅' },
    ];

    return (
        <div className="min-h-screen bg-black flex">
            {/* Sidebar */}
            <aside className="w-72 fixed inset-y-0 left-0 bg-black/80 backdrop-blur-xl border-r border-white/5 hidden md:flex flex-col z-20">
                <div className="h-20 flex items-center px-8 border-b border-white/5">
                    <span className="text-3xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500">
                        CUET Gym
                    </span>
                </div>
                <nav className="flex-1 px-4 py-8 space-y-2 overflow-y-auto scrollbar-hide">
                    {navigation.map((item) => {
                        const isActive = location.pathname === item.href;
                        return (
                            <Link
                                key={item.name}
                                to={item.href}
                                className={`flex items-center px-4 py-3.5 text-sm font-medium rounded-2xl transition-all duration-300 group ${isActive
                                    ? 'bg-blue-600/10 text-blue-400 shadow-lg shadow-blue-900/10 border border-blue-900/20'
                                    : 'text-gray-400 hover:bg-white/5 hover:text-gray-200'
                                    }`}
                            >
                                <span className={`mr-4 text-xl transition-transform duration-300 ${isActive ? 'scale-110' : 'group-hover:scale-110'}`}>{item.icon}</span>
                                {item.name}
                            </Link>
                        );
                    })}
                </nav>
                <div className="p-6 border-t border-white/5">
                    <button onClick={handleLogout} className="flex w-full items-center px-4 py-3 text-sm font-bold text-red-400 hover:bg-red-900/10 rounded-2xl transition-colors">
                        <span className="mr-3 text-lg">🚪</span>
                        Logout
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col overflow-hidden relative md:ml-72">
                {/* Background Blobs for Admin Area - Darker and subtler */}
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 opacity-20 pointer-events-none">
                    <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-blue-900 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-blob"></div>
                    <div className="absolute bottom-[-10%] left-[-10%] w-96 h-96 bg-purple-900 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-blob animation-delay-4000"></div>
                </div>

                <header className="h-20 bg-black/50 backdrop-blur-md border-b border-white/5 flex items-center justify-between px-8">
                    <h1 className="text-2xl font-bold text-gray-100 tracking-tight">Dashboard</h1>
                    <div className="flex items-center space-x-6">
                        <span className="text-sm text-gray-400 font-medium">Welcome, <span className="text-gray-200">Admin</span></span>
                        <div className="h-10 w-10 bg-gradient-to-br from-blue-600 to-purple-700 rounded-full flex items-center justify-center text-white font-bold shadow-lg ring-2 ring-black">
                            A
                        </div>
                    </div>
                </header>
                <main className={`flex-1 overflow-y-auto scrollbar-hide ${location.pathname === '/dashboard' ? 'p-0' : 'p-8'}`}>
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;
