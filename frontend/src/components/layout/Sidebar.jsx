import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
    LayoutDashboard,
    Package,
    TestTube,
    FileText,
    ChevronLeft,
    ChevronRight,
} from 'lucide-react';

const Sidebar = ({ isCollapsed, setIsCollapsed }) => {
    const location = useLocation();

    const menuItems = [
        { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
        { path: '/products', icon: Package, label: 'Products' },
        { path: '/productions', icon: Package, label: 'Productions' },
        { path: '/materials', icon: TestTube, label: 'Materials' },
        { path: '/reports', icon: FileText, label: 'Reports' },
    ];

    const isActive = (path) => {
        if (path === '/') {
            return location.pathname === '/';
        }
        return location.pathname.startsWith(path);
    };

    return (
        <aside
            className={`bg-gradient-to-b from-primary-800 to-primary-900 text-white 
                  transition-all duration-300 ease-in-out flex flex-col
                  ${isCollapsed ? 'w-20' : 'w-64'}`}
        >
            {/* Logo Section */}
            <div className="p-4 border-b border-primary-700">
                <div className="flex items-center justify-between">
                    {!isCollapsed && (
                        <div className="flex items-center space-x-3">
                            <div className="bg-pharma-500 p-2 rounded-lg">
                                <TestTube className="w-6 h-6" />
                            </div>
                            <div>
                                <h1 className="font-bold text-lg">ABC Pharma</h1>
                                <p className="text-xs text-primary-300">Production System</p>
                            </div>
                        </div>
                    )}
                    {isCollapsed && (
                        <div className="mx-auto bg-pharma-500 p-2 rounded-lg">
                            <TestTube className="w-6 h-6" />
                        </div>
                    )}
                </div>
            </div>

            {/* Navigation Menu */}
            <nav className="flex-1 p-4 space-y-2">
                {menuItems.map((item) => {
                    const Icon = item.icon;
                    const active = isActive(item.path);

                    return (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`flex items-center space-x-3 px-4 py-3 rounded-lg 
                         transition-all duration-200 group
                         ${active
                                    ? 'bg-primary-700 shadow-lg'
                                    : 'hover:bg-primary-700/50'
                                }`}
                        >
                            <Icon className={`w-5 h-5 ${active ? 'text-pharma-400' : 'text-primary-300'} 
                              group-hover:text-pharma-400 transition-colors`} />
                            {!isCollapsed && (
                                <span className={`font-medium ${active ? 'text-white' : 'text-primary-200'} 
                                 group-hover:text-white transition-colors`}>
                                    {item.label}
                                </span>
                            )}
                        </Link>
                    );
                })}
            </nav>

            {/* Collapse Button */}
            <div className="p-4 border-t border-primary-700">
                <button
                    onClick={() => setIsCollapsed(!isCollapsed)}
                    className="w-full flex items-center justify-center px-4 py-2 rounded-lg 
                     bg-primary-700 hover:bg-primary-600 transition-colors"
                >
                    {isCollapsed ? (
                        <ChevronRight className="w-5 h-5" />
                    ) : (
                        <>
                            <ChevronLeft className="w-5 h-5 mr-2" />
                            <span className="text-sm">Collapse</span>
                        </>
                    )}
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
