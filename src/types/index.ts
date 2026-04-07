export interface Transaction {
  id: string;
  amount: number;
  category: string;
  date: string;
  description?: string;
  paymentMethod?: string;
  isRecurring: boolean;
  recurringPattern?: RecurringPattern;
  type: "expense" | "income";
}

export interface RecurringPattern {
  frequency: "daily" | "weekly" | "monthly" | "yearly";
  interval: number; // e.g., every 2 weeks
  endDate?: string;
}

export interface Category {
  id: string;
  name: string;
  type: "expense" | "income";
  color: string;
  icon: string;
}

export interface Currency {
  code: string;
  name: string;
  symbol: string;
  rate: number; // exchange rate to base currency
}

export interface PaymentMethod {
  id: string;
  name: string;
  type: "cash" | "card" | "bank" | "digital" | "other";
}

export interface AppSettings {
  selectedCurrency: string;
  baseCurrency: string;
  dateFormat: string;
  theme: "light" | "dark" | "auto";
}

export interface Balance {
  totalIncome: number;
  totalExpenses: number;
  balance: number;
  currency: string;
}

