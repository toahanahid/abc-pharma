import { useEffect, useState } from 'react';
import { dashboardAPI } from '../../services/api';
import StatsCards from './StatsCards';
import ProductionStatusChart from './ProductionStatusChart';
import MaterialConsumptionChart from './MaterialConsumptionChart';

const Dashboard = () => {
    const [stats, setStats] = useState(null);
    const [productionStatus, setProductionStatus] = useState(null);
    const [materialConsumption, setMaterialConsumption] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            setLoading(true);
            setError(null);

            const [statsRes, statusRes, consumptionRes] = await Promise.all([
                dashboardAPI.getStats(),
                dashboardAPI.getProductionStatus(),
                dashboardAPI.getMaterialConsumption(),
            ]);

            setStats(statsRes.data);
            setProductionStatus(statusRes.data);
            setMaterialConsumption(consumptionRes.data);
        } catch (err) {
            console.error('Error fetching dashboard data:', err);
            setError('Failed to load dashboard data. Please ensure the backend server is running.');
        } finally {
            setLoading(false);
        }
    };

    if (error) {
        return (
            <div className="flex items-center justify-center h-96">
                <div className="text-center">
                    <div className="text-red-500 text-lg font-semibold mb-2">Error</div>
                    <p className="text-gray-600">{error}</p>
                    <button
                        onClick={fetchDashboardData}
                        className="mt-4 btn-primary"
                    >
                        Retry
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Stats Cards */}
            <StatsCards stats={stats} loading={loading} />

            {/* Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <ProductionStatusChart data={productionStatus} loading={loading} />
                <MaterialConsumptionChart data={materialConsumption} loading={loading} />
            </div>

            {/* Info Section */}
            <div className="card-gradient">
                <h3 className="text-lg font-semibold text-gray-800 mb-3">
                    Quick Info
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div className="p-4 bg-blue-50 rounded-lg">
                        <p className="text-blue-700 font-medium">System Status</p>
                        <p className="text-blue-900 text-lg font-bold mt-1">Operational</p>
                    </div>
                    <div className="p-4 bg-green-50 rounded-lg">
                        <p className="text-green-700 font-medium">Database Connection</p>
                        <p className="text-green-900 text-lg font-bold mt-1">Connected</p>
                    </div>
                    <div className="p-4 bg-purple-50 rounded-lg">
                        <p className="text-purple-700 font-medium">API Status</p>
                        <p className="text-purple-900 text-lg font-bold mt-1">Active</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
