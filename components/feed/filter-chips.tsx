import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { Colors, Radius, Spacing } from "@/constants/theme";

export type FilterChip = {
  id: string;
  label: string;
  count?: number;
};

type FilterChipsProps = {
  filters: FilterChip[];
  activeId: string;
  onSelect: (id: string) => void;
};

export function FilterChips({ filters, activeId, onSelect }: FilterChipsProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.scroll}
    >
      {filters.map((filter) => {
        const isActive = filter.id === activeId;

        return (
          <Pressable
            key={filter.id}
            onPress={() => onSelect(filter.id)}
            style={[styles.chip, isActive && styles.chipActive]}
          >
            <Text style={[styles.label, isActive && styles.labelActive]}>
              {filter.label}
            </Text>
            {filter.count !== undefined && (
              <Text
                style={[styles.count, isActive && styles.countActive]}
              >
                {filter.count}
              </Text>
            )}
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    gap: Spacing.sm,
    paddingRight: Spacing.md,
  },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: Radius.pill,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.background,
  },
  chipActive: {
    backgroundColor: Colors.text,
    borderColor: Colors.text,
  },
  label: {
    fontSize: 14,
    fontWeight: "500",
    color: Colors.text,
  },
  labelActive: {
    color: Colors.background,
  },
  count: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  countActive: {
    color: "rgba(255,255,255,0.7)",
  },
});
