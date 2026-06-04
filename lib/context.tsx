'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Customer, Campaign, MetricPoint, DashboardSummary } from './types';
import { mockCustomers, mockCampaigns, mockMetricHistory, defaultSummary } from './mock-data';

interface AppContextType {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  customers: Customer[];
  campaigns: Campaign[];
  summary: DashboardSummary;
  importCustomers: (newCustomers: Omit<Customer, 'id' | 'riskScore' | 'riskCategory' | 'status' | 'joinedDate' | 'avatar' | 'riskFactors'>[]) => void;
  createCampaign: (campaign: Omit<Campaign, 'id' | 'createdAt'>) => Campaign;
  updateCampaignStatus: (id: string, status: 'Draft' | 'Sent') => void;
  getCustomerMetricHistory: (customerId: string) => MetricPoint[];
  triggerAISimulation: (customerId: string, offer: string, type: string) => Promise<{ subject: string; body: string }>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [customers, setCustomers] = useState<Customer[]>(mockCustomers);
  const [campaigns, setCampaigns] = useState<Campaign[]>(mockCampaigns);
  const [summary, setSummary] = useState<DashboardSummary>(defaultSummary(mockCustomers));

  // Initialize theme from system preference or localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem('retention-theme');
    if (savedTheme === 'light' || savedTheme === 'dark') {
      setTheme(savedTheme);
      document.documentElement.classList.toggle('dark', savedTheme === 'dark');
    } else {
      const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      setTheme(systemDark ? 'dark' : 'light');
      document.documentElement.classList.toggle('dark', systemDark);
    }
  }, []);

  // Update summary whenever customers list changes
  useEffect(() => {
    setSummary(defaultSummary(customers));
  }, [customers]);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    localStorage.setItem('retention-theme', nextTheme);
    document.documentElement.classList.toggle('dark', nextTheme === 'dark');
  };

  const importCustomers = (newCustomersList: Omit<Customer, 'id' | 'riskScore' | 'riskCategory' | 'status' | 'joinedDate' | 'avatar' | 'riskFactors'>[]) => {
    const parsed: Customer[] = newCustomersList.map((c, index) => {
      // Calculate a deterministic but randomized risk score based on tickets, spend and logins
      const baseLogins = c.loginFrequency30d;
      const tickets = c.openTickets;
      let score = 50;
      
      if (baseLogins < 5) score += 30;
      else if (baseLogins > 25) score -= 20;
      
      score += tickets * 10;
      score = Math.max(10, Math.min(99, score)); // clamp between 10 and 99

      const category = score >= 70 ? 'High' : score >= 40 ? 'Medium' : 'Low';
      const factors: string[] = [];
      if (baseLogins < 8) factors.push(`Low monthly active log-ins (${baseLogins} in past 30 days)`);
      if (tickets > 2) factors.push(`Excessive support volume (${tickets} open tickets)`);
      if (c.usageScore < 45) factors.push(`Core platform feature utilization is low (${c.usageScore}%)`);

      const id = `cust-${customers.length + index + 1}`;
      
      // Inject some mock history for this new customer
      mockMetricHistory[id] = [
        { date: "Feb", usageScore: Math.min(100, c.usageScore + 15), loginFrequency: Math.min(30, c.loginFrequency30d + 5), openTickets: Math.max(0, tickets - 1), monthlySpend: c.monthlySpend },
        { date: "Mar", usageScore: Math.min(100, c.usageScore + 8), loginFrequency: Math.min(30, c.loginFrequency30d + 2), openTickets: tickets, monthlySpend: c.monthlySpend },
        { date: "Apr", usageScore: c.usageScore, loginFrequency: c.loginFrequency30d, openTickets: tickets, monthlySpend: c.monthlySpend }
      ];

      const avatarIndex = (customers.length + index) % 8;
      const avatarUrls = [
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150",
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150",
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150",
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150",
        "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150",
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150",
        "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150"
      ];
      const avatar = avatarUrls[avatarIndex];

      return {
        ...c,
        avatar,
        id,
        riskScore: score,
        riskCategory: category as any,
        riskFactors: factors.length > 0 ? factors : ["Unscheduled account review due"],
        status: 'Active',
        joinedDate: new Date().toISOString().split('T')[0]
      };
    });

    setCustomers(prev => [...parsed, ...prev]);
  };

  const createCampaign = (campaignData: Omit<Campaign, 'id' | 'createdAt'>) => {
    const newCamp: Campaign = {
      ...campaignData,
      id: `camp-${campaigns.length + 1}`,
      createdAt: new Date().toISOString()
    };
    setCampaigns(prev => [newCamp, ...prev]);
    return newCamp;
  };

  const updateCampaignStatus = (id: string, status: 'Draft' | 'Sent') => {
    setCampaigns(prev =>
      prev.map(c => (c.id === id ? {
        ...c,
        status,
        sentAt: status === 'Sent' ? new Date().toISOString() : undefined,
        stats: status === 'Sent' ? { sent: 1, opened: 0, clicked: 0, converted: 0 } : undefined
      } : c))
    );
  };

  const getCustomerMetricHistory = (customerId: string): MetricPoint[] => {
    return mockMetricHistory[customerId] || mockMetricHistory['default'];
  };

  // Simulates Gemini generative AI text matching the specific customer churn reasons
  const triggerAISimulation = async (customerId: string, offer: string, type: string): Promise<{ subject: string; body: string }> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const customer = customers.find(c => c.id === customerId);
        if (!customer) {
          resolve({
            subject: "Special Offer from RetentionAI",
            body: `Hello,\n\nWe would love to extend a special discount: ${offer}. Please check your account dashboard.`
          });
          return;
        }

        const name = customer.name.split(' ')[0];
        let subject = "";
        let body = "";

        if (type === 'Email') {
          subject = `Exclusive Partner Update: A personal offer for ${customer.company}`;
          body = `Hi ${name},\n\nI hope you are doing well. I am reaching out from RetentionAI because we value our partnership with ${customer.company} immensely.\n\nLooking at your recent usage metrics, we noticed a dip in active seats, and we'd love to help you get the most out of our platform. We're committed to making sure your experience is seamless.\n\nTo help support your team, we'd like to offer: ${offer}.\n\nCould we jump on a quick 10-minute call next Tuesday at 2 PM to walk through some of your goals and make sure your support needs are met?\n\nWarm regards,\n\nAccount Management Lead\nRetentionAI`;
        } else if (type === 'Discount') {
          subject = `Action Required: Renew your contract at ${customer.company} (Special Discount Inside)`;
          body = `Dear ${customer.name},\n\nWe appreciate ${customer.company} choosing our platform as your analytics foundation. \n\nAs you approach your renewal date, we want to make it even easier to continue growing with us. We have applied a custom promotion code to your account:\n\n🎉 ${offer.toUpperCase()} \n\nThis will automatically apply to your next invoice once confirmed. You can verify this inside your Billing Settings under 'Applied Discounts'.\n\nIf you have any questions or would like to schedule a custom team onboarding refresher, please reply directly to this email.\n\nBest regards,\nBilling and Finance Team`;
        } else if (type === 'Tutorial') {
          subject = `Maximize your workspace efficiency at ${customer.company}`;
          body = `Hi ${name},\n\nWe noticed you have some active items on your support board and wanted to provide immediate help. Our Customer Engineering team has recorded a custom 3-minute video walkthrough tailored to your workspace goals:\n\n🎥 Access custom onboarding tutorial here.\n\nIn addition, we would love to offer ${offer} to ensure your engineers have all the support they need to connect their data streams.\n\nThank you,\nCustomer Success Department`;
        } else {
          subject = `Feedback Request: Help us improve your experience at ${customer.company}`;
          body = `Hi ${name},\n\nWe notice that your platform activity has slowed down recently, and we want to understand how we can make our product better for you and the team at ${customer.company}.\n\nYour feedback is invaluable. Would you be open to sharing your thoughts via a short 3-question survey? \n\nIn appreciation of your time, we are offering: ${offer} upon completion.\n\nSubmit Feedback Survey Here: [Link]\n\nBest,\nProduct Leadership Team`;
        }

        resolve({ subject, body });
      }, 1000); // 1-second delay for realistic AI feel
    });
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        customers,
        campaigns,
        summary,
        importCustomers,
        createCampaign,
        updateCampaignStatus,
        getCustomerMetricHistory,
        triggerAISimulation
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
