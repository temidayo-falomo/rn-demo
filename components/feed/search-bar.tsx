import { Feather } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { Colors, Fonts, Radius, Spacing } from "@/constants/theme";

type SearchBarProps = {
  placeholder: string;
  onPress?: () => void;
};

export function SearchBar({ placeholder, onPress }: SearchBarProps) {
  return (
    <Pressable onPress={onPress} style={styles.container}>
      <Feather name="search" size={16} color={Colors.textSecondary} />
      <Text style={styles.placeholder}>{placeholder}</Text>
      <View style={styles.shortcut}>
        <Text style={styles.shortcutText}>/</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    paddingHorizontal: Spacing.md,
    paddingVertical: 12,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.background,
  },
  placeholder: {
    flex: 1,
    fontSize: 15,
    color: Colors.textSecondary,
  },
  shortcut: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.surface,
  },
  shortcutText: {
    fontSize: 13,
    color: Colors.textSecondary,
    fontFamily: Fonts.mono,
  },
});
