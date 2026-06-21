import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { Colors, Radius, Spacing } from "@/constants/theme";
import { supabase } from "@/lib/supabase";

type AccountProps = {
  userId: string;
  email?: string;
};

export function Account({ userId, email }: AccountProps) {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [username, setUsername] = useState("");
  const [website, setWebsite] = useState("");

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

      const { error } = await supabase.from("profiles").upsert({
        id: userId,
        username,
        website,
        updated_at: new Date().toISOString(),
      });

      if (error) throw error;
      Alert.alert("Saved", "Your profile was updated.");
    } catch (error) {
      Alert.alert(
        "Update failed",
        error instanceof Error ? error.message : "Something went wrong.",
      );
    } finally {
      setSaving(false);
      router.push("/feed")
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
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Account</Text>
      <Text style={styles.subtitle}>Manage your Terra profile.</Text>

      <View style={styles.field}>
        <Text style={styles.label}>Email</Text>
        <TextInput
          value={email ?? ""}
          editable={false}
          selectTextOnFocus={false}
          style={[styles.input, styles.inputDisabled]}
        />
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>Username</Text>
        <TextInput
          value={username}
          onChangeText={setUsername}
          placeholder="How neighbors see you"
          placeholderTextColor={Colors.textSecondary}
          autoCapitalize="none"
          style={styles.input}
        />
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>Website</Text>
        <TextInput
          value={website}
          onChangeText={setWebsite}
          placeholder="https://"
          placeholderTextColor={Colors.textSecondary}
          autoCapitalize="none"
          keyboardType="url"
          autoComplete="url"
          style={styles.input}
        />
      </View>

      <TouchableOpacity
        style={[styles.button, styles.buttonPrimary, saving && styles.buttonDisabled]}
        onPress={updateProfile}
        disabled={saving}
      >
        {saving ? (
          <ActivityIndicator color={Colors.background} />
        ) : (
          <Text style={styles.buttonTextPrimary}>Save profile</Text>
        )}
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.buttonSecondary]}
        onPress={signOut}
        disabled={saving}
      >
        <Text style={styles.buttonTextSecondary}>Sign out</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: Spacing.xl,
  },
  container: {
    gap: Spacing.md,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: Colors.text,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 15,
    color: Colors.textSecondary,
    lineHeight: 21,
    marginBottom: Spacing.sm,
  },
  field: {
    gap: Spacing.xs,
  },
  label: {
    fontSize: 13,
    fontWeight: "600",
    color: Colors.textTertiary,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  input: {
    height: 48,
    borderColor: Colors.border,
    borderWidth: 1,
    borderRadius: Radius.sm,
    backgroundColor: Colors.surface,
    paddingHorizontal: Spacing.md,
    fontSize: 16,
    color: Colors.text,
  },
  inputDisabled: {
    opacity: 0.6,
  },
  button: {
    height: 48,
    borderRadius: Radius.sm,
    alignItems: "center",
    justifyContent: "center",
    marginTop: Spacing.xs,
  },
  buttonPrimary: {
    backgroundColor: Colors.green,
  },
  buttonSecondary: {
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  buttonTextPrimary: {
    color: Colors.background,
    fontSize: 16,
    fontWeight: "600",
  },
  buttonTextSecondary: {
    color: Colors.text,
    fontSize: 16,
    fontWeight: "600",
  },
  buttonDisabled: {
    opacity: 0.6,
  },
});
