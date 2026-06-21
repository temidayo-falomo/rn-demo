import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Account } from "@/components/auth/account";
import { AuthForm } from "@/components/auth/auth";
import { Colors, Spacing } from "@/constants/theme";
import { useAuthSession } from "@/hooks/use-auth-session";

export default function AuthScreen() {
  const { session, loading } = useAuthSession();

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {loading ? (
            <ActivityIndicator color={Colors.green} style={styles.loader} />
          ) : session ? (
            <Account
              userId={session.user.id}
              email={session.user.email}
            />
          ) : (
            <AuthForm />
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  flex: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.xl,
    gap: Spacing.md,
  },
  loader: {
    paddingVertical: Spacing.xl,
  },
});
