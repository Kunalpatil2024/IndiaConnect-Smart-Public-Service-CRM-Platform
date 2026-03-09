'use client';

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement,
} from 'chart.js';
import { Bar, Pie, Line } from 'react-chartjs-2';
import { complaintsByCategory, complaintsByLocation, resolutionRateData } from '../data/mock-data';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement
);

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'bottom' as const,
      labels: {
        usePointStyle: true,
        padding: 20,
        font: {
          size: 12,
        },
      },
    },
  },
};

const barOptions = {
  ...chartOptions,
  plugins: {
    ...chartOptions.plugins,
    title: {
      display: true,
      text: 'Complaints by Category',
      font: {
        size: 16,
        weight: 'bold',
      },
      padding: {
        bottom: 20,
      },
    },
  },
  scales: {
    y: {
      beginAtZero: true,
      grid: {
        color: 'rgba(0, 0, 0, 0.05)',
      },
    },
    x: {
      grid: {
        display: false,
      },
    },
  },
};

const pieOptions = {
  ...chartOptions,
  plugins: {
    ...chartOptions.plugins,
    title: {
      display: true,
      text: 'Complaints by Location',
      font: {
        size: 16,
        weight: 'bold',
      },
      padding: {
        bottom: 20,
      },
    },
  },
};

const lineOptions = {
  ...chartOptions,
  plugins: {
    ...chartOptions.plugins,
    title: {
      display: true,
      text: 'Resolution Rate Trend',
      font: {
        size: 16,
        weight: 'bold',
      },
      padding: {
        bottom: 20,
      },
    },
  },
  scales: {
    y: {
      beginAtZero: false,
      min: 50,
      max: 100,
      grid: {
        color: 'rgba(0, 0, 0, 0.05)',
      },
      ticks: {
        callback: function(value: number) {
          return value + '%';
        },
      },
    },
    x: {
      grid: {
        display: false,
      },
    },
  },
};

export default function AnalyticsSection() {
  const categoryData = {
    labels: complaintsByCategory.labels,
    datasets: [
      {
        label: 'Complaints',
        data: complaintsByCategory.data,
        backgroundColor: [
          'rgba(59, 130, 246, 0.8)',
          'rgba(16, 185, 129, 0.8)',
          'rgba(245, 158, 11, 0.8)',
          'rgba(239, 68, 68, 0.8)',
          'rgba(139, 92, 246, 0.8)',
          'rgba(236, 72, 153, 0.8)',
          'rgba(107, 114, 128, 0.8)',
        ],
        borderColor: [
          'rgb(59, 130, 246)',
          'rgb(16, 185, 129)',
          'rgb(245, 158, 11)',
          'rgb(239, 68, 68)',
          'rgb(139, 92, 246)',
          'rgb(236, 72, 153)',
          'rgb(107, 114, 128)',
        ],
        borderWidth: 1,
        borderRadius: 6,
      },
    ],
  };

  const locationData = {
    labels: complaintsByLocation.labels,
    datasets: [
      {
        data: complaintsByLocation.data,
        backgroundColor: [
          'rgba(59, 130, 246, 0.8)',
          'rgba(16, 185, 129, 0.8)',
          'rgba(245, 158, 11, 0.8)',
          'rgba(239, 68, 68, 0.8)',
          'rgba(139, 92, 246, 0.8)',
          'rgba(236, 72, 153, 0.8)',
        ],
        borderColor: [
          'rgb(59, 130, 246)',
          'rgb(16, 185, 129)',
          'rgb(245, 158, 11)',
          'rgb(239, 68, 68)',
          'rgb(139, 92, 246)',
          'rgb(236, 72, 153)',
        ],
        borderWidth: 1,
      },
    ],
  };

  const resolutionData = {
    labels: resolutionRateData.labels,
    datasets: [
      {
        label: 'Resolution Rate (%)',
        data: resolutionRateData.data,
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        tension: 0.4,
        fill: true,
        pointBackgroundColor: 'rgb(59, 130, 246)',
        pointBorderColor: 'white',
        pointBorderWidth: 2,
        pointRadius: 5,
        pointHoverRadius: 7,
      },
    ],
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Complaints by Category */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
        <div className="h-72">
          <Bar data={categoryData} options={barOptions} />
        </div>
      </div>

      {/* Complaints by Location */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
        <div className="h-72">
          <Pie data={locationData} options={pieOptions} />
        </div>
      </div>

      {/* Resolution Rate */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
        <div className="h-72">
          <Line data={resolutionData} options={lineOptions} />
        </div>
      </div>
    </div>
  );
}
