export interface Customer {
  id: string;
  name: string;
  email: string;
  avatar: string;
  company: string;
  industry: string;
  riskScore: number; // 0 to 100
  riskCategory: 'High' | 'Medium' | 'Low';
  riskFactors: string[];
  usageScore: number; // 0 to 100
  loginFrequency30d: number; // number of logins in 30 days
  openTickets: number;
  monthlySpend: number;
  lifetimeValue: number;
  lastActiveDate: string;
  status: 'Active' | 'Churned';
  joinedDate: string;
}

export interface MetricPoint {
  date: string;
  usageScore: number;
  loginFrequency: number;
  openTickets: number;
  monthlySpend: number;
}

export interface Campaign {
  id: string;
  customerId?: string;
  customerName?: string; // cohort name or individual name
  targetCohort?: string;  // e.g. "High Risk Enterprise", "All High Risk"
  name: string;
  type: 'Email' | 'Discount' | 'Tutorial' | 'Feedback Call';
  status: 'Draft' | 'Sent';
  subject: string;
  body: string;
  discountOffer: string; // e.g. "15% off for 3 months"
  createdAt: string;
  sentAt?: string;
  stats?: {
    sent: number;
    opened: number;
    clicked: number;
    converted: number;
  };
}

export interface DashboardSummary {
  totalCustomers: number;
  avgRiskScore: number;
  highRiskCount: number;
  mediumRiskCount: number;
  lowRiskCount: number;
  revenueAtRisk: number;
  retainedCount: number;
  retentionRate: number;
}
