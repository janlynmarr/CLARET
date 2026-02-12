import { router } from "expo-router";
import React, { useState } from "react";
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableWithoutFeedback,
  View,
} from "react-native";

const RED = "#C62828";
const BORDER = "#E7E7E7";
const TEXT = "#111";
const MUTED = "#8A8A8A";

const BLOOD_BANK_EMAIL = "bloodbank@claret.com";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onLogin = () => {
    // Route blood bank accounts to the blood bank dashboard
    if (email.trim().toLowerCase() === BLOOD_BANK_EMAIL) {
      router.replace("/blood-bank-home");
    } else {
      router.replace("/home");
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <KeyboardAvoidingView
          style={styles.container}
          behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
          {/* Top spacing + Logo */}
          <View style={styles.top}>
            <View style={styles.brandRow}>
              <View style={styles.dropDot} />
              <Text style={styles.brandText}>CLARET</Text>
            </View>
          </View>

          {/* Card */}
          <View style={styles.card}>
            <Text style={styles.title}>Welcome Back</Text>
            <Text style={styles.subtitle}>Log in to your account</Text>

            <View style={styles.field}>
              <Text style={styles.label}>Email</Text>
              <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder="you@example.com"
                placeholderTextColor="#B0B0B0"
                keyboardType="email-address"
                autoCapitalize="none"
                style={styles.input}
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Password</Text>
              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="••••••••"
                placeholderTextColor="#B0B0B0"
                secureTextEntry
                style={styles.input}
              />
            </View>

            <Pressable
              onPress={() => router.push("/forgot-password")}
              style={styles.forgotWrap}
              hitSlop={12}
            >
              <Text style={styles.forgot}>Forgot Password?</Text>
            </Pressable>

            <Pressable
              style={styles.btn}
              onPress={onLogin}
            >
              <Text style={styles.btnText}>Log in</Text>
            </Pressable>

            <View style={styles.bottomRow}>
              <Text style={styles.bottomText}>Don’t have an account? </Text>
              <Pressable onPress={() => router.push("/register")} hitSlop={8}>
                <Text style={styles.signup}>Sign up</Text>
              </Pressable>
            </View>
          </View>
        </KeyboardAvoidingView>
      </TouchableWithoutFeedback>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#fff" },
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 22,
  },

  top: { marginBottom: 18 },
  brandRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  dropDot: {
    width: 18,
    height: 18,
    borderRadius: 6,
    backgroundColor: RED,
    transform: [{ rotate: "45deg" }],
  },
  brandText: { fontWeight: "900", letterSpacing: 1, color: RED, fontSize: 18 },

  card: {
    width: "100%",
    maxWidth: 360,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: BORDER,
    paddingVertical: 22,
    paddingHorizontal: 18,
    backgroundColor: "#fff",
  },

  title: { fontSize: 20, fontWeight: "900", color: RED, textAlign: "center" },
  subtitle: {
    marginTop: 6,
    marginBottom: 18,
    color: MUTED,
    textAlign: "center",
    fontSize: 12.5,
  },

  field: { marginBottom: 12 },
  label: { fontSize: 12, color: MUTED, marginBottom: 6, marginLeft: 4 },

  input: {
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 12,
    fontSize: 14,
    color: TEXT,
    backgroundColor: "#fff",
  },

  forgotWrap: { alignSelf: "flex-end", marginTop: 2, marginBottom: 14 },
  forgot: { color: RED, fontSize: 12, fontWeight: "700" },

  btn: {
    backgroundColor: RED,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 2,
  },
  btnPressed: { opacity: 0.92 },
  btnText: { color: "#fff", fontWeight: "900" },

  bottomRow: { flexDirection: "row", justifyContent: "center", marginTop: 14 },
  bottomText: { color: MUTED, fontSize: 12.5 },
  signup: { color: RED, fontWeight: "900", fontSize: 12.5 },
});
