import { useRouter } from "expo-router";
import { ActivityIndicator, ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { ActivityList } from "@/components/stats/activity-list";
import { HeroMetric } from "@/components/stats/hero-metric";
import { MonthChart } from "@/components/stats/month-chart";
import { ProfileHeader } from "@/components/stats/profile-header";
import { StatCards } from "@/components/stats/stat-cards";
import { Colors, Spacing } from "@/constants/theme";
import { useProfile } from "@/hooks/use-profile";

const MONTHLY_DATA = [
  { label: "Nov", value: 0.3 },
  { label: "Dec", value: 0.5 },
  { label: "Jan", value: 0.4 },
  { label: "Feb", value: 0.6 },
  { label: "Mar", value: 0.7 },
  { label: "Apr", value: 1, isActive: true },
];

const STAT_CARDS = [
  { value: "12", label: "GIVEN" },
  { value: "8", label: "RECEIVED" },
  { value: "$214", label: "EARNED" },
];

const RECENT_ACTIVITY = [
  {
    id: "1",
    title: "Ceramic planter",
    subtitle: "to Priya M. · Apt 1F",
    timestamp: "2d ago",
    type: "given" as const,
  },
  {
    id: "2",
    title: "Sourdough starter",
    subtitle: "from Sam R. · Apt 2C",
    timestamp: "5d ago",
    type: "received" as const,
  },
  {
    id: "3",
    title: "IKEA Poäng chair",
    subtitle: "to Devon T. · Apt 1F",
    timestamp: "1w ago",
    type: "given" as const,
  },
  {
    id: "4",
    title: "Stack of cookbooks",
    subtitle: "to Jordan K. · Apt 4A",
    timestamp: "2w ago",
    type: "given" as const,
  },
];

export default function StatsScreen() {
  const router = useRouter();
  const { address, displayName, initials, memberSince, loading } = useProfile();

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {loading ? (
          <ActivityIndicator color={Colors.green} style={styles.headerLoader} />
        ) : (
          <ProfileHeader
            address={address}
            name={displayName}
            initials={initials}
            memberSince={memberSince}
            onSettingsPress={() => router.push("/auth")}
          />
        )}

        <HeroMetric
          label="DIVERTED FROM LANDFILL"
          value={147}
          unit="lbs"
          description="About a washing machine — by your hand alone."
        />

        <MonthChart months={MONTHLY_DATA} />

        <StatCards stats={STAT_CARDS} />

        <ActivityList items={RECENT_ACTIVITY} />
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
    gap: Spacing.lg,
  },
  headerLoader: {
    alignSelf: "flex-start",
    paddingVertical: Spacing.sm,
  },
});
