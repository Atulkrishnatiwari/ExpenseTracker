import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { theme } from "../constants/theme";
import { typography } from "../constants/typography";

type SectionHeaderProps = {
  title: string;
  action?: React.ReactNode;
};

export const SectionHeader: React.FC<SectionHeaderProps> = ({ title, action }) => (
  <View style={styles.container}>
    <Text style={styles.title}>{title}</Text>
    {action ? <View>{action}</View> : null}
  </View>
);

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: theme.spacing.md,
  },
  title: {
    fontFamily: typography.heading,
    fontSize: 18,
    color: theme.colors.textPrimary,
  },
});
