import { Tabs } from "expo-router";

import { TerraTabBar } from "@/components/ui/terra-tab-bar";

export default function TabLayout() {
  return (
    <Tabs
      initialRouteName="feed"
      tabBar={(props) => <TerraTabBar {...props} />}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tabs.Screen name="feed" options={{ title: "Feed" }} />
      <Tabs.Screen name="new" options={{ title: "New" }} />
      <Tabs.Screen name="inbox" options={{ title: "Inbox" }} />
      <Tabs.Screen name="stats" options={{ title: "Stats" }} />
      <Tabs.Screen
        name="auth"
        options={{ title: "Account", href: null }}
      />
    </Tabs>
  );
}
