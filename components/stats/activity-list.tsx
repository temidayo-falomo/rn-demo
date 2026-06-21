import { Feather, Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { Colors, Fonts, Radius, Spacing } from "@/constants/theme";

export type ActivityItem = {
  id: string;
  title: string;
  subtitle: string;
  timestamp: string;
  type: "given" | "received";
};

type ActivityListProps = {
  items: ActivityItem[];
  onViewAll?: () => void;
};

function ActivityIcon({ type }: { type: ActivityItem["type"] }) {
  if (type === "given") {
    return (
      <View style={[styles.iconBox, styles.iconGiven]}>
        <Feather name="arrow-up-right" size={14} color={Colors.greenDark} />
      </View>
    );
  }

  return (
    <View style={[styles.iconBox, styles.iconReceived]}>
      <Ionicons name="checkmark" size={14} color={Colors.text} />
    </View>
  );
}

export function ActivityList({ items, onViewAll }: ActivityListProps) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Recent activity</Text>
        <Pressable onPress={onViewAll} hitSlop={8}>
          <Text style={styles.viewAll}>view all →</Text>
        </Pressable>
      </View>

      <View style={styles.list}>
        {items.map((item, index) => (
          <View key={item.id}>
            <View style={styles.row}>
              <ActivityIcon type={item.type} />
              <View style={styles.content}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.subtitle}>{item.subtitle}</Text>
              </View>
              <Text style={styles.timestamp}>{item.timestamp}</Text>
            </View>
            {index < items.length - 1 && <View style={styles.divider} />}
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.md,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: "600",
    color: Colors.text,
  },
  viewAll: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  list: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.lg,
    overflow: "hidden",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.md,
    gap: Spacing.md,
  },
  iconBox: {
    width: 32,
    height: 32,
    borderRadius: Radius.sm,
    alignItems: "center",
    justifyContent: "center",
  },
  iconGiven: {
    backgroundColor: Colors.greenLight,
  },
  iconReceived: {
    backgroundColor: Colors.surface,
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
    fontFamily: Fonts.mono,
  },
  timestamp: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: Colors.border,
    marginLeft: 56,
  },
});
