import React from "react";
import { Alert, StyleSheet, Text, View } from "react-native";
import { AppButton } from "../../components/AppButton";
import { Card } from "../../components/Card";
import { ScreenContainer } from "../../components/ScreenContainer";
import { theme } from "../../constants/theme";
import { typography } from "../../constants/typography";
import { useAuth } from "../../context/AuthContext";
import { useExpenses } from "../../context/ExpensesContext";

export const ProfileScreen: React.FC = () => {
  const { user, logout, clearAll } = useAuth();
  const { expenses, clearExpenses } = useExpenses();

  const confirmClear = () => {
    Alert.alert("Clear all data", "This will remove all your expenses.", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Clear",
        style: "destructive",
        onPress: async () => {
          await clearExpenses();
        },
      },
    ]);
  };

  const confirmResetAll = () => {
    Alert.alert("Clear all data", "This will clear account data and sign you out.", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Clear",
        style: "destructive",
        onPress: async () => {
          await clearExpenses();
          await clearAll();
        },
      },
    ]);
  };

  return (
    <ScreenContainer scroll>
      <Text style={styles.title}>Profile</Text>
      <Text style={styles.subtitle}>Manage your account and data.</Text>

      <Card style={styles.card}>
        <Text style={styles.label}>Name</Text>
        <Text style={styles.value}>{user?.name ?? ""}</Text>
        <Text style={styles.label}>Email</Text>
        <Text style={styles.value}>{user?.email ?? ""}</Text>
        <Text style={styles.label}>Transactions</Text>
        <Text style={styles.value}>{expenses.length}</Text>
      </Card>

      <View style={styles.actions}>
        <AppButton title="Clear expense data" variant="secondary" onPress={confirmClear} />
        <AppButton title="Logout" onPress={logout} />
        <AppButton title="Clear all data" variant="danger" onPress={confirmResetAll} />
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  title: {
    fontFamily: typography.display,
    fontSize: 26,
    color: theme.colors.textPrimary,
  },
  subtitle: {
    marginTop: theme.spacing.xs,
    marginBottom: theme.spacing.lg,
    fontFamily: typography.body,
    fontSize: 14,
    color: theme.colors.textSecondary,
  },
  card: {
    marginBottom: theme.spacing.lg,
  },
  label: {
    fontFamily: typography.body,
    fontSize: 12,
    color: theme.colors.textSecondary,
    marginTop: theme.spacing.sm,
  },
  value: {
    fontFamily: typography.heading,
    fontSize: 16,
    color: theme.colors.textPrimary,
  },
  actions: {
    gap: theme.spacing.md,
  },
});
