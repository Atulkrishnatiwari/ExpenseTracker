import { useMemo } from "react";
import { Expense } from "../types/models";

export const useExpensesStats = (expenses: Expense[]) =>
  useMemo(() => {
    const income = expenses
      .filter(expense => expense.type === "income")
      .reduce((sum, item) => sum + item.amount, 0);
    const expenseTotal = expenses
      .filter(expense => expense.type === "expense")
      .reduce((sum, item) => sum + item.amount, 0);
    const balance = income - expenseTotal;
    return { income, expenseTotal, balance };
  }, [expenses]);
