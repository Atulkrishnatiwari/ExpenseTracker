import AsyncStorage from "@react-native-async-storage/async-storage";

export const storage = {
  async getItem<T>(key: string, fallback: T) {
    const value = await AsyncStorage.getItem(key);
    if (!value) {
      return fallback;
    }
    return JSON.parse(value) as T;
  },
  async setItem<T>(key: string, value: T) {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  },
  async removeItem(key: string) {
    await AsyncStorage.removeItem(key);
  },
  async clearAll() {
    await AsyncStorage.clear();
  },
};
