import { Feather } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { Colors, Radius, Spacing } from "@/constants/theme";

type AnnouncementBannerProps = {
  title: string;
  subtitle: string;
  onPress?: () => void;
};

export function AnnouncementBanner({
  title,
  subtitle,
  onPress,
}: AnnouncementBannerProps) {
  return (
    <Pressable onPress={onPress} style={styles.container}>
      <View style={styles.dot} />
      <View style={styles.content}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
      </View>
      <Feather name="arrow-right" size={16} color={Colors.green} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    padding: Spacing.md,
    borderRadius: Radius.lg,
    backgroundColor: Colors.greenLight,
    borderWidth: 1,
    borderColor: "#C8E6C9",
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.green,
  },
  content: {
    flex: 1,
    gap: 2,
  },
  title: {
    fontSize: 15,
    fontWeight: "600",
    color: Colors.text,
  },
  subtitle: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
});
