import { Pressable, StyleSheet, Text, View } from "react-native";

import { Colors, Fonts, Radius, Spacing } from "@/constants/theme";

type ProfileHeaderProps = {
  address: string;
  name: string;
  initials: string;
  memberSince: string;
  rating?: string;
  onSettingsPress?: () => void;
};

export function ProfileHeader({
  address,
  name,
  initials,
  memberSince,
  rating,
  onSettingsPress,
}: ProfileHeaderProps) {
  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <Text style={styles.address}>{address}</Text>
        <Pressable onPress={onSettingsPress} hitSlop={8}>
          <Text style={styles.settings}>Settings</Text>
        </Pressable>
      </View>

      <Text style={styles.title}>You</Text>

      <View style={styles.profileRow}>
        <View style={styles.avatar}>
          <Text style={styles.initials}>{initials}</Text>
        </View>
        <View style={styles.profileInfo}>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.meta}>
            {memberSince
              ? `member since ${memberSince}${rating ? ` · ${rating}★` : ""}`
              : rating
                ? `${rating}★`
                : ""}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.md,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  address: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  settings: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  title: {
    fontSize: 34,
    fontWeight: "700",
    color: Colors.text,
    letterSpacing: -0.5,
  },
  profileRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: Radius.md,
    backgroundColor: Colors.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  initials: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.text,
  },
  profileInfo: {
    gap: 4,
  },
  name: {
    fontSize: 17,
    fontWeight: "600",
    color: Colors.text,
  },
  meta: {
    fontSize: 13,
    color: Colors.textSecondary,
    fontFamily: Fonts.mono,
  },
});
