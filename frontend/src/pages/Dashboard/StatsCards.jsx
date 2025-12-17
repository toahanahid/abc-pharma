import { Package, Clock, TestTube, AlertTriangle } from 'lucide-react';

const StatsCards = ({ stats, loading }) => {
    const cards = [
        {
            title: 'Total Productions',
            value: stats?.total_productions || 0,
            icon: Package,
            gradient: 'from-blue-500 to-blue-700',
            iconBg: 'bg-blue-400',
        },
        {
            title: 'Active Batches',
            value: stats?.active_batches || 0,
            icon: Clock,
            gradient: 'from-purple-500 to-purple-700',
            iconBg: 'bg-purple-400',
        },
        {
            title: 'Materials',
            value: stats?.materials_count || 0,
            icon: TestTube,
            gradient: 'from-green-500 to-green-700',
            iconBg: 'bg-green-400',
        },
        {
            title: 'Low Stock Alerts',
            value: stats?.low_stock_count || 0,
            icon: AlertTriangle,
            gradient: 'from-red-500 to-red-700',
            iconBg: 'bg-red-400',
        },
    ];

    if (loading) {
        return (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="stat-card bg-gray-300 animate-pulse h-32"></div>
                ))}
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 animate-fadeIn">
            {cards.map((card, index) => {
                const Icon = card.icon;
                return (
                    <div
                        key={index}
                        className={`stat-card bg-gradient-to-br ${card.gradient}`}
                        style={{ animationDelay: `${index * 0.1}s` }}
                    >
                        <div className="flex items-start justify-between mb-4">
                            <div>
                                <p className="text-sm font-medium opacity-90">{card.title}</p>
                                <h3 className="text-3xl font-bold mt-2">{card.value}</h3>
                            </div>
                            <div className={`${card.iconBg} p-3 rounded-lg bg-opacity-30`}>
                                <Icon className="w-6 h-6" />
                            </div>
                        </div>

                        {/* Decorative elements */}
                        <div className="absolute -bottom-6 -right-6 opacity-10">
                            <Icon className="w-32 h-32" />
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default StatsCards;
