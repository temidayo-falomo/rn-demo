import { Redirect } from "expo-router";
import { ActivityIndicator, StyleSheet, View } from "react-native";

import { Colors } from "@/constants/theme";
import { useAuthSession } from "@/hooks/use-auth-session";

export default function Index() {
  const { session, loading } = useAuthSession();

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator color={Colors.green} />
      </View>
    );
  }

  if (session) {
    return <Redirect href="/(tabs)/feed" />;
  }

  return <Redirect href="/auth" />;
}

const styles = StyleSheet.create({
  loader: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.background,
  },
});
