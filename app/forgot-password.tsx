// app/forgot-password.tsx
import { router } from "expo-router";
import React, { useState } from "react";
import {
    KeyboardAvoidingView,
    Platform,
    Pressable,
    SafeAreaView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        {/* Top Back */}
        <View style={styles.topRow}>
          <Pressable
            style={styles.backRow}
            onPress={() => router.replace("/landing")}
          >
            <Text style={styles.backArrow}>←</Text>
            <Text style={styles.backText}>Back to home</Text>
          </Pressable>
        </View>

        {/* Center Card */}
        <View style={styles.centerWrap}>
          <View style={styles.card}>
            {/* Lock icon */}
            <View style={styles.lockWrap}>
              <View style={styles.lockShackle} />
              <View style={styles.lockBody} />
            </View>

            <Text style={styles.title}>Forgot Password?</Text>
            <Text style={styles.subtitle}>
              Enter your email address and we’ll send you a link to reset your
              password
            </Text>

            {/* Email Input */}
            <View style={styles.inputRow}>
              <View style={styles.mailIconBox}>
                <Text style={styles.mailIcon}>✉️</Text>
              </View>
              <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder="Email Address"
                autoCapitalize="none"
                keyboardType="email-address"
                style={styles.input}
              />
            </View>

            {/* Button */}
            <Pressable
              style={styles.btn}
              onPress={() => {
                // later: connect to backend (send reset email)
                // for now: just go back to login
                router.replace("/login");
              }}
            >
              <Text style={styles.btnText}>Send Reset Link</Text>
            </Pressable>

            {/* Bottom links */}
            <Text style={styles.remember}>Remember your password?</Text>
            <Pressable onPress={() => router.replace("/login")}>
              <Text style={styles.signIn}>Sign in</Text>
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#EEE7DF" },

  topRow: { paddingHorizontal: 18, paddingTop: 14 },
  backRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  backArrow: { fontSize: 18, color: "#6B7280", fontWeight: "800" },
  backText: { color: "#6B7280", fontWeight: "700" },

  centerWrap: { flex: 1, justifyContent: "center", paddingHorizontal: 18 },

  card: {
    backgroundColor: "#fff",
    borderRadius: 26,
    padding: 22,
    shadowColor: "#000",
    shadowOpacity: 0.14,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
    elevation: 6,
    alignItems: "center",
  },

  lockWrap: {
    width: 80,
    height: 80,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  lockShackle: {
    width: 42,
    height: 28,
    borderWidth: 4,
    borderColor: "#B00000",
    borderBottomWidth: 0,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    marginBottom: -6,
  },
  lockBody: {
    width: 56,
    height: 40,
    borderWidth: 4,
    borderColor: "#B00000",
    borderRadius: 12,
    backgroundColor: "transparent",
  },

  title: { fontSize: 20, fontWeight: "900", color: "#111", marginTop: 6 },
  subtitle: {
    textAlign: "center",
    color: "#6B7280",
    lineHeight: 18,
    marginTop: 8,
    marginBottom: 14,
    fontWeight: "600",
  },

  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FAFAFA",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    width: "100%",
    overflow: "hidden",
  },
  mailIconBox: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  mailIcon: { fontSize: 16 },
  input: { flex: 1, paddingVertical: 12, paddingRight: 12, fontSize: 16 },

  btn: {
    width: "100%",
    marginTop: 14,
    backgroundColor: "#B00000",
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
  btnText: { color: "#fff", fontWeight: "900" },

  remember: { marginTop: 14, color: "#111", fontWeight: "700" },
  signIn: { marginTop: 6, color: "#B00000", fontWeight: "900" },
});
