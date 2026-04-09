import React from "react";
import { StyleSheet, View, ViewProps } from "react-native";
import { theme } from "../constants/theme";

export const Card: React.FC<ViewProps> = ({ style, children, ...props }) => (
  <View {...props} style={[styles.card, style]}>
    {children}
  </View>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    ...theme.shadow,
  },
});
