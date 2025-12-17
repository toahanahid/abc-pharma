import { Bar } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
);

const MaterialConsumptionChart = ({ data, loading }) => {
    if (loading) {
        return (
            <div className="card-gradient h-96 flex items-center justify-center">
                <div className="animate-pulse text-gray-400">Loading chart...</div>
            </div>
        );
    }

    const chartData = {
        labels: data?.map(item => item.material?.name || 'Unknown') || [],
        datasets: [
            {
                label: 'Quantity Used',
                data: data?.map(item => parseFloat(item.total_used)) || [],
                backgroundColor: 'rgba(34, 197, 94, 0.8)',
                borderColor: 'rgba(34, 197, 94, 1)',
                borderWidth: 1,
                borderRadius: 6,
                barThickness: 30,
            },
        ],
    };

    const options = {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false,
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
                        const material = data[context.dataIndex]?.material;
                        const value = context.parsed.x;
                        return `${value.toFixed(2)} ${material?.unit || ''}`;
                    },
                },
            },
        },
        scales: {
            x: {
                beginAtZero: true,
                grid: {
                    color: 'rgba(0, 0, 0, 0.05)',
                },
                ticks: {
                    font: {
                        size: 11,
                    },
                },
            },
            y: {
                grid: {
                    display: false,
                },
                ticks: {
                    font: {
                        size: 11,
                    },
                },
            },
        },
        animation: {
            duration: 1000,
            easing: 'easeInOutQuart',
        },
    };

    return (
        <div className="card-gradient animate-fadeIn">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Top Materials Consumption
            </h3>
            <div className="h-80">
                <Bar data={chartData} options={options} />
            </div>
        </div>
    );
};

export default MaterialConsumptionChart;
