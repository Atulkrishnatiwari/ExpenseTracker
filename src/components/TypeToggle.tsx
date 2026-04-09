import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { theme } from "../constants/theme";
import { typography } from "../constants/typography";
import { TransactionType } from "../types/models";

type TypeToggleProps = {
  value: TransactionType;
  onChange: (value: TransactionType) => void;
};

export const TypeToggle: React.FC<TypeToggleProps> = ({ value, onChange }) => (
  <View style={styles.container}>
    {["expense", "income"].map(type => {
      const selected = value === type;
      return (
        <Pressable
          key={type}
          onPress={() => onChange(type as TransactionType)}
          style={({ pressed }) => [
            styles.option,
            selected ? styles.optionSelected : null,
            pressed ? styles.optionPressed : null,
          ]}
        >
          <Text style={[styles.optionText, selected ? styles.optionTextSelected : null]}>
            {type === "expense" ? "Expense" : "Income"}
          </Text>
        </Pressable>
      );
    })}
  </View>
);

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: theme.spacing.sm,
    marginBottom: theme.spacing.md,
  },
  option: {
    flex: 1,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    alignItems: "center",
    backgroundColor: theme.colors.surface,
  },
  optionSelected: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  optionPressed: {
    opacity: 0.85,
  },
  optionText: {
    fontFamily: typography.heading,
    fontSize: 14,
    color: theme.colors.textPrimary,
  },
  optionTextSelected: {
    color: theme.colors.surface,
  },
});
