'use client';

import { Clock, CheckCircle, FilePlus, AlertCircle } from 'lucide-react';
import { mockActivities } from '../data/mock-data';
import { formatTimeAgo } from '@/lib/utils';
import { cn } from '@/lib/utils';

const activityIcons = {
  status_change: <AlertCircle className="w-4 h-4" />,
  new_complaint: <FilePlus className="w-4 h-4" />,
  resolved: <CheckCircle className="w-4 h-4" />,
};

const activityColors = {
  status_change: 'bg-blue-100 text-blue-600',
  new_complaint: 'bg-orange-100 text-orange-600',
  resolved: 'bg-green-100 text-green-600',
};

export default function ActivityFeed() {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
      <div className="p-6 border-b border-slate-200">
        <h2 className="text-lg font-semibold text-slate-900">Activity Feed</h2>
        <p className="text-sm text-slate-500 mt-1">Latest updates and actions</p>
      </div>

      <div className="p-4">
        <div className="space-y-4">
          {mockActivities.map((activity, index) => (
            <div key={activity.id} className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className={cn('w-10 h-10 rounded-full flex items-center justify-center', activityColors[activity.type])}>
                  {activityIcons[activity.type]}
                </div>
                {index < mockActivities.length - 1 && (
                  <div className="w-0.5 h-full bg-slate-200 mt-2"></div>
                )}
              </div>

              <div className="flex-1 pb-4">
                <p className="text-sm text-slate-700 leading-relaxed">
                  {activity.message}
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-xs text-slate-500">by {activity.user}</span>
                  <span className="text-slate-300">•</span>
                  <span className="text-xs text-slate-400 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {formatTimeAgo(activity.timestamp)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="p-4 border-t border-slate-200">
        <button className="w-full py-2 text-sm text-blue-600 hover:text-blue-700 font-medium hover:bg-blue-50 rounded-lg transition-colors">
          View All Activity
        </button>
      </div>
    </div>
  );
}
