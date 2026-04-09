import { colors } from "./colors";
import { spacing } from "./spacing";

export const theme = {
  colors,
  spacing,
  radius: {
    sm: 10,
    md: 16,
    lg: 22,
    xl: 28,
  },
  shadow: {
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 1,
    shadowRadius: 20,
    elevation: 6,
  },
};
