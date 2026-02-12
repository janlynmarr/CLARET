import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useMemo, useState } from "react";
import {
  Keyboard,
  KeyboardAvoidingView,
  Modal,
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

// ✅ merged donor + recipient
type AccountType = "User (Donor/Recipient)" | "Blood Bank";

export default function Register() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const [accountType, setAccountType] = useState<AccountType | null>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const passwordMatch = useMemo(() => {
    if (!password || !confirmPassword) return true;
    return password === confirmPassword;
  }, [password, confirmPassword]);

  const onSignUp = () => {
    // TODO: connect to backend later
    if (!passwordMatch) return;
    if (!accountType) return; // require dropdown selection
    router.replace("/home");
  };

  const selectRole = (value: AccountType) => {
    setAccountType(value);
    setDropdownOpen(false);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <KeyboardAvoidingView
          style={styles.container}
          behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
          {/* Logo */}
          <View style={styles.top}>
            <View style={styles.brandRow}>
              <View style={styles.dropDot} />
              <Text style={styles.brandText}>CLARET</Text>
            </View>
          </View>

          {/* Card */}
          <View style={styles.card}>
            <Text style={styles.title}>Create Account</Text>
            <Text style={styles.subtitle}>
              Join Claret and start saving lives today
            </Text>

            <Field
              label="First Name"
              value={firstName}
              onChangeText={setFirstName}
              placeholder="Juan"
              autoCapitalize="words"
            />
            <Field
              label="Last Name"
              value={lastName}
              onChangeText={setLastName}
              placeholder="Dela Cruz"
              autoCapitalize="words"
            />
            <Field
              label="Email"
              value={email}
              onChangeText={setEmail}
              placeholder="you@example.com"
              autoCapitalize="none"
              keyboardType="email-address"
            />
            <Field
              label="Phone Number"
              value={phone}
              onChangeText={setPhone}
              placeholder="+63 912 345 6789"
              keyboardType="phone-pad"
            />

            {/* ✅ REAL DROPDOWN */}
            <Text style={styles.label}>I am a</Text>
            <Pressable
              style={({ pressed }) => [
                styles.select,
                pressed && { opacity: 0.92 },
              ]}
              onPress={() => setDropdownOpen(true)}
            >
              <Text
                style={[
                  styles.selectText,
                  !accountType && { color: "#B0B0B0" },
                ]}
              >
                {accountType ?? "Select"}
              </Text>
              <Ionicons name="chevron-down" size={18} color="#777" />
            </Pressable>

            {/* Password */}
            <Text style={[styles.label, { marginTop: 12 }]}>Password</Text>
            <View style={styles.passwordWrap}>
              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="••••••••"
                placeholderTextColor="#B0B0B0"
                secureTextEntry={!showPass}
                style={styles.passwordInput}
              />
              <Pressable
                onPress={() => setShowPass((v) => !v)}
                hitSlop={10}
                style={styles.eyeBtn}
              >
                <Ionicons
                  name={showPass ? "eye-off" : "eye"}
                  size={20}
                  color="#9B9B9B"
                />
              </Pressable>
            </View>

            {/* Confirm Password */}
            <Text style={[styles.label, { marginTop: 12 }]}>
              Confirm Password
            </Text>
            <View
              style={[styles.passwordWrap, !passwordMatch && styles.badBorder]}
            >
              <TextInput
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                placeholder="••••••••"
                placeholderTextColor="#B0B0B0"
                secureTextEntry={!showConfirm}
                style={styles.passwordInput}
              />
              <Pressable
                onPress={() => setShowConfirm((v) => !v)}
                hitSlop={10}
                style={styles.eyeBtn}
              >
                <Ionicons
                  name={showConfirm ? "eye-off" : "eye"}
                  size={20}
                  color="#9B9B9B"
                />
              </Pressable>
            </View>

            {!passwordMatch && (
              <Text style={styles.errorText}>Passwords do not match.</Text>
            )}

            {!accountType && (
              <Text style={styles.hintText}>
                Please select an account type.
              </Text>
            )}

            <Pressable
              style={({ pressed }) => [
                styles.btn,
                pressed && styles.btnPressed,
              ]}
              onPress={onSignUp}
            >
              <Text style={styles.btnText}>Sign up</Text>
            </Pressable>

            <View style={styles.bottomRow}>
              <Text style={styles.bottomText}>Already have an account? </Text>
              <Pressable onPress={() => router.push("/login")} hitSlop={8}>
                <Text style={styles.loginLink}>Log in</Text>
              </Pressable>
            </View>
          </View>

          {/* ✅ Dropdown Modal */}
          <Modal
            visible={dropdownOpen}
            transparent
            animationType="fade"
            onRequestClose={() => setDropdownOpen(false)}
          >
            <Pressable
              style={styles.backdrop}
              onPress={() => setDropdownOpen(false)}
            >
              <Pressable style={styles.sheet} onPress={() => {}}>
                <Text style={styles.sheetTitle}>Select account type</Text>

                <Option
                  label="User (Donor/Recipient)"
                  selected={accountType === "User (Donor/Recipient)"}
                  onPress={() => selectRole("User (Donor/Recipient)")}
                />
                <Option
                  label="Blood Bank"
                  selected={accountType === "Blood Bank"}
                  onPress={() => selectRole("Blood Bank")}
                />

                <Pressable
                  style={styles.cancelBtn}
                  onPress={() => setDropdownOpen(false)}
                >
                  <Text style={styles.cancelText}>Cancel</Text>
                </Pressable>
              </Pressable>
            </Pressable>
          </Modal>
        </KeyboardAvoidingView>
      </TouchableWithoutFeedback>
    </SafeAreaView>
  );
}

function Field(props: {
  label: string;
  value: string;
  onChangeText: (t: string) => void;
  placeholder?: string;
  keyboardType?: any;
  autoCapitalize?: any;
}) {
  return (
    <View style={{ marginBottom: 12 }}>
      <Text style={styles.label}>{props.label}</Text>
      <TextInput
        value={props.value}
        onChangeText={props.onChangeText}
        placeholder={props.placeholder}
        placeholderTextColor="#B0B0B0"
        keyboardType={props.keyboardType}
        autoCapitalize={props.autoCapitalize}
        style={styles.input}
      />
    </View>
  );
}

function Option({
  label,
  selected,
  onPress,
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      style={({ pressed }) => [styles.option, pressed && { opacity: 0.92 }]}
      onPress={onPress}
    >
      <Text style={styles.optionText}>{label}</Text>
      {selected ? (
        <Ionicons name="checkmark" size={20} color={RED} />
      ) : (
        <View style={{ width: 20 }} />
      )}
    </Pressable>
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

  top: { marginBottom: 14 },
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
    maxWidth: 380,
    borderRadius: 26,
    borderWidth: 1,
    borderColor: BORDER,
    paddingVertical: 20,
    paddingHorizontal: 18,
    backgroundColor: "#fff",
  },

  title: { fontSize: 22, fontWeight: "900", color: RED, textAlign: "center" },
  subtitle: {
    marginTop: 6,
    marginBottom: 16,
    color: MUTED,
    textAlign: "center",
    fontSize: 12.5,
  },

  label: { fontSize: 12, color: MUTED, marginBottom: 6, marginLeft: 4 },

  input: {
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 12,
    paddingVertical: 11,
    paddingHorizontal: 12,
    fontSize: 14,
    color: TEXT,
    backgroundColor: "#fff",
  },

  select: {
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 12,
    paddingVertical: 11,
    paddingHorizontal: 12,
    backgroundColor: "#fff",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  selectText: { fontSize: 14, color: TEXT, fontWeight: "600" },

  passwordWrap: {
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  passwordInput: {
    flex: 1,
    paddingVertical: 11,
    paddingHorizontal: 12,
    fontSize: 14,
    color: TEXT,
  },
  eyeBtn: { paddingHorizontal: 10, paddingVertical: 8 },

  badBorder: { borderColor: "#E53935" },
  errorText: {
    color: "#E53935",
    fontSize: 12,
    marginTop: 6,
    marginBottom: 4,
    fontWeight: "600",
  },
  hintText: { color: MUTED, fontSize: 12, marginTop: 6 },

  btn: {
    backgroundColor: RED,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 16,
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
  loginLink: { color: RED, fontWeight: "900", fontSize: 12.5 },

  // Modal dropdown
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.35)",
    justifyContent: "center",
    padding: 22,
  },
  sheet: {
    backgroundColor: "#fff",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: BORDER,
    padding: 14,
  },
  sheetTitle: {
    fontWeight: "900",
    fontSize: 14,
    color: TEXT,
    marginBottom: 10,
  },

  option: {
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: "#FAFAFA",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  optionText: { fontWeight: "800", color: TEXT, fontSize: 13 },

  cancelBtn: {
    marginTop: 4,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: BORDER,
  },
  cancelText: { fontWeight: "900", color: TEXT },
});
