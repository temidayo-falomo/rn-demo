import { SplashScreen } from "expo-router";
import { useEffect } from "react";

import { useAuthSession } from "@/contexts/auth-session";

SplashScreen.preventAutoHideAsync();

export function SplashScreenController() {
  const { loading } = useAuthSession();

  useEffect(() => {
    if (!loading) {
      SplashScreen.hideAsync();
    }
  }, [loading]);

  return null;
}
