import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import { useRef, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  type TextInput as TextInputType,
} from "react-native";

import { Colors, Fonts, Radius, Spacing } from "@/constants/theme";
import { supabase } from "@/lib/supabase";

type AuthMode = "sign-in" | "sign-up";

export function AuthForm() {
  const [mode, setMode] = useState<AuthMode>("sign-in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const passwordRef = useRef<TextInputType>(null);

  const isSignUp = mode === "sign-up";

  function switchMode(next: AuthMode) {
    setMode(next);
    setError(null);
  }

  async function signInWithEmail() {
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      setError("Enter your email and password.");
      return;
    }

    setError(null);
    setLoading(true);
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: trimmedEmail,
      password,
    });
    if (signInError) {
      setError(signInError.message);
    } else {
      router.replace("/(tabs)/feed");
    }
    setLoading(false);
  }

  async function signUpWithEmail() {
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      setError("Enter your email and password.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setError(null);
    setLoading(true);
    const { data, error: signUpError } = await supabase.auth.signUp({
      email: trimmedEmail,
      password,
    });
    if (signUpError) {
      setError(signUpError.message);
    } else if (data.session) {
      router.replace("/(tabs)/feed");
    } else {
      Alert.alert(
        "Check your email",
        "We sent a confirmation link to finish signing up.",
      );
    }
    setLoading(false);
  }

  function handleSubmit() {
    if (isSignUp) {
      signUpWithEmail();
    } else {
      signInWithEmail();
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.eyebrow}>terra.build</Text>
      <Text style={styles.title}>{isSignUp ? "Create account" : "Sign in"}</Text>
      <Text style={styles.subtitle}>
        {isSignUp
          ? "List items, message neighbors, and swap within your building."
          : "Welcome back — pick up where you left off."}
      </Text>

      <View style={styles.modeToggle}>
        <Pressable
          onPress={() => switchMode("sign-in")}
          style={[styles.modeChip, !isSignUp && styles.modeChipActive]}
        >
          <Text style={[styles.modeLabel, !isSignUp && styles.modeLabelActive]}>
            Sign in
          </Text>
        </Pressable>
        <Pressable
          onPress={() => switchMode("sign-up")}
          style={[styles.modeChip, isSignUp && styles.modeChipActive]}
        >
          <Text style={[styles.modeLabel, isSignUp && styles.modeLabelActive]}>
            Create account
          </Text>
        </Pressable>
      </View>

      <View style={styles.card}>
        <View style={styles.field}>
          <Text style={styles.label}>Email</Text>
          <TextInput
            onChangeText={(value) => {
              setEmail(value);
              if (error) setError(null);
            }}
            value={email}
            placeholder="you@building.com"
            placeholderTextColor={Colors.textSecondary}
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete="email"
            keyboardType="email-address"
            textContentType="emailAddress"
            returnKeyType="next"
            onSubmitEditing={() => passwordRef.current?.focus()}
            style={styles.input}
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Password</Text>
          <View style={styles.passwordRow}>
            <TextInput
              ref={passwordRef}
              onChangeText={(value) => {
                setPassword(value);
                if (error) setError(null);
              }}
              value={password}
              secureTextEntry={!showPassword}
              placeholder={isSignUp ? "At least 6 characters" : "Your password"}
              placeholderTextColor={Colors.textSecondary}
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete={isSignUp ? "new-password" : "password"}
              textContentType={isSignUp ? "newPassword" : "password"}
              returnKeyType="done"
              onSubmitEditing={handleSubmit}
              style={[styles.input, styles.passwordInput]}
            />
            <Pressable
              onPress={() => setShowPassword((visible) => !visible)}
              style={styles.eyeButton}
              hitSlop={8}
            >
              <Feather
                name={showPassword ? "eye-off" : "eye"}
                size={18}
                color={Colors.textSecondary}
              />
            </Pressable>
          </View>
        </View>

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <Pressable
          style={({ pressed }) => [
            styles.button,
            styles.buttonPrimary,
            (loading || pressed) && styles.buttonPressed,
            loading && styles.buttonDisabled,
          ]}
          onPress={handleSubmit}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color={Colors.background} />
          ) : (
            <Text style={styles.buttonTextPrimary}>
              {isSignUp ? "Create account" : "Sign in"}
            </Text>
          )}
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.md,
  },
  eyebrow: {
    fontSize: 13,
    color: Colors.textSecondary,
    fontFamily: Fonts.mono,
  },
  title: {
    fontSize: 34,
    fontWeight: "700",
    color: Colors.text,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 15,
    color: Colors.textSecondary,
    lineHeight: 21,
  },
  modeToggle: {
    flexDirection: "row",
    gap: Spacing.sm,
    marginTop: Spacing.xs,
  },
  modeChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: Radius.pill,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.background,
  },
  modeChipActive: {
    backgroundColor: Colors.text,
    borderColor: Colors.text,
  },
  modeLabel: {
    fontSize: 14,
    fontWeight: "500",
    color: Colors.text,
  },
  modeLabelActive: {
    color: Colors.background,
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
  passwordRow: {
    position: "relative",
  },
  passwordInput: {
    paddingRight: 48,
  },
  eyeButton: {
    position: "absolute",
    right: Spacing.md,
    top: 0,
    bottom: 0,
    justifyContent: "center",
  },
  error: {
    fontSize: 13,
    color: "#C62828",
    lineHeight: 18,
  },
  button: {
    height: 48,
    borderRadius: Radius.md,
    alignItems: "center",
    justifyContent: "center",
    marginTop: Spacing.xs,
  },
  buttonPrimary: {
    backgroundColor: Colors.green,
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
  banner: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    padding: Spacing.md,
    borderRadius: Radius.lg,
    backgroundColor: Colors.greenLight,
    borderWidth: 1,
    borderColor: "#C8E6C9",
  },
  bannerDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.green,
  },
  bannerContent: {
    flex: 1,
    gap: 2,
  },
  bannerTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: Colors.text,
  },
  bannerSubtitle: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
});
