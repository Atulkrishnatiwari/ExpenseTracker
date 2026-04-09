import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { theme } from "../constants/theme";
import { typography } from "../constants/typography";
import { CategoryOption } from "../types/models";

type CategorySelectorProps = {
  label: string;
  options: CategoryOption[];
  value: string;
  onChange: (value: string) => void;
};

export const CategorySelector: React.FC<CategorySelectorProps> = ({
  label,
  options,
  value,
  onChange,
}) => (
  <View style={styles.container}>
    <Text style={styles.label}>{label}</Text>
    <View style={styles.options}>
      {options.map(option => {
        const selected = option.label === value || option.key === value;
        return (
          <Pressable
            key={option.key}
            onPress={() => onChange(option.label)}
            style={({ pressed }) => [
              styles.chip,
              selected ? styles.chipSelected : null,
              pressed ? styles.chipPressed : null,
            ]}
          >
            <Text style={[styles.chipText, selected ? styles.chipTextSelected : null]}>
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    marginBottom: theme.spacing.md,
  },
  label: {
    marginBottom: theme.spacing.xs,
    fontFamily: typography.heading,
    color: theme.colors.textPrimary,
    fontSize: 14,
  },
  options: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: theme.spacing.sm,
  },
  chip: {
    paddingVertical: theme.spacing.xs,
    paddingHorizontal: theme.spacing.md,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
  },
  chipSelected: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  chipPressed: {
    opacity: 0.8,
  },
  chipText: {
    fontFamily: typography.body,
    color: theme.colors.textPrimary,
    fontSize: 13,
  },
  chipTextSelected: {
    color: theme.colors.surface,
  },
});
