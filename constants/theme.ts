import { Platform } from "react-native";

export const Colors = {
  background: "#FFFFFF",
  text: "#000000",
  textSecondary: "#8E8E93",
  textTertiary: "#636366",
  border: "#E5E5EA",
  surface: "#F2F2F7",
  green: "#3B9A47",
  greenLight: "#E8F5E9",
  greenDark: "#2D7A38",
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

export const Radius = {
  sm: 8,
  md: 12,
  lg: 16,
  pill: 20,
};

export const Fonts = {
  sans: Platform.select({
    ios: "System",
    default: "sans-serif",
  }),
  mono: Platform.select({
    ios: "Menlo",
    default: "monospace",
  }),
};
