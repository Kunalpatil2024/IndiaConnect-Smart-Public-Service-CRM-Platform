export type ComplaintStatus = 'Pending' | 'In Progress' | 'Resolved';

export interface Complaint {
  id: string;
  citizenName: string;
  category: string;
  location: string;
  assignedDepartment: string;
  status: ComplaintStatus;
  submittedDate: string;
  description: string;
}

export interface ActivityItem {
  id: string;
  type: 'status_change' | 'new_complaint' | 'resolved';
  message: string;
  timestamp: string;
  user: string;
}

export interface DashboardStats {
  totalComplaints: number;
  pendingComplaints: number;
  inProgressComplaints: number;
  resolvedComplaints: number;
  totalTrend: number;
  pendingTrend: number;
  inProgressTrend: number;
  resolvedTrend: number;
}

export interface ChartData {
  labels: string[];
  data: number[];
}

export interface NavItem {
  label: string;
  href: string;
  icon: string;
}
