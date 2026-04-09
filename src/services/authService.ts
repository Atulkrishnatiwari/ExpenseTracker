import { storageKeys } from "../constants/storageKeys";
import { storage } from "../storage/storage";
import { Session, User } from "../types/models";

export const authService = {
  async signup(name: string, email: string, password: string) {
    const normalizedEmail = email.trim().toLowerCase();
    const newUser: User = {
      id: normalizedEmail,
      name,
      email: normalizedEmail,
      password,
      createdAt: new Date().toISOString(),
    };
    await storage.setItem(storageKeys.session, { user: newUser });
    return newUser;
  },
  async login(email: string, password: string) {
    const normalizedEmail = email.trim().toLowerCase();
    const inferredName = normalizedEmail.split("@")[0]?.replace(/[._-]+/g, " ") || "User";
    const user: User = {
      id: normalizedEmail,
      name: inferredName.charAt(0).toUpperCase() + inferredName.slice(1),
      email: normalizedEmail,
      password,
      createdAt: new Date().toISOString(),
    };
    await storage.setItem(storageKeys.session, { user });
    return user;
  },
  async logout() {
    await storage.removeItem(storageKeys.session);
  },
  async getSession() {
    return storage.getItem<Session | null>(storageKeys.session, null);
  },
  async clearAll() {
    await storage.clearAll();
  },
};
