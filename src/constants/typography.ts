import { Platform } from "react-native";

export const typography = {
  display: Platform.select({
    ios: "AvenirNext-Bold",
    android: "sans-serif-condensed",
    default: "System",
  }),
  heading: Platform.select({
    ios: "AvenirNext-DemiBold",
    android: "sans-serif-medium",
    default: "System",
  }),
  body: Platform.select({
    ios: "AvenirNext-Regular",
    android: "sans-serif",
    default: "System",
  }),
  mono: Platform.select({
    ios: "Menlo",
    android: "monospace",
    default: "System",
  }),
};
