import { Pressable, StyleSheet, Text, View } from "react-native";

import { Colors, Fonts, Radius, Spacing } from "@/constants/theme";

type FeedHeaderProps = {
  address: string;
  initials: string;
  onCommandPress?: () => void;
  onAvatarPress?: () => void;
};

export function FeedHeader({
  address,
  initials,
  onCommandPress,
  onAvatarPress,
}: FeedHeaderProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.address}>{address}</Text>

      <View style={styles.titleRow}>
        <Text style={styles.title}>Feed</Text>
        <View style={styles.actions}>
          <Pressable
            onPress={onCommandPress}
            style={styles.commandButton}
            hitSlop={8}
          >
            <Text style={styles.commandText}>⌘K</Text>
          </Pressable>
          <Pressable onPress={onAvatarPress} hitSlop={8}>
            <View style={styles.avatar}>
              <Text style={styles.initials}>{initials}</Text>
            </View>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.sm,
  },
  address: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  title: {
    fontSize: 34,
    fontWeight: "700",
    color: Colors.text,
    letterSpacing: -0.5,
  },
  actions: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  commandButton: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: Radius.sm,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.background,
  },
  commandText: {
    fontSize: 13,
    color: Colors.textSecondary,
    fontFamily: Fonts.mono,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  initials: {
    fontSize: 13,
    fontWeight: "700",
    color: Colors.text,
  },
});
