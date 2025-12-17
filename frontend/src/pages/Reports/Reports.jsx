import { useState } from 'react';
import { reportsAPI } from '../../services/api';
import { Calendar, Download } from 'lucide-react';
import { Line } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
);

const Reports = () => {
    const [activeTab, setActiveTab] = useState('daily');
    const [reportData, setReportData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [selectedDate, setSelectedDate] = useState(
        new Date().toISOString().split('T')[0]
    );

    const fetchDailyReport = async () => {
        setLoading(true);
        try {
            const response = await reportsAPI.daily({ date: selectedDate });
            setReportData(response.data);
        } catch (error) {
            console.error('Error fetching daily report:', error);
        } finally {
            setLoading(false);
        }
    };

    const fetchWeeklyReport = async () => {
        setLoading(true);
        try {
            const endDate = new Date(selectedDate);
            const startDate = new Date(endDate);
            startDate.setDate(endDate.getDate() - 6);

            const response = await reportsAPI.weekly({
                start_date: startDate.toISOString().split('T')[0],
                end_date: selectedDate,
            });
            setReportData(response.data);
        } catch (error) {
            console.error('Error fetching weekly report:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleGenerateReport = () => {
        if (activeTab === 'daily') {
            fetchDailyReport();
        } else {
            fetchWeeklyReport();
        }
    };

    const weeklyChartData = reportData?.daily_breakdown
        ? {
            labels: reportData.daily_breakdown.map((item) => item.date),
            datasets: [
                {
                    label: 'Production Batches',
                    data: reportData.daily_breakdown.map((item) => item.batch_count),
                    borderColor: 'rgb(59, 130, 246)',
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    tension: 0.3,
                },
            ],
        }
        : null;

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-gray-800">Reports</h1>
            </div>

            {/* Tabs */}
            <div className="border-b border-gray-200">
                <nav className="flex space-x-8">
                    <button
                        onClick={() => setActiveTab('daily')}
                        className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${activeTab === 'daily'
                                ? 'border-primary-500 text-primary-600'
                                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                            }`}
                    >
                        Daily Report
                    </button>
                    <button
                        onClick={() => setActiveTab('weekly')}
                        className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${activeTab === 'weekly'
                                ? 'border-primary-500 text-primary-600'
                                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                            }`}
                    >
                        Weekly Report
                    </button>
                </nav>
            </div>

            {/* Report Generator */}
            <div className="card-gradient">
                <div className="flex items-end space-x-4">
                    <div className="flex-1">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            <Calendar className="inline w-4 h-4 mr-1" />
                            {activeTab === 'daily' ? 'Select Date' : 'End Date (Week)'}
                        </label>
                        <input
                            type="date"
                            value={selectedDate}
                            onChange={(e) => setSelectedDate(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 
                       focus:ring-primary-500 focus:border-transparent"
                        />
                    </div>
                    <button
                        onClick={handleGenerateReport}
                        disabled={loading}
                        className="btn-primary flex items-center space-x-2"
                    >
                        <Download className="w-4 h-4" />
                        <span>{loading ? 'Generating...' : 'Generate Report'}</span>
                    </button>
                </div>
            </div>

            {/* Report Results */}
            {reportData && (
                <div className="space-y-6 animate-fadeIn">
                    {/* Summary Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="card bg-blue-50">
                            <p className="text-sm text-blue-700 font-medium">Total Batches</p>
                            <p className="text-3xl font-bold text-blue-900 mt-2">
                                {reportData.total_batches}
                            </p>
                        </div>
                        <div className="card bg-green-50">
                            <p className="text-sm text-green-700 font-medium">Completed</p>
                            <p className="text-3xl font-bold text-green-900 mt-2">
                                {reportData.completed_batches}
                            </p>
                        </div>
                        <div className="card bg-purple-50">
                            <p className="text-sm text-purple-700 font-medium">Total Quantity</p>
                            <p className="text-3xl font-bold text-purple-900 mt-2">
                                {reportData.total_quantity?.toLocaleString()}
                            </p>
                        </div>
                    </div>

                    {/* Weekly Chart */}
                    {activeTab === 'weekly' && weeklyChartData && (
                        <div className="card-gradient">
                            <h3 className="text-lg font-semibold text-gray-800 mb-4">
                                Weekly Trend
                            </h3>
                            <div className="h-64">
                                <Line
                                    data={weeklyChartData}
                                    options={{
                                        responsive: true,
                                        maintainAspectRatio: false,
                                        plugins: {
                                            legend: {
                                                display: false,
                                            },
                                        },
                                        scales: {
                                            y: {
                                                beginAtZero: true,
                                            },
                                        },
                                    }}
                                />
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default Reports;
