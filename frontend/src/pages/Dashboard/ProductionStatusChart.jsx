import { Doughnut } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend,
} from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

const ProductionStatusChart = ({ data, loading }) => {
    if (loading) {
        return (
            <div className="card-gradient h-96 flex items-center justify-center">
                <div className="animate-pulse text-gray-400">Loading chart...</div>
            </div>
        );
    }

    const statusColors = {
        pending: '#fbbf24',
        in_progress: '#3b82f6',
        completed: '#22c55e',
        cancelled: '#ef4444',
    };

    const chartData = {
        labels: data?.map(item => item.status.replace('_', ' ').toUpperCase()) || [],
        datasets: [
            {
                label: 'Production Count',
                data: data?.map(item => item.count) || [],
                backgroundColor: data?.map(item => statusColors[item.status]) || [],
                borderColor: '#ffffff',
                borderWidth: 2,
                hoverOffset: 10,
            },
        ],
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'bottom',
                labels: {
                    padding: 20,
                    font: {
                        size: 12,
                        family: 'Inter',
                    },
                    usePointStyle: true,
                    pointStyle: 'circle',
                },
            },
            tooltip: {
                backgroundColor: 'rgba(0, 0, 0, 0.8)',
                padding: 12,
                titleFont: {
                    size: 14,
                    weight: 'bold',
                },
                bodyFont: {
                    size: 13,
                },
                callbacks: {
                    label: function (context) {
                        const label = context.label || '';
                        const value = context.parsed || 0;
                        const total = context.dataset.data.reduce((a, b) => a + b, 0);
                        const percentage = ((value / total) * 100).toFixed(1);
                        return `${label}: ${value} (${percentage}%)`;
                    },
                },
            },
        },
        animation: {
            animateRotate: true,
            animateScale: true,
        },
    };

    return (
        <div className="card-gradient animate-fadeIn">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Production Status Distribution
            </h3>
            <div className="h-80">
                <Doughnut data={chartData} options={options} />
            </div>
        </div>
    );
};

export default ProductionStatusChart;
