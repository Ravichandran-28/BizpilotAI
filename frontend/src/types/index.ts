export interface User {
  id: number;
  email: str;
  full_name: string;
  role: 'Admin' | 'Executive' | 'Business Analyst' | 'Manager';
  is_active: boolean;
}

export interface ExecutiveKPIs {
  revenue: number;
  profit: number;
  orders_count: number;
  customers_count: number;
  growth_rate: number;
  conversion_rate: number;
  average_order_value: number;
  customer_retention_rate: number;
  net_profit_margin: number;
  operating_expenses: number;
  inventory_total_value: number;
  monthly_target_percentage: number;
}

export interface AIResponse {
  prompt: string;
  answer: string;
  executive_summary: string;
  key_insights: string[];
  recommended_actions: string[];
  chart_data?: any;
}

export interface Recommendation {
  id: number;
  title: string;
  category: string;
  description: string;
  business_impact: string;
  confidence_score: number;
  recommended_action: string;
  status: 'Active' | 'Approved' | 'Dismissed';
}
