import { Feather } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { Colors, Fonts, Radius, Spacing } from "@/constants/theme";

type ListControlsProps = {
  summary: string;
  onSortPress?: () => void;
};

export function ListControls({ summary, onSortPress }: ListControlsProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.summary}>{summary}</Text>
      <Pressable onPress={onSortPress} style={styles.sortButton} hitSlop={8}>
        <Text style={styles.sortLabel}>Sort</Text>
        <View style={styles.sortIcon}>
          <Feather name="chevron-down" size={14} color={Colors.textSecondary} />
        </View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  summary: {
    fontSize: 11,
    fontWeight: "600",
    letterSpacing: 0.5,
    color: Colors.textSecondary,
    fontFamily: Fonts.mono,
  },
  sortButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  sortLabel: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  sortIcon: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.surface,
  },
});
