import {
  Customer,
  Campaign,
  MetricPoint,
  DashboardSummary
} from './types';

export const mockCustomers: Customer[] = [
  {
    id: "cust-1",
    name: "Sarah Jenkins",
    email: "sjenkins@acme-corp.com",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150",
    company: "Acme Corporation",
    industry: "SaaS",
    riskScore: 84,
    riskCategory: "High",
    riskFactors: [
      "Login frequency decreased by 45% in last 30 days",
      "3 open high-priority support tickets",
      "No usage of key collaboration features"
    ],
    usageScore: 35,
    loginFrequency30d: 6,
    openTickets: 3,
    monthlySpend: 1200,
    lifetimeValue: 28400,
    lastActiveDate: "2026-06-02",
    status: "Active",
    joinedDate: "2024-05-15"
  },
  {
    id: "cust-2",
    name: "David Chen",
    email: "d.chen@globex.io",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
    company: "Globex Industries",
    industry: "Finance",
    riskScore: 72,
    riskCategory: "High",
    riskFactors: [
      "Credit card near expiration date",
      "Unresolved billing dispute",
      "Adoption rate dropped below 20%"
    ],
    usageScore: 42,
    loginFrequency30d: 12,
    openTickets: 1,
    monthlySpend: 3400,
    lifetimeValue: 98000,
    lastActiveDate: "2026-05-30",
    status: "Active",
    joinedDate: "2023-11-01"
  },
  {
    id: "cust-3",
    name: "Elena Rostova",
    email: "elena@hooli.xyz",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150",
    company: "Hooli",
    industry: "EdTech",
    riskScore: 48,
    riskCategory: "Medium",
    riskFactors: [
      "Moderate decrease in core feature utilization",
      "Zero account management touchpoints for 90 days"
    ],
    usageScore: 58,
    loginFrequency30d: 18,
    openTickets: 0,
    monthlySpend: 850,
    lifetimeValue: 12200,
    lastActiveDate: "2026-06-04",
    status: "Active",
    joinedDate: "2025-02-14"
  },
  {
    id: "cust-4",
    name: "Marcus Aurelius",
    email: "marcus@rome.net",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150",
    company: "Pax Romana Ltd",
    industry: "Logistics",
    riskScore: 18,
    riskCategory: "Low",
    riskFactors: [],
    usageScore: 92,
    loginFrequency30d: 45,
    openTickets: 0,
    monthlySpend: 2500,
    lifetimeValue: 75000,
    lastActiveDate: "2026-06-04",
    status: "Active",
    joinedDate: "2023-01-20"
  },
  {
    id: "cust-5",
    name: "Jane Smith",
    email: "jsmith@umbrella-corp.org",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150",
    company: "Umbrella Corp",
    industry: "Healthcare",
    riskScore: 91,
    riskCategory: "High",
    riskFactors: [
      "Login frequency down to 0 in past 14 days",
      "Competitor search activity detected via integrations",
      "Contract renewal date in 30 days"
    ],
    usageScore: 12,
    loginFrequency30d: 1,
    openTickets: 4,
    monthlySpend: 5000,
    lifetimeValue: 145000,
    lastActiveDate: "2026-05-21",
    status: "Active",
    joinedDate: "2022-08-10"
  },
  {
    id: "cust-6",
    name: "Peter Gibbons",
    email: "peter@initech.com",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150",
    company: "Initech",
    industry: "SaaS",
    riskScore: 56,
    riskCategory: "Medium",
    riskFactors: [
      "Slight increase in customer support volume",
      "Decline in active user seat count"
    ],
    usageScore: 61,
    loginFrequency30d: 14,
    openTickets: 2,
    monthlySpend: 1500,
    lifetimeValue: 36000,
    lastActiveDate: "2026-06-03",
    status: "Active",
    joinedDate: "2024-09-18"
  },
  {
    id: "cust-7",
    name: "Alice Vance",
    email: "alice@blackmesa.org",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150",
    company: "Black Mesa",
    industry: "SaaS",
    riskScore: 12,
    riskCategory: "Low",
    riskFactors: [],
    usageScore: 89,
    loginFrequency30d: 28,
    openTickets: 0,
    monthlySpend: 6200,
    lifetimeValue: 185000,
    lastActiveDate: "2026-06-04",
    status: "Active",
    joinedDate: "2023-04-12"
  },
  {
    id: "cust-8",
    name: "Bruce Wayne",
    email: "bruce@wayne-ent.com",
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150",
    company: "Wayne Enterprises",
    industry: "Finance",
    riskScore: 23,
    riskCategory: "Low",
    riskFactors: [],
    usageScore: 82,
    loginFrequency30d: 20,
    openTickets: 0,
    monthlySpend: 12000,
    lifetimeValue: 350000,
    lastActiveDate: "2026-06-04",
    status: "Active",
    joinedDate: "2021-03-05"
  }
];

export const mockMetricHistory: Record<string, MetricPoint[]> = {
  "cust-1": [
    { date: "Jan", usageScore: 80, loginFrequency: 24, openTickets: 0, monthlySpend: 1200 },
    { date: "Feb", usageScore: 75, loginFrequency: 20, openTickets: 1, monthlySpend: 1200 },
    { date: "Mar", usageScore: 62, loginFrequency: 15, openTickets: 2, monthlySpend: 1200 },
    { date: "Apr", usageScore: 48, loginFrequency: 10, openTickets: 4, monthlySpend: 1200 },
    { date: "May", usageScore: 35, loginFrequency: 6, openTickets: 3, monthlySpend: 1200 }
  ],
  "cust-2": [
    { date: "Jan", usageScore: 68, loginFrequency: 20, openTickets: 0, monthlySpend: 3400 },
    { date: "Feb", usageScore: 70, loginFrequency: 22, openTickets: 0, monthlySpend: 3400 },
    { date: "Mar", usageScore: 55, loginFrequency: 18, openTickets: 1, monthlySpend: 3400 },
    { date: "Apr", usageScore: 45, loginFrequency: 14, openTickets: 2, monthlySpend: 3400 },
    { date: "May", usageScore: 42, loginFrequency: 12, openTickets: 1, monthlySpend: 3400 }
  ],
  "cust-5": [
    { date: "Jan", usageScore: 55, loginFrequency: 15, openTickets: 1, monthlySpend: 5000 },
    { date: "Feb", usageScore: 48, loginFrequency: 12, openTickets: 2, monthlySpend: 5000 },
    { date: "Mar", usageScore: 30, loginFrequency: 8, openTickets: 2, monthlySpend: 5000 },
    { date: "Apr", usageScore: 18, loginFrequency: 4, openTickets: 3, monthlySpend: 5000 },
    { date: "May", usageScore: 12, loginFrequency: 1, openTickets: 4, monthlySpend: 5000 }
  ],
  "cust-6": [
    { date: "Jan", usageScore: 72, loginFrequency: 20, openTickets: 1, monthlySpend: 1500 },
    { date: "Feb", usageScore: 70, loginFrequency: 18, openTickets: 0, monthlySpend: 1500 },
    { date: "Mar", usageScore: 68, loginFrequency: 17, openTickets: 2, monthlySpend: 1500 },
    { date: "Apr", usageScore: 63, loginFrequency: 15, openTickets: 1, monthlySpend: 1500 },
    { date: "May", usageScore: 61, loginFrequency: 14, openTickets: 2, monthlySpend: 1500 }
  ],
  "default": [
    { date: "Jan", usageScore: 75, loginFrequency: 20, openTickets: 0, monthlySpend: 1000 },
    { date: "Feb", usageScore: 78, loginFrequency: 22, openTickets: 1, monthlySpend: 1000 },
    { date: "Mar", usageScore: 74, loginFrequency: 19, openTickets: 0, monthlySpend: 1050 },
    { date: "Apr", usageScore: 76, loginFrequency: 21, openTickets: 1, monthlySpend: 1050 },
    { date: "May", usageScore: 75, loginFrequency: 20, openTickets: 0, monthlySpend: 1100 }
  ]
};

export const mockCampaigns: Campaign[] = [
  {
    id: "camp-1",
    targetCohort: "High Risk Customers",
    name: "VIP Retention Reachout",
    type: "Email",
    status: "Sent",
    subject: "Personalized Support & Exclusive Offer from RetentionAI",
    body: "Hi {name},\n\nWe noticed you have had some open support tickets lately, and we want to ensure you are getting the absolute best experience with our platform. I've personally verified that our team is looking into your active issues.\n\nAs a token of our appreciation, we'd like to offer you 20% off for the next 3 months. Click below to activate.\n\nBest,\nCustomer Success Team",
    discountOffer: "20% off for 3 months",
    createdAt: "2026-05-15T10:00:00Z",
    sentAt: "2026-05-15T12:00:00Z",
    stats: {
      sent: 25,
      opened: 22,
      clicked: 14,
      converted: 8
    }
  },
  {
    id: "camp-2",
    targetCohort: "Acme Corporation",
    customerId: "cust-1",
    customerName: "Sarah Jenkins",
    name: "Sarah Jenkins Personalized Tutorial Offer",
    type: "Tutorial",
    status: "Draft",
    subject: "1-on-1 Workspace Optimization Call",
    body: "Hi Sarah,\n\nI noticed you haven't had a chance to explore our new team collaboration features at Acme Corporation. I'd love to invite you to a brief 15-minute screen share to show you how other SaaS teams are saving up to 10 hours a week.\n\nYou can book a slot that works best for you here: [Link].\n\nThanks,\nRetentionAI Success Team",
    discountOffer: "Free 1-on-1 Consultation",
    createdAt: "2026-06-03T14:30:00Z"
  }
];

export const defaultSummary = (customers: Customer[]): DashboardSummary => {
  const activeCustomers = customers.filter(c => c.status === 'Active');
  const total = activeCustomers.length;
  if (total === 0) {
    return {
      totalCustomers: 0,
      avgRiskScore: 0,
      highRiskCount: 0,
      mediumRiskCount: 0,
      lowRiskCount: 0,
      revenueAtRisk: 0,
      retainedCount: 0,
      retentionRate: 0
    };
  }

  let totalRisk = 0;
  let high = 0;
  let medium = 0;
  let low = 0;
  let revAtRisk = 0;

  activeCustomers.forEach(c => {
    totalRisk += c.riskScore;
    if (c.riskScore >= 70) {
      high++;
      revAtRisk += c.monthlySpend;
    } else if (c.riskScore >= 40) {
      medium++;
      revAtRisk += c.monthlySpend * 0.4; // 40% of spend is considered "at risk" for medium category
    } else {
      low++;
    }
  });

  const avgRisk = Math.round(totalRisk / total);
  
  // Count how many we've 'retained' (low risk or successfully engaged drafts that went to sent and customers didn't churn)
  const retained = activeCustomers.filter(c => c.riskScore < 40).length;
  const rate = Math.round((retained / total) * 100);

  return {
    totalCustomers: total,
    avgRiskScore: avgRisk,
    highRiskCount: high,
    mediumRiskCount: medium,
    lowRiskCount: low,
    revenueAtRisk: Math.round(revAtRisk),
    retainedCount: retained,
    retentionRate: rate
  };
};
