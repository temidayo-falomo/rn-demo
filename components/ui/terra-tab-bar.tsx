import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Colors, Radius, Spacing } from "@/constants/theme";

const TABS = [
  { name: "feed", label: "Feed" },
  { name: "new", label: "New" },
  { name: "inbox", label: "Inbox" },
  { name: "stats", label: "Stats" },
] as const;

export function TerraTabBar({ state, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  console.log(state, "state");

  return (
    <View
      style={[styles.container, { paddingBottom: Math.max(insets.bottom, 8) }]}
    >
      <View style={styles.bar}>
        {TABS.map((tab, index) => {
          const isFocused = state.index === index;

          return (
            <Pressable
              key={tab.name}
              accessibilityRole="button"
              accessibilityState={isFocused ? { selected: true } : {}}
              onPress={() => {
                const route = state.routes[index];
                if (!isFocused) {
                  navigation.navigate(route.name);
                }
              }}
              style={[styles.tab, isFocused && styles.tabActive]}
            >
              <View
                style={[
                  styles.dot,
                  isFocused ? styles.dotActive : styles.dotInactive,
                ]}
              />
              <Text style={[styles.label, isFocused && styles.labelActive]}>
                {tab.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.background,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: Colors.border,
  },
  bar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    paddingHorizontal: Spacing.sm,
    paddingTop: Spacing.sm,
  },
  tab: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.pill,
  },
  tabActive: {
    borderWidth: 1,
    borderColor: Colors.border,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  dotActive: {
    backgroundColor: Colors.green,
  },
  dotInactive: {
    backgroundColor: Colors.textSecondary,
  },
  label: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  labelActive: {
    color: Colors.text,
    fontWeight: "600",
  },
});
