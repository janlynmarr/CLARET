import { Ionicons } from "@expo/vector-icons";
import DateTimePicker from "@react-native-community/datetimepicker";
import type { DateTimePickerEvent } from "@react-native-community/datetimepicker";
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

const SEX_OPTIONS = ["Male", "Female"];
const DONATION_TYPES = [
  "Whole Blood",
  "Platelets",
  "Plasma",
  "Double Red Cells",
];

export default function ScheduleDonation() {
  const [anonymous, setAnonymous] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [middleName, setMiddleName] = useState("");
  const [lastName, setLastName] = useState("");
  const [bloodType, setBloodType] = useState("");
  const [age, setAge] = useState("");
  const [birthday, setBirthday] = useState<Date | null>(null);
  const [showBirthdayPicker, setShowBirthdayPicker] = useState(false);
  const [sex, setSex] = useState("");
  const [showSexDropdown, setShowSexDropdown] = useState(false);
  const [hospital, setHospital] = useState("");
  const [donationType, setDonationType] = useState("");
  const [showDonationDropdown, setShowDonationDropdown] = useState(false);
  const [date, setDate] = useState<Date | null>(null);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [time, setTime] = useState<Date | null>(null);
  const [showTimePicker, setShowTimePicker] = useState(false);

  const onBirthdayChange = (_: DateTimePickerEvent, selected?: Date) => {
    setShowBirthdayPicker(Platform.OS === "ios");
    if (selected) setBirthday(selected);
  };

  const onDateChange = (_: DateTimePickerEvent, selected?: Date) => {
    setShowDatePicker(Platform.OS === "ios");
    if (selected) setDate(selected);
  };

  const onTimeChange = (_: DateTimePickerEvent, selected?: Date) => {
    setShowTimePicker(Platform.OS === "ios");
    if (selected) setTime(selected);
  };

  const fmt = (d: Date | null) =>
    d ? d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" }) : "";

  const fmtTime = (d: Date | null) =>
    d ? d.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }) : "";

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
        {/* Back button */}
        <Pressable
          style={styles.backBtn}
          onPress={() => router.push("/home")}
        >
          <Ionicons name="arrow-back" size={20} color={TEXT_CLR} />
          <Text style={styles.backText}>Back</Text>
        </Pressable>

        <Text style={styles.title}>Schedule Donation</Text>

        {/* Anonymous Donor */}
        <Pressable
          style={styles.checkRow}
          onPress={() => setAnonymous(!anonymous)}
        >
          <View style={[styles.checkbox, anonymous && styles.checkboxChecked]}>
            {anonymous && (
              <Ionicons name="checkmark" size={14} color="#fff" />
            )}
          </View>
          <Text style={styles.checkLabel}>Anonymous Donor</Text>
        </Pressable>

        {/* First Name */}
        <Text style={styles.label}>First Name</Text>
        <TextInput
          style={styles.input}
          value={firstName}
          onChangeText={setFirstName}
          placeholder=""
        />

        {/* Middle Name / Last Name */}
        <View style={styles.row}>
          <View style={styles.halfField}>
            <Text style={styles.label}>Middle Name</Text>
            <TextInput
              style={styles.input}
              value={middleName}
              onChangeText={setMiddleName}
            />
          </View>
          <View style={styles.halfField}>
            <Text style={styles.label}>Last Name</Text>
            <TextInput
              style={styles.input}
              value={lastName}
              onChangeText={setLastName}
            />
          </View>
        </View>

        {/* Blood Type */}
        <Text style={styles.label}>Blood Type (ABO &amp; Rh)</Text>
        <TextInput
          style={styles.input}
          value={bloodType}
          onChangeText={setBloodType}
        />

        {/* Age / Birthday */}
        <View style={styles.row}>
          <View style={styles.halfField}>
            <Text style={styles.label}>Age</Text>
            <TextInput
              style={styles.input}
              value={age}
              onChangeText={setAge}
              keyboardType="number-pad"
            />
          </View>
          <View style={styles.halfField}>
            <Text style={styles.label}>Birthday</Text>
            <Pressable
              style={styles.inputWithIcon}
              onPress={() => setShowBirthdayPicker(true)}
            >
              <Text style={[styles.inputText, !birthday && styles.placeholder]}>
                {birthday ? fmt(birthday) : ""}
              </Text>
              <Ionicons name="calendar-outline" size={18} color={MUTED} />
            </Pressable>
            {showBirthdayPicker && (
              <DateTimePicker
                value={birthday || new Date()}
                mode="date"
                display="default"
                onChange={onBirthdayChange}
              />
            )}
          </View>
        </View>

        {/* Sex / Hospital */}
        <View style={styles.row}>
          <View style={styles.halfField}>
            <Text style={styles.label}>Sex</Text>
            <Pressable
              style={styles.inputWithIcon}
              onPress={() => setShowSexDropdown(!showSexDropdown)}
            >
              <Text style={[styles.inputText, !sex && styles.placeholder]}>
                {sex || ""}
              </Text>
              <Ionicons name="chevron-down" size={18} color={MUTED} />
            </Pressable>
            {showSexDropdown && (
              <View style={styles.dropdown}>
                {SEX_OPTIONS.map((opt) => (
                  <Pressable
                    key={opt}
                    style={styles.dropdownItem}
                    onPress={() => {
                      setSex(opt);
                      setShowSexDropdown(false);
                    }}
                  >
                    <Text style={styles.dropdownText}>{opt}</Text>
                  </Pressable>
                ))}
              </View>
            )}
          </View>
          <View style={styles.halfField}>
            <Text style={styles.label}>Hospital</Text>
            <TextInput
              style={styles.input}
              value={hospital}
              onChangeText={setHospital}
            />
          </View>
        </View>

        {/* Donation Type */}
        <Text style={styles.label}>Donation Type</Text>
        <Pressable
          style={styles.inputWithIcon}
          onPress={() => setShowDonationDropdown(!showDonationDropdown)}
        >
          <Text
            style={[styles.inputText, !donationType && styles.placeholder]}
          >
            {donationType || ""}
          </Text>
          <Ionicons name="chevron-down" size={18} color={MUTED} />
        </Pressable>
        {showDonationDropdown && (
          <View style={styles.dropdown}>
            {DONATION_TYPES.map((opt) => (
              <Pressable
                key={opt}
                style={styles.dropdownItem}
                onPress={() => {
                  setDonationType(opt);
                  setShowDonationDropdown(false);
                }}
              >
                <Text style={styles.dropdownText}>{opt}</Text>
              </Pressable>
            ))}
          </View>
        )}

        {/* Date / Time */}
        <View style={styles.row}>
          <View style={styles.halfField}>
            <Text style={styles.label}>Date</Text>
            <Pressable
              style={styles.inputWithIcon}
              onPress={() => setShowDatePicker(true)}
            >
              <Text style={[styles.inputText, !date && styles.placeholder]}>
                {date ? fmt(date) : ""}
              </Text>
              <Ionicons name="calendar-outline" size={18} color={MUTED} />
            </Pressable>
            {showDatePicker && (
              <DateTimePicker
                value={date || new Date()}
                mode="date"
                display="default"
                onChange={onDateChange}
              />
            )}
          </View>
          <View style={styles.halfField}>
            <Text style={styles.label}>Time</Text>
            <Pressable
              style={styles.inputWithIcon}
              onPress={() => setShowTimePicker(true)}
            >
              <Text style={[styles.inputText, !time && styles.placeholder]}>
                {time ? fmtTime(time) : ""}
              </Text>
            </Pressable>
            {showTimePicker && (
              <DateTimePicker
                value={time || new Date()}
                mode="time"
                display="default"
                onChange={onTimeChange}
              />
            )}
          </View>
        </View>

        {/* Submit */}
        <View style={styles.submitRow}>
          <Pressable style={styles.submitBtn} onPress={() => {}}>
            <Text style={styles.submitText}>Submit</Text>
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

  title: {
    fontSize: 24,
    fontWeight: "900",
    color: TEXT_CLR,
    marginBottom: 16,
  },

  checkRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 18,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: BORDER,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  checkboxChecked: {
    backgroundColor: RED_BTN,
    borderColor: RED_BTN,
  },
  checkLabel: {
    fontWeight: "700",
    color: TEXT_CLR,
    fontSize: 14,
  },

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

  placeholder: {
    color: "#ccc",
  },

  row: {
    flexDirection: "row",
    gap: 12,
  },

  halfField: {
    flex: 1,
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

  submitRow: {
    alignItems: "center",
    marginTop: 20,
  },
  submitBtn: {
    backgroundColor: RED_BTN,
    paddingVertical: 14,
    paddingHorizontal: 50,
    borderRadius: 12,
    alignItems: "center",
  },
  submitText: {
    color: "#fff",
    fontWeight: "900",
    fontSize: 15,
  },
});
