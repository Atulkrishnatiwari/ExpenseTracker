import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { theme } from "../constants/theme";
import { typography } from "../constants/typography";

type EmptyStateProps = {
  title: string;
  description?: string;
};

export const EmptyState: React.FC<EmptyStateProps> = ({ title, description }) => (
  <View style={styles.container}>
    <Text style={styles.title}>{title}</Text>
    {description ? <Text style={styles.description}>{description}</Text> : null}
  </View>
);

const styles = StyleSheet.create({
  container: {
    padding: theme.spacing.lg,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
    alignItems: "center",
    gap: theme.spacing.xs,
  },
  title: {
    fontFamily: typography.heading,
    fontSize: 16,
    color: theme.colors.textPrimary,
  },
  description: {
    fontFamily: typography.body,
    fontSize: 14,
    color: theme.colors.textSecondary,
    textAlign: "center",
  },
});
