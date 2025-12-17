import { useState, useEffect } from 'react';
import { Menu, Bell, User } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';

const Header = ({ onToggleSidebar }) => {
    const currentDate = new Date().toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });

    return (
        <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-10">
            <div className="px-6 py-4">
                <div className="flex items-center justify-between">
                    {/* Left side */}
                    <div className="flex items-center space-x-4">
                        <button
                            onClick={onToggleSidebar}
                            className="p-2 hover:bg-gray-100 rounded-lg transition-colors lg:hidden"
                        >
                            <Menu className="w-5 h-5 text-gray-600" />
                        </button>
                        <div>
                            <h2 className="text-xl font-bold text-gray-800">
                                Production Dashboard
                            </h2>
                            <p className="text-sm text-gray-500">{currentDate}</p>
                        </div>
                    </div>

                    {/* Right side */}
                    <div className="flex items-center space-x-4">
                        <NotificationBell />
                        <UserMenu />
                    </div>
                </div>
            </div>
        </header>
    );
};

const NotificationBell = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        fetchNotifications();
        // Refresh notifications every 30 seconds
        const interval = setInterval(fetchNotifications, 30000);
        return () => clearInterval(interval);
    }, []);

    const fetchNotifications = async () => {
        try {
            const response = await api.get('/materials/low-stock');
            const lowStockMaterials = response.data.map((material) => ({
                id: `material-${material.id}`,
                type: 'low_stock',
                title: 'Low Stock Alert',
                message: `${material.name} is running low (${parseFloat(material.stock_quantity).toFixed(1)} ${material.unit})`,
                link: '/materials',
                time: new Date().toISOString(),
            }));
            setNotifications(lowStockMaterials);
        } catch (error) {
            console.error('Error fetching notifications:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleNotificationClick = (notification) => {
        setIsOpen(false);
        if (notification.link) {
            navigate(notification.link);
        }
    };

    return (
        <div className="relative">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
                <Bell className="w-5 h-5 text-gray-600" />
                {notifications.length > 0 && (
                    <span className="absolute top-1 right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-semibold">
                        {notifications.length > 9 ? '9+' : notifications.length}
                    </span>
                )}
            </button>

            {isOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-xl border border-gray-200 z-20 max-h-96 overflow-y-auto">
                    <div className="p-4 border-b border-gray-200">
                        <h3 className="font-semibold text-gray-800">Notifications</h3>
                        <p className="text-xs text-gray-500 mt-1">
                            {notifications.length} {notifications.length === 1 ? 'alert' : 'alerts'}
                        </p>
                    </div>

                    {loading ? (
                        <div className="p-4 text-center text-gray-500">
                            <div className="animate-pulse">Loading notifications...</div>
                        </div>
                    ) : notifications.length === 0 ? (
                        <div className="p-8 text-center">
                            <Bell className="w-12 h-12 text-gray-300 mx-auto mb-2" />
                            <p className="text-gray-500 text-sm">No new notifications</p>
                        </div>
                    ) : (
                        <div className="divide-y divide-gray-100">
                            {notifications.map((notification) => (
                                <button
                                    key={notification.id}
                                    onClick={() => handleNotificationClick(notification)}
                                    className="w-full text-left p-4 hover:bg-gray-50 transition-colors"
                                >
                                    <div className="flex items-start space-x-3">
                                        <div
                                            className={`flex-shrink-0 w-2 h-2 rounded-full mt-2 ${notification.type === 'low_stock'
                                                    ? 'bg-red-500'
                                                    : 'bg-blue-500'
                                                }`}
                                        ></div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-medium text-gray-900">
                                                {notification.title}
                                            </p>
                                            <p className="text-sm text-gray-600 mt-1">
                                                {notification.message}
                                            </p>
                                            <p className="text-xs text-gray-400 mt-1">
                                                {new Date(notification.time).toLocaleTimeString()}
                                            </p>
                                        </div>
                                    </div>
                                </button>
                            ))}
                        </div>
                    )}

                    {notifications.length > 0 && (
                        <div className="p-3 border-t border-gray-200">
                            <button
                                onClick={() => {
                                    setIsOpen(false);
                                    navigate('/materials');
                                }}
                                className="w-full text-center text-sm text-primary-600 hover:text-primary-700 font-medium"
                            >
                                View All Materials
                            </button>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

const UserMenu = () => {
    const { user, logout } = useAuth();
    const [isOpen, setIsOpen] = useState(false);
    const navigate = useNavigate();

    return (
        <div className="relative">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center space-x-3 pl-4 border-l border-gray-200 hover:bg-gray-50 rounded-r-lg px-3 py-2 transition-colors"
            >
                <div className="text-right hidden sm:block">
                    <p className="text-sm font-medium text-gray-800">{user?.name || 'User'}</p>
                    <p className="text-xs text-gray-500">{user?.email}</p>
                </div>
                <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 
                    rounded-full flex items-center justify-center">
                    <User className="w-5 h-5 text-white" />
                </div>
            </button>

            {isOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-20">
                    <button
                        onClick={() => {
                            setIsOpen(false);
                            navigate('/profile');
                        }}
                        className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors flex items-center space-x-2"
                    >
                        <User className="w-4 h-4" />
                        <span>Profile Settings</span>
                    </button>
                    <div className="border-t border-gray-200 my-1"></div>
                    <button
                        onClick={() => {
                            setIsOpen(false);
                            logout();
                        }}
                        className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                    >
                        Logout
                    </button>
                </div>
            )}
        </div>
    );
};

export default Header;
