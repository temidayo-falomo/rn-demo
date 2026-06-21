import { Pressable, StyleSheet, Text, View } from "react-native";

import { Colors, Fonts, Radius, Spacing } from "@/constants/theme";

export type ListingItem = {
  id: string;
  title: string;
  category: string;
  apartment: string;
  floorDelta: string;
  timeAgo: string;
  price: string | "free";
  thumbnailColor: string;
  isNew?: boolean;
};

type ListingRowProps = {
  item: ListingItem;
  onPress?: () => void;
};

export function ListingRow({ item, onPress }: ListingRowProps) {
  const isFree = item.price === "free";

  return (
    <Pressable onPress={onPress} style={styles.row}>
      <View style={[styles.thumbnail, { backgroundColor: item.thumbnailColor }]} />
      <View style={styles.content}>
        <View style={styles.titleRow}>
          <Text style={styles.title} numberOfLines={1}>
            {item.title}
          </Text>
          {item.isNew && <View style={styles.newDot} />}
        </View>
        <Text style={styles.meta}>
          {item.category} · {item.apartment} · {item.floorDelta} · {item.timeAgo}
        </Text>
      </View>
      <Text style={[styles.price, isFree && styles.priceFree]}>
        {isFree ? "free" : item.price}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  thumbnail: {
    width: 56,
    height: 56,
    borderRadius: Radius.md,
  },
  content: {
    flex: 1,
    gap: 4,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  title: {
    flexShrink: 1,
    fontSize: 15,
    fontWeight: "600",
    color: Colors.text,
  },
  newDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.green,
  },
  meta: {
    fontSize: 13,
    color: Colors.textSecondary,
    fontFamily: Fonts.mono,
  },
  price: {
    fontSize: 15,
    fontWeight: "700",
    color: Colors.text,
  },
  priceFree: {
    color: Colors.green,
  },
});
