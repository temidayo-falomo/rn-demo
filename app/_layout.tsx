import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { SplashScreenController } from "@/components/splash-screen-controller";
import { AuthSessionProvider, useAuthSession } from "@/contexts/auth-session";

export const unstable_settings = {
  anchor: "index",
};

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <AuthSessionProvider>
        <SplashScreenController />
        <RootNavigator />
        <StatusBar style="dark" />
      </AuthSessionProvider>
    </SafeAreaProvider>
  );
}

function RootNavigator() {
  const { session, loading } = useAuthSession();

  if (loading) {
    return null;
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="auth" />

      <Stack.Protected guard={!!session}>
        <Stack.Screen name="(tabs)" />
      </Stack.Protected>
    </Stack>
  );
}
