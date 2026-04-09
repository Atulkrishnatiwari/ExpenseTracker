import React from "react";
import { FlatList, StyleSheet, View } from "react-native";
import { Expense } from "../types/models";
import { TransactionItem } from "./TransactionItem";
import { EmptyState } from "./EmptyState";
import { theme } from "../constants/theme";

type TransactionListProps = {
  data: Expense[];
  onSelect?: (expenseId: string) => void;
  emptyTitle?: string;
};

export const TransactionList: React.FC<TransactionListProps> = ({
  data,
  onSelect,
  emptyTitle = "No transactions yet",
}) => (
  <View style={styles.container}>
    {data.length === 0 ? (
      <EmptyState
        title={emptyTitle}
        description="Start by adding an income or expense to see it here."
      />
    ) : (
      <FlatList
        data={data}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TransactionItem expense={item} onPress={() => onSelect?.(item.id)} />
        )}
        scrollEnabled={false}
      />
    )}
  </View>
);

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.sm,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
});
