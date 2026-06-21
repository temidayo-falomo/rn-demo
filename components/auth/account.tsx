import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { Colors, Fonts, Radius, Spacing } from "@/constants/theme";
import { supabase } from "@/lib/supabase";

type AccountProps = {
  userId: string;
  email?: string;
};

function getInitials(username: string, email?: string) {
  const trimmed = username.trim();
  if (trimmed.length >= 2) {
    return trimmed.slice(0, 2).toUpperCase();
  }
  if (trimmed.length === 1) {
    return trimmed.toUpperCase();
  }
  const local = email?.split("@")[0] ?? "";
  if (local.length >= 2) {
    return local.slice(0, 2).toUpperCase();
  }
  return "??";
}

export function Account({ userId, email }: AccountProps) {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [username, setUsername] = useState("");
  const [website, setWebsite] = useState("");
  const [saved, setSaved] = useState(false);

  const initials = useMemo(
    () => getInitials(username, email),
    [username, email],
  );

  useEffect(() => {
    async function getProfile() {
      try {
        setLoading(true);

        const { data, error, status } = await supabase
          .from("profiles")
          .select("username, website")
          .eq("id", userId)
          .single();

        if (error && status !== 406) {
          throw error;
        }

        if (data) {
          setUsername(data.username ?? "");
          setWebsite(data.website ?? "");
        }
      } catch (error) {
        if (error instanceof Error) {
          Alert.alert("Could not load profile", error.message);
        }
      } finally {
        setLoading(false);
      }
    }

    if (userId) getProfile();
  }, [userId]);

  async function updateProfile() {
    try {
      setSaving(true);
      setSaved(false);

      const { error } = await supabase.from("profiles").upsert({
        id: userId,
        username,
        website,
        updated_at: new Date().toISOString(),
      });

      if (error) throw error;
      setSaved(true);
    } catch (error) {
      Alert.alert(
        "Update failed",
        error instanceof Error ? error.message : "Something went wrong.",
      );
    } finally {
      setSaving(false);
    }
  }

  async function signOut() {
    const { error } = await supabase.auth.signOut();
    if (error) {
      Alert.alert("Sign out failed", error.message);
    } else {
      router.replace("/auth");
    }
  }

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator color={Colors.green} />
        <Text style={styles.loadingText}>Loading profile…</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <Text style={styles.eyebrow}>Settings</Text>
        <Pressable onPress={() => router.replace("/(tabs)/feed")} hitSlop={8}>
          <Text style={styles.backLink}>Back to feed</Text>
        </Pressable>
      </View>

      <Text style={styles.title}>Account</Text>

      <View style={styles.profileRow}>
        <View style={styles.avatar}>
          <Text style={styles.initials}>{initials}</Text>
        </View>
        <View style={styles.profileInfo}>
          <Text style={styles.displayName}>
            {username.trim() || "Set a username"}
          </Text>
          <Text style={styles.email}>{email ?? "No email on file"}</Text>
        </View>
      </View>

      <View style={styles.card}>
        <View style={styles.field}>
          <Text style={styles.label}>Username</Text>
          <TextInput
            value={username}
            onChangeText={(value) => {
              setUsername(value);
              if (saved) setSaved(false);
            }}
            placeholder="How neighbors see you"
            placeholderTextColor={Colors.textSecondary}
            autoCapitalize="none"
            autoCorrect={false}
            style={styles.input}
          />
          <Text style={styles.hint}>Shown on listings and messages.</Text>
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Website</Text>
          <TextInput
            value={website}
            onChangeText={(value) => {
              setWebsite(value);
              if (saved) setSaved(false);
            }}
            placeholder="https://"
            placeholderTextColor={Colors.textSecondary}
            autoCapitalize="none"
            autoCorrect={false}
            keyboardType="url"
            autoComplete="url"
            style={styles.input}
          />
        </View>

        {saved ? (
          <View style={styles.successRow}>
            <Feather name="check-circle" size={14} color={Colors.green} />
            <Text style={styles.successText}>Profile saved</Text>
          </View>
        ) : null}

        <Pressable
          style={({ pressed }) => [
            styles.button,
            styles.buttonPrimary,
            (saving || pressed) && styles.buttonPressed,
            saving && styles.buttonDisabled,
          ]}
          onPress={updateProfile}
          disabled={saving}
        >
          {saving ? (
            <ActivityIndicator color={Colors.background} />
          ) : (
            <Text style={styles.buttonTextPrimary}>Save profile</Text>
          )}
        </Pressable>
      </View>

      <Pressable
        style={({ pressed }) => [
          styles.button,
          styles.buttonDestructive,
          pressed && styles.buttonDestructivePressed,
        ]}
        onPress={signOut}
        disabled={saving}
      >
        <Text style={styles.buttonTextDestructive}>Sign out</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  loading: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: Spacing.xl,
    gap: Spacing.sm,
  },
  loadingText: {
    fontSize: 13,
    color: Colors.textSecondary,
    fontFamily: Fonts.mono,
  },
  container: {
    gap: Spacing.md,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  eyebrow: {
    fontSize: 13,
    color: Colors.textSecondary,
    fontFamily: Fonts.mono,
  },
  backLink: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  title: {
    fontSize: 34,
    fontWeight: "700",
    color: Colors.text,
    letterSpacing: -0.5,
  },
  profileRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: Radius.md,
    backgroundColor: Colors.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  initials: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.text,
  },
  profileInfo: {
    flex: 1,
    gap: 4,
  },
  displayName: {
    fontSize: 17,
    fontWeight: "600",
    color: Colors.text,
  },
  email: {
    fontSize: 13,
    color: Colors.textSecondary,
    fontFamily: Fonts.mono,
  },
  card: {
    gap: Spacing.md,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.lg,
    backgroundColor: Colors.background,
  },
  field: {
    gap: Spacing.xs,
  },
  label: {
    fontSize: 11,
    fontFamily: Fonts.mono,
    color: Colors.textSecondary,
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },
  input: {
    height: 48,
    borderColor: Colors.border,
    borderWidth: 1,
    borderRadius: Radius.md,
    backgroundColor: Colors.surface,
    paddingHorizontal: Spacing.md,
    fontSize: 16,
    color: Colors.text,
  },
  hint: {
    fontSize: 12,
    color: Colors.textSecondary,
    lineHeight: 16,
  },
  successRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  successText: {
    fontSize: 13,
    color: Colors.green,
    fontWeight: "500",
  },
  button: {
    height: 48,
    borderRadius: Radius.md,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonPrimary: {
    backgroundColor: Colors.green,
    marginTop: Spacing.xs,
  },
  buttonPressed: {
    backgroundColor: Colors.greenDark,
  },
  buttonTextPrimary: {
    color: Colors.background,
    fontSize: 16,
    fontWeight: "600",
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  signOutCard: {
    gap: Spacing.sm,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.lg,
    backgroundColor: Colors.background,
  },
  signOutTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: Colors.text,
  },
  signOutHint: {
    fontSize: 13,
    color: Colors.textSecondary,
    lineHeight: 18,
  },
  buttonDestructive: {
    borderWidth: 1,
    borderColor: "#FFCDD2",
    backgroundColor: "#FFF5F5",
    marginTop: Spacing.xs,
  },
  buttonDestructivePressed: {
    backgroundColor: "#FFEBEE",
  },
  buttonTextDestructive: {
    color: "#C62828",
    fontSize: 16,
    fontWeight: "600",
  },
});
