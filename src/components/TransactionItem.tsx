import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { theme } from "../constants/theme";
import { typography } from "../constants/typography";
import { Expense } from "../types/models";
import { formatAmountWithSign } from "../utils/format";
import { formatDate } from "../utils/date";

type TransactionItemProps = {
  expense: Expense;
  onPress?: () => void;
};

export const TransactionItem: React.FC<TransactionItemProps> = ({ expense, onPress }) => (
  <Pressable onPress={onPress} style={({ pressed }) => [styles.container, pressed && styles.pressed]}>
    <View style={styles.left}>
      <Text style={styles.title}>{expense.title}</Text>
      <Text style={styles.meta}>
        {expense.category} · {formatDate(expense.date)}
      </Text>
    </View>
    <Text
      style={[
        styles.amount,
        expense.type === "expense" ? styles.expense : styles.income,
      ]}
    >
      {formatAmountWithSign(expense.amount, expense.type)}
    </Text>
  </Pressable>
);

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  pressed: {
    opacity: 0.7,
  },
  left: {
    flex: 1,
    marginRight: theme.spacing.md,
  },
  title: {
    fontFamily: typography.heading,
    fontSize: 16,
    color: theme.colors.textPrimary,
  },
  meta: {
    fontFamily: typography.body,
    fontSize: 12,
    color: theme.colors.textSecondary,
    marginTop: 2,
  },
  amount: {
    fontFamily: typography.heading,
    fontSize: 16,
  },
  income: {
    color: theme.colors.income,
  },
  expense: {
    color: theme.colors.expense,
  },
});
