import { StyleSheet, Text, View } from "react-native";

import { Colors, Fonts, Radius, Spacing } from "@/constants/theme";

type MonthData = {
  label: string;
  value: number;
  isActive?: boolean;
};

type MonthChartProps = {
  months: MonthData[];
};

const MAX_BAR_HEIGHT = 48;

export function MonthChart({ months }: MonthChartProps) {
  const maxValue = Math.max(...months.map((m) => m.value));

  return (
    <View style={styles.container}>
      <Text style={styles.label}>YOUR MONTH</Text>
      <View style={styles.chart}>
        {months.map((month) => {
          const barHeight = (month.value / maxValue) * MAX_BAR_HEIGHT;
          const isActive = month.isActive;

          return (
            <View key={month.label} style={styles.column}>
              <View style={styles.barTrack}>
                <View
                  style={[
                    styles.bar,
                    { height: Math.max(barHeight, 4) },
                    isActive ? styles.barActive : styles.barInactive,
                  ]}
                />
              </View>
              <Text style={[styles.monthLabel, isActive && styles.monthLabelActive]}>
                {month.label}
              </Text>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    gap: Spacing.md,
  },
  label: {
    fontSize: 11,
    fontFamily: Fonts.mono,
    color: Colors.textSecondary,
    letterSpacing: 0.5,
  },
  chart: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    gap: Spacing.sm,
  },
  column: {
    flex: 1,
    alignItems: "center",
    gap: Spacing.sm,
  },
  barTrack: {
    height: MAX_BAR_HEIGHT,
    justifyContent: "flex-end",
    width: "100%",
  },
  bar: {
    width: "100%",
    borderRadius: 4,
  },
  barActive: {
    backgroundColor: Colors.green,
  },
  barInactive: {
    backgroundColor: Colors.surface,
  },
  monthLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  monthLabelActive: {
    color: Colors.green,
    fontWeight: "600",
  },
});
