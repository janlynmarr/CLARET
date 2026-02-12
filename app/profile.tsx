import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

const RED = "#C62828";
const RED_BTN = "#D95858";
const TEXT_CLR = "#111";
const MUTED = "#777";
const BORDER = "#E9E9E9";
const BG = "#fff";

const BLOOD_TYPES = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

export default function Profile() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [birthdayDD, setBirthdayDD] = useState("");
  const [birthdayMM, setBirthdayMM] = useState("");
  const [birthdayYYYY, setBirthdayYYYY] = useState("");
  const [bloodType, setBloodType] = useState("");
  const [showBloodDropdown, setShowBloodDropdown] = useState(false);
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.brandRow}>
          <View style={styles.dropDot} />
          <Text style={styles.brandText}>CLARET</Text>
        </View>

        <View style={styles.headerActions}>
          <Pressable
            style={styles.iconBtn}
            onPress={() => router.push("/notifications")}
          >
            <Ionicons name="mail-outline" size={20} color={TEXT_CLR} />
          </Pressable>

          <Pressable
            style={styles.iconBtn}
            onPress={() => router.push("/profile")}
          >
            <Ionicons name="person-circle-outline" size={24} color={TEXT_CLR} />
            <Ionicons name="chevron-down" size={16} color={TEXT_CLR} />
          </Pressable>
        </View>
      </View>

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Back */}
        <Pressable
          style={styles.backBtn}
          onPress={() => router.push("/home")}
        >
          <Ionicons name="arrow-back" size={20} color={TEXT_CLR} />
          <Text style={styles.backText}>Back</Text>
        </Pressable>

        {/* Avatar + Name */}
        <View style={styles.avatarSection}>
          <View style={styles.avatarCircle}>
            <Ionicons name="person-outline" size={48} color="#ddd" />
          </View>
          <Text style={styles.displayName}>Donor</Text>
          <Text style={styles.displayEmail}>donor@email.com</Text>
        </View>

        {/* First Name */}
        <Text style={styles.label}>First Name</Text>
        <TextInput
          style={styles.input}
          value={firstName}
          onChangeText={setFirstName}
        />

        {/* Last Name */}
        <Text style={styles.label}>Last Name</Text>
        <TextInput
          style={styles.input}
          value={lastName}
          onChangeText={setLastName}
        />

        {/* Birthday – DD / MM / YYYY */}
        <Text style={styles.label}>Birthday</Text>
        <View style={styles.birthdayRow}>
          <View style={styles.birthdayField}>
            <TextInput
              style={styles.input}
              value={birthdayDD}
              onChangeText={setBirthdayDD}
              placeholder="DD"
              placeholderTextColor="#ccc"
              keyboardType="number-pad"
              maxLength={2}
            />
          </View>
          <View style={styles.birthdayField}>
            <TextInput
              style={styles.input}
              value={birthdayMM}
              onChangeText={setBirthdayMM}
              placeholder="MM"
              placeholderTextColor="#ccc"
              keyboardType="number-pad"
              maxLength={2}
            />
          </View>
          <View style={styles.birthdayFieldWide}>
            <TextInput
              style={styles.input}
              value={birthdayYYYY}
              onChangeText={setBirthdayYYYY}
              placeholder="YYYY"
              placeholderTextColor="#ccc"
              keyboardType="number-pad"
              maxLength={4}
            />
          </View>
        </View>

        {/* Blood Type */}
        <Text style={styles.label}>Blood Type</Text>
        <Pressable
          style={styles.inputWithIcon}
          onPress={() => setShowBloodDropdown(!showBloodDropdown)}
        >
          <Text style={[styles.inputText, !bloodType && styles.placeholderTxt]}>
            {bloodType || ""}
          </Text>
          <Ionicons name="chevron-down" size={18} color={MUTED} />
        </Pressable>
        {showBloodDropdown && (
          <View style={styles.dropdown}>
            {BLOOD_TYPES.map((opt) => (
              <Pressable
                key={opt}
                style={styles.dropdownItem}
                onPress={() => {
                  setBloodType(opt);
                  setShowBloodDropdown(false);
                }}
              >
                <Text style={styles.dropdownText}>{opt}</Text>
              </Pressable>
            ))}
          </View>
        )}

        {/* Email */}
        <Text style={styles.label}>Email</Text>
        <TextInput
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        {/* Phone Number */}
        <Text style={styles.label}>Phone Number</Text>
        <TextInput
          style={styles.input}
          value={phoneNumber}
          onChangeText={setPhoneNumber}
          keyboardType="phone-pad"
        />

        {/* Edit Profile Button */}
        <View style={styles.btnRow}>
          <Pressable style={styles.editBtn} onPress={() => {}}>
            <Text style={styles.editBtnText}>Edit Profile</Text>
          </Pressable>
        </View>

        <View style={{ height: 30 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG },

  header: {
    paddingHorizontal: 18,
    paddingTop: Platform.OS === "android" ? 10 : 6,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: BORDER,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: BG,
  },
  brandRow: { flexDirection: "row", alignItems: "center" },
  dropDot: {
    width: 16,
    height: 16,
    borderRadius: 6,
    backgroundColor: RED,
    transform: [{ rotate: "45deg" }],
    marginRight: 10,
  },
  brandText: { fontWeight: "900", letterSpacing: 1, color: RED, fontSize: 16 },
  headerActions: { flexDirection: "row", alignItems: "center" },
  iconBtn: {
    flexDirection: "row",
    alignItems: "center",
    padding: 6,
    borderRadius: 10,
    marginLeft: 10,
  },

  container: { flex: 1 },
  content: { padding: 18, paddingBottom: 30 },

  backBtn: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
    alignSelf: "flex-start",
  },
  backText: {
    marginLeft: 4,
    fontWeight: "700",
    color: TEXT_CLR,
    fontSize: 14,
  },

  // Avatar section
  avatarSection: {
    alignItems: "center",
    marginBottom: 24,
    marginTop: 6,
  },
  avatarCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "#F5E0E0",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  displayName: {
    fontSize: 20,
    fontWeight: "900",
    color: TEXT_CLR,
  },
  displayEmail: {
    fontSize: 13,
    color: MUTED,
    marginTop: 2,
  },

  // Form
  label: {
    fontWeight: "700",
    color: MUTED,
    fontSize: 12,
    marginBottom: 6,
    marginTop: 4,
  },

  input: {
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 14,
    color: TEXT_CLR,
    backgroundColor: "#fff",
    marginBottom: 10,
  },

  inputWithIcon: {
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#fff",
    marginBottom: 10,
  },

  inputText: {
    fontSize: 14,
    color: TEXT_CLR,
    flex: 1,
  },

  placeholderTxt: {
    color: "#ccc",
  },

  birthdayRow: {
    flexDirection: "row",
    gap: 10,
  },
  birthdayField: {
    flex: 1,
  },
  birthdayFieldWide: {
    flex: 1.5,
  },

  dropdown: {
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 10,
    backgroundColor: "#fff",
    marginBottom: 10,
    marginTop: -6,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  dropdownItem: {
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: BORDER,
  },
  dropdownText: {
    fontSize: 14,
    color: TEXT_CLR,
    fontWeight: "600",
  },

  btnRow: {
    alignItems: "center",
    marginTop: 20,
  },
  editBtn: {
    backgroundColor: RED_BTN,
    paddingVertical: 14,
    paddingHorizontal: 50,
    borderRadius: 12,
    alignItems: "center",
    width: "100%",
  },
  editBtnText: {
    color: "#fff",
    fontWeight: "900",
    fontSize: 15,
  },
});
