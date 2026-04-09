import { storageKeys } from "../constants/storageKeys";
import { storage } from "../storage/storage";
import { Expense } from "../types/models";

const getKey = (userId: string) => `${storageKeys.expensesPrefix}${userId}`;

export const expensesService = {
  async getExpenses(userId: string) {
    return storage.getItem<Expense[]>(getKey(userId), []);
  },
  async saveExpenses(userId: string, expenses: Expense[]) {
    await storage.setItem(getKey(userId), expenses);
  },
  async clearExpenses(userId: string) {
    await storage.removeItem(getKey(userId));
  },
};
