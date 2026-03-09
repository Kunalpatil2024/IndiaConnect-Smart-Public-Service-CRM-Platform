import { Complaint, ActivityItem, DashboardStats } from '../types';

export const mockComplaints: Complaint[] = [
  {
    id: 'CMP-2024-001',
    citizenName: 'Rajesh Kumar',
    category: 'Water Supply',
    location: 'Downtown District',
    assignedDepartment: 'Public Works',
    status: 'Pending',
    submittedDate: '2024-03-08',
    description: 'No water supply for 3 days in the area',
  },
  {
    id: 'CMP-2024-002',
    citizenName: 'Priya Sharma',
    category: 'Road Maintenance',
    location: 'Northside Area',
    assignedDepartment: 'Transportation',
    status: 'In Progress',
    submittedDate: '2024-03-07',
    description: 'Potholes on Main Street causing accidents',
  },
  {
    id: 'CMP-2024-003',
    citizenName: 'Amit Patel',
    category: 'Waste Management',
    location: 'Eastside District',
    assignedDepartment: 'Sanitation',
    status: 'Resolved',
    submittedDate: '2024-03-05',
    description: 'Garbage not collected for a week',
  },
  {
    id: 'CMP-2024-004',
    citizenName: 'Sunita Devi',
    category: 'Street Lighting',
    location: 'Westside Area',
    assignedDepartment: 'Public Works',
    status: 'Pending',
    submittedDate: '2024-03-08',
    description: 'Street lights not working on Oak Avenue',
  },
  {
    id: 'CMP-2024-005',
    citizenName: 'Vikram Singh',
    category: 'Park Maintenance',
    location: 'Central Park',
    assignedDepartment: 'Parks & Recreation',
    status: 'In Progress',
    submittedDate: '2024-03-06',
    description: 'Broken playground equipment needs repair',
  },
  {
    id: 'CMP-2024-006',
    citizenName: 'Anita Reddy',
    category: 'Water Supply',
    location: 'South District',
    assignedDepartment: 'Public Works',
    status: 'Resolved',
    submittedDate: '2024-03-04',
    description: 'Low water pressure in residential area',
  },
  {
    id: 'CMP-2024-007',
    citizenName: 'Suresh Gupta',
    category: 'Traffic Signals',
    location: 'Downtown District',
    assignedDepartment: 'Transportation',
    status: 'Pending',
    submittedDate: '2024-03-08',
    description: 'Traffic light malfunction at 5th and Main',
  },
  {
    id: 'CMP-2024-008',
    citizenName: 'Meera Joshi',
    category: 'Noise Complaint',
    location: 'Northside Area',
    assignedDepartment: 'Environmental Health',
    status: 'In Progress',
    submittedDate: '2024-03-07',
    description: 'Construction noise during prohibited hours',
  },
  {
    id: 'CMP-2024-009',
    citizenName: 'Ramesh Iyer',
    category: 'Sewage Issue',
    location: 'Eastside District',
    assignedDepartment: 'Public Works',
    status: 'Resolved',
    submittedDate: '2024-03-03',
    description: 'Sewage backup in basement',
  },
  {
    id: 'CMP-2024-010',
    citizenName: 'Lakshmi Nair',
    category: 'Sidewalk Repair',
    location: 'Westside Area',
    assignedDepartment: 'Transportation',
    status: 'Pending',
    submittedDate: '2024-03-08',
    description: 'Cracked sidewalk hazardous for pedestrians',
  },
];

export const mockActivities: ActivityItem[] = [
  {
    id: 'ACT-001',
    type: 'status_change',
    message: 'Complaint CMP-2024-003 status changed to Resolved',
    timestamp: '2024-03-09T10:30:00Z',
    user: 'Admin User',
  },
  {
    id: 'ACT-002',
    type: 'new_complaint',
    message: 'New complaint CMP-2024-010 submitted by Lakshmi Nair',
    timestamp: '2024-03-09T09:15:00Z',
    user: 'System',
  },
  {
    id: 'ACT-003',
    type: 'status_change',
    message: 'Complaint CMP-2024-005 assigned to Parks & Recreation',
    timestamp: '2024-03-09T08:45:00Z',
    user: 'Manager User',
  },
  {
    id: 'ACT-004',
    type: 'resolved',
    message: 'Complaint CMP-2024-006 resolved - Water pressure restored',
    timestamp: '2024-03-08T16:20:00Z',
    user: 'Admin User',
  },
  {
    id: 'ACT-005',
    type: 'new_complaint',
    message: 'New complaint CMP-2024-009 submitted by Ramesh Iyer',
    timestamp: '2024-03-08T14:10:00Z',
    user: 'System',
  },
  {
    id: 'ACT-006',
    type: 'status_change',
    message: 'Complaint CMP-2024-002 status updated to In Progress',
    timestamp: '2024-03-08T11:30:00Z',
    user: 'Supervisor User',
  },
];

export const dashboardStats: DashboardStats = {
  totalComplaints: 156,
  pendingComplaints: 42,
  inProgressComplaints: 38,
  resolvedComplaints: 76,
  totalTrend: 12,
  pendingTrend: -5,
  inProgressTrend: 8,
  resolvedTrend: 15,
};

export const complaintsByCategory = {
  labels: ['Water Supply', 'Road Maintenance', 'Waste Management', 'Street Lighting', 'Park Maintenance', 'Traffic Signals', 'Others'],
  data: [28, 35, 22, 18, 15, 12, 26],
};

export const complaintsByLocation = {
  labels: ['Downtown District', 'Northside Area', 'Eastside District', 'Westside Area', 'South District', 'Central Park'],
  data: [45, 32, 28, 25, 18, 8],
};

export const resolutionRateData = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
  data: [65, 68, 72, 70, 75, 78],
};
