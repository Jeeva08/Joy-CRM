
export type LeadStatus = 'New' | 'Contacted' | 'Proposal Sent' | 'Negotiation';
export type DealStage = 'New' | 'Proposal' | 'Negotiation' | 'Won' | 'Lost';
export type TaskStatus = 'Pending' | 'In Progress' | 'Completed';
export type Page = 'dashboard' | 'leads' | 'contacts' | 'deals' | 'tasks' | 'reports' | 'ai' | 'settings';
export type Theme = 'light' | 'dark';

export interface Lead {
  id: number;
  name: string;
  source: string;
  status: LeadStatus;
  value: number;
  dateAdded: string;
}

export interface Contact {
  id: number;
  name: string;
  company: string;
  email: string;
  phone: string;
  lifetimeValue: number;
}

export interface Task {
  id: number;
  title: string;
  dueDate: string;
  status: TaskStatus;
  assignedTo: string;
}

export interface Deal {
  id: number;
  title: string;
  value: number;
  stage: DealStage;
  contactName: string;
}

export interface RevenueData {
  month: string;
  revenue: number;
}

export interface LeadSourceData {
  source: string;
  count: number;
}

export interface AIChatMessage {
  role: 'user' | 'model';
  content: string;
}