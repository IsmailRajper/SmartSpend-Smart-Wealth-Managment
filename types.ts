
export enum TransactionType {
  INCOME = 'INCOME',
  EXPENSE = 'EXPENSE'
}

export enum Category {
  HOUSING = 'Housing',
  FOOD = 'Food',
  ENTERTAINMENT = 'Entertainment',
  SALARY = 'Salary',
  OTHER = 'Other'
}

export interface Transaction {
  id: string;
  amount: number;
  category: Category;
  type: TransactionType;
  date: string;
  description: string;
}

export interface SavingsGoal {
  id: string;
  name: string;
  target: number;
  current: number;
  color: string;
}

export interface UserProfile {
  uid: string;
  name: string;
  avatar: string;
  email: string;
}

export interface AppState {
  transactions: Transaction[];
  savingsGoals: SavingsGoal[];
  isPremium: boolean;
  isAuthenticated: boolean;
  userProfile: UserProfile | null;
  theme: 'light' | 'dark';
}
