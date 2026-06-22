import { useRouter } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { AnnouncementBanner } from "@/components/feed/announcement-banner";
import { FeedHeader } from "@/components/feed/feed-header";
import { FilterChips } from "@/components/feed/filter-chips";
import { ListControls } from "@/components/feed/list-controls";
import { ListingRow, ListingItem } from "@/components/feed/listing-item";
import { SearchBar } from "@/components/feed/search-bar";
import { Colors, Spacing } from "@/constants/theme";
import { useProfile } from "@/hooks/use-profile";

const FILTERS = [
  { id: "all", label: "All", count: 47 },
  { id: "free", label: "Free", count: 22 },
  { id: "sale", label: "Sale", count: 25 },
  { id: "food", label: "Food" },
  { id: "my-floor", label: "My floor" },
  { id: "tools", label: "Tools" },
];

const LISTINGS: ListingItem[] = [
  {
    id: "1",
    title: "Ceramic planter, large",
    category: "home",
    apartment: "Apt 4B",
    floorDelta: "+1 floor",
    timeAgo: "12m",
    price: "free",
    thumbnailColor: "#D4EDDA",
    isNew: true,
  },
  {
    id: "2",
    title: "Le Creuset 5.5qt dutch",
    category: "kitchen",
    apartment: "Apt 2A",
    floorDelta: "-1 floor",
    timeAgo: "2h",
    price: "$45",
    thumbnailColor: "#F5D5C8",
  },
  {
    id: "3",
    title: "Sourdough starter, 6yrs",
    category: "food",
    apartment: "Apt 3D",
    floorDelta: "0 floor",
    timeAgo: "3h",
    price: "free",
    thumbnailColor: "#F5F0E8",
    isNew: true,
  },
  {
    id: "4",
    title: "IKEA Poäng chair, birch",
    category: "furn.",
    apartment: "Apt 5C",
    floorDelta: "+2 floor",
    timeAgo: "5h",
    price: "$30",
    thumbnailColor: "#E8E8ED",
  },
  {
    id: "5",
    title: "4 lbs sweet potatoes",
    category: "food",
    apartment: "Apt 1F",
    floorDelta: "-2 floor",
    timeAgo: "6h",
    price: "free",
    thumbnailColor: "#D6E4F0",
  },
  {
    id: "6",
    title: "6 paperback novels",
    category: "media",
    apartment: "Apt 3A",
    floorDelta: "0 floor",
    timeAgo: "1d",
    price: "$10",
    thumbnailColor: "#E8E8ED",
  },
];

export default function FeedScreen() {
  const router = useRouter();
  const { address, initials, loading } = useProfile();
  const [activeFilter, setActiveFilter] = useState("all");

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        stickyHeaderIndices={[1]}
      >
        {loading ? (
          <ActivityIndicator color={Colors.green} style={styles.headerLoader} />
        ) : (
          <FeedHeader
            address={address}
            initials={initials}
            onAvatarPress={() => router.push("/auth")}
          />
        )}

        <View style={styles.stickySection}>
          <SearchBar placeholder="Search 47 listings" />
          <FilterChips
            filters={FILTERS}
            activeId={activeFilter}
            onSelect={setActiveFilter}
          />
        </View>

        <AnnouncementBanner
          title="Move-out season · floors 5–7"
          subtitle="18 new this week · 11 free"
        />

        <ListControls summary="6 OF 47 · BY PROXIMITY" />

        <View style={styles.list}>
          {LISTINGS.map((item) => (
            <ListingRow key={item.id} item={item} />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.xl,
    gap: Spacing.md,
  },
  stickySection: {
    gap: Spacing.md,
    backgroundColor: Colors.background,
    paddingBottom: Spacing.xs,
  },
  list: {
    gap: Spacing.xs,
  },
  headerLoader: {
    alignSelf: "flex-start",
    paddingVertical: Spacing.sm,
  },
});
