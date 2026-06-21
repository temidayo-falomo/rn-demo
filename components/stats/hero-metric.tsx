import { StyleSheet, Text, View } from "react-native";

import { Colors, Fonts, Spacing } from "@/constants/theme";

type HeroMetricProps = {
  label: string;
  value: number;
  unit: string;
  description: string;
};

export function HeroMetric({ label, value, unit, description }: HeroMetricProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.valueRow}>
        <Text style={styles.value}>{value}</Text>
        <Text style={styles.unit}>{unit}</Text>
      </View>
      <Text style={styles.description}>{description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.sm,
  },
  label: {
    fontSize: 11,
    fontFamily: Fonts.mono,
    color: Colors.textSecondary,
    letterSpacing: 0.5,
  },
  valueRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 6,
  },
  value: {
    fontSize: 64,
    fontWeight: "700",
    color: Colors.text,
    letterSpacing: -2,
    lineHeight: 68,
  },
  unit: {
    fontSize: 22,
    fontWeight: "600",
    color: Colors.textSecondary,
    marginBottom: 10,
  },
  description: {
    fontSize: 17,
    color: Colors.textTertiary,
    lineHeight: 24,
  },
});
