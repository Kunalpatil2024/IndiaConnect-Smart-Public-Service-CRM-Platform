'use client';

import { FileText, Clock, Loader2, CheckCircle2, TrendingUp, TrendingDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { dashboardStats } from '../data/mock-data';

interface StatCardProps {
  title: string;
  value: number;
  trend: number;
  icon: React.ReactNode;
  color: 'blue' | 'orange' | 'indigo' | 'green';
}

const colorStyles = {
  blue: {
    bg: 'bg-blue-50',
    icon: 'text-blue-600',
    border: 'border-blue-200',
  },
  orange: {
    bg: 'bg-orange-50',
    icon: 'text-orange-600',
    border: 'border-orange-200',
  },
  indigo: {
    bg: 'bg-indigo-50',
    icon: 'text-indigo-600',
    border: 'border-indigo-200',
  },
  green: {
    bg: 'bg-green-50',
    icon: 'text-green-600',
    border: 'border-green-200',
  },
};

function StatCard({ title, value, trend, icon, color }: StatCardProps) {
  const styles = colorStyles[color];
  const isPositive = trend >= 0;

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500 mb-1">{title}</p>
          <h3 className="text-3xl font-bold text-slate-900">{value.toLocaleString()}</h3>
          <div className="flex items-center gap-1 mt-2">
            {isPositive ? (
              <TrendingUp className="w-4 h-4 text-green-500" />
            ) : (
              <TrendingDown className="w-4 h-4 text-red-500" />
            )}
            <span className={cn(
              'text-sm font-medium',
              isPositive ? 'text-green-600' : 'text-red-600'
            )}>
              {isPositive ? '+' : ''}{trend}%
            </span>
            <span className="text-sm text-slate-400">vs last month</span>
          </div>
        </div>
        <div className={cn('p-3 rounded-xl', styles.bg)}>
          <span className={styles.icon}>{icon}</span>
        </div>
      </div>
    </div>
  );
}

export default function DashboardCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatCard
        title="Total Complaints"
        value={dashboardStats.totalComplaints}
        trend={dashboardStats.totalTrend}
        icon={<FileText className="w-6 h-6" />}
        color="blue"
      />
      <StatCard
        title="Pending"
        value={dashboardStats.pendingComplaints}
        trend={dashboardStats.pendingTrend}
        icon={<Clock className="w-6 h-6" />}
        color="orange"
      />
      <StatCard
        title="In Progress"
        value={dashboardStats.inProgressComplaints}
        trend={dashboardStats.inProgressTrend}
        icon={<Loader2 className="w-6 h-6" />}
        color="indigo"
      />
      <StatCard
        title="Resolved"
        value={dashboardStats.resolvedComplaints}
        trend={dashboardStats.resolvedTrend}
        icon={<CheckCircle2 className="w-6 h-6" />}
        color="green"
      />
    </div>
  );
}
