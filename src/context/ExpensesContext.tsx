import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { expensesService } from "../services/expensesService";
import { Expense, TransactionType } from "../types/models";
import { createId } from "../utils/id";
import { toIsoDate } from "../utils/date";
import { useAuth } from "./AuthContext";

type ExpenseInput = {
  title: string;
  amount: number;
  category: string;
  type: TransactionType;
  date: string;
};

type ExpensesContextValue = {
  expenses: Expense[];
  loading: boolean;
  addExpense: (input: ExpenseInput) => Promise<void>;
  updateExpense: (id: string, input: ExpenseInput) => Promise<void>;
  deleteExpense: (id: string) => Promise<void>;
  clearExpenses: () => Promise<void>;
  getExpenseById: (id: string) => Expense | undefined;
};

const ExpensesContext = createContext<ExpensesContextValue | undefined>(undefined);

export const ExpensesProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const { user } = useAuth();
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);

  const loadExpenses = useCallback(async () => {
    if (!user?.id) {
      setExpenses([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    const stored = await expensesService.getExpenses(user.id);
    setExpenses(stored);
    setLoading(false);
  }, [user?.id]);

  useEffect(() => {
    loadExpenses();
  }, [loadExpenses]);

  const persist = useCallback(
    async (nextExpenses: Expense[]) => {
      if (!user?.id) {
        return;
      }
      setExpenses(nextExpenses);
      await expensesService.saveExpenses(user.id, nextExpenses);
    },
    [user?.id]
  );

  const addExpense = useCallback(
    async (input: ExpenseInput) => {
      const newExpense: Expense = {
        id: createId(),
        title: input.title,
        amount: input.amount,
        category: input.category,
        type: input.type,
        date: toIsoDate(input.date),
        createdAt: new Date().toISOString(),
      };
      const next = [newExpense, ...expenses];
      await persist(next);
    },
    [expenses, persist]
  );

  const updateExpense = useCallback(
    async (id: string, input: ExpenseInput) => {
      const next = expenses.map(expense =>
        expense.id === id
          ? {
              ...expense,
              title: input.title,
              amount: input.amount,
              category: input.category,
              type: input.type,
              date: toIsoDate(input.date),
            }
          : expense
      );
      await persist(next);
    },
    [expenses, persist]
  );

  const deleteExpense = useCallback(
    async (id: string) => {
      const next = expenses.filter(expense => expense.id !== id);
      await persist(next);
    },
    [expenses, persist]
  );

  const clearExpenses = useCallback(async () => {
    if (!user?.id) {
      return;
    }
    setExpenses([]);
    await expensesService.clearExpenses(user.id);
  }, [user?.id]);

  const getExpenseById = useCallback(
    (id: string) => expenses.find(expense => expense.id === id),
    [expenses]
  );

  const value = useMemo(
    () => ({
      expenses,
      loading,
      addExpense,
      updateExpense,
      deleteExpense,
      clearExpenses,
      getExpenseById,
    }),
    [expenses, loading, addExpense, updateExpense, deleteExpense, clearExpenses, getExpenseById]
  );

  return <ExpensesContext.Provider value={value}>{children}</ExpensesContext.Provider>;
};

export const useExpenses = () => {
  const context = useContext(ExpensesContext);
  if (!context) {
    throw new Error("useExpenses must be used within ExpensesProvider");
  }
  return context;
};
