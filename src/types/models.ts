export type TransactionType = "income" | "expense";

export type CategoryOption = {
  key: string;
  label: string;
};

export type User = {
  id: string;
  name: string;
  email: string;
  password: string;
  createdAt: string;
};

export type Session = {
  user: User;
};

export type Expense = {
  id: string;
  title: string;
  amount: number;
  category: string;
  type: TransactionType;
  date: string;
  createdAt: string;
};
