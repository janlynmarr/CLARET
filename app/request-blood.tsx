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

const BLOOD_COMPONENTS = [
  "Whole Blood",
  "Packed RBC",
  "Washed RBC",
  "Buffy Coat-Poor RBC",
  "Platelet Concentrate",
  "Apheresis Platelets",
  "Leukocyte-Poor Platelet Concentrate",
  "Fresh Frozen Plasma",
  "Leukocyte-Poor Fresh Frozen Plasma",
  "Cryoprecipitate",
];

export default function RequestBlood() {
  const [step, setStep] = useState(1);

  // ── Step 1 fields ──
  const [urgent, setUrgent] = useState(false);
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
  const [attendingPhysician, setAttendingPhysician] = useState("");
  const [wardPayCharity, setWardPayCharity] = useState("");
  const [roomNo, setRoomNo] = useState("");
  const [telNo, setTelNo] = useState("");
  const [clinicalDiagnosis, setClinicalDiagnosis] = useState("");
  const [historyTransfusion, setHistoryTransfusion] = useState("");
  const [transfusionWhen, setTransfusionWhen] = useState("");
  const [transfusionWhere, setTransfusionWhere] = useState("");

  // ── Step 2 fields ──
  const [selectedComponents, setSelectedComponents] = useState<
    Record<string, boolean>
  >({});
  const [componentUnits, setComponentUnits] = useState<
    Record<string, string>
  >({});
  const [requestingPhysician, setRequestingPhysician] = useState("");

  const onBirthdayChange = (_: DateTimePickerEvent, selected?: Date) => {
    setShowBirthdayPicker(Platform.OS === "ios");
    if (selected) setBirthday(selected);
  };

  const fmt = (d: Date | null) =>
    d
      ? d.toLocaleDateString("en-US", {
          year: "numeric",
          month: "short",
          day: "numeric",
        })
      : "";

  const toggleComponent = (name: string) => {
    setSelectedComponents((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  const setUnits = (name: string, val: string) => {
    setComponentUnits((prev) => ({ ...prev, [name]: val }));
  };

  // ─────────────────────────── STEP 1 ───────────────────────────
  const renderStep1 = () => (
    <>
      {/* Urgent */}
      <Pressable style={styles.checkRow} onPress={() => setUrgent(!urgent)}>
        <View style={[styles.radioOuter, urgent && styles.radioOuterActive]}>
          {urgent && <View style={styles.radioInner} />}
        </View>
        <Text style={styles.checkLabel}>Urgent</Text>
      </Pressable>

      {/* Patient First Name */}
      <Text style={styles.label}>Patient First Name</Text>
      <TextInput
        style={styles.input}
        value={firstName}
        onChangeText={setFirstName}
      />

      {/* Patient Middle Name / Last Name */}
      <View style={styles.row}>
        <View style={styles.halfField}>
          <Text style={styles.label}>Patient Middle Name</Text>
          <TextInput
            style={styles.input}
            value={middleName}
            onChangeText={setMiddleName}
          />
        </View>
        <View style={styles.halfField}>
          <Text style={styles.label}>Patient Last Name</Text>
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

      {/* Attending Physician */}
      <Text style={styles.label}>Attending Physician</Text>
      <TextInput
        style={styles.input}
        value={attendingPhysician}
        onChangeText={setAttendingPhysician}
      />

      {/* Ward/Pay/Charity */}
      <Text style={styles.label}>Ward/Pay/Charity</Text>
      <TextInput
        style={styles.input}
        value={wardPayCharity}
        onChangeText={setWardPayCharity}
      />

      {/* Room No / Tel No */}
      <View style={styles.row}>
        <View style={styles.halfField}>
          <Text style={styles.label}>Room No.</Text>
          <TextInput
            style={styles.input}
            value={roomNo}
            onChangeText={setRoomNo}
          />
        </View>
        <View style={styles.halfField}>
          <Text style={styles.label}>Tel. No.</Text>
          <TextInput
            style={styles.input}
            value={telNo}
            onChangeText={setTelNo}
            keyboardType="phone-pad"
          />
        </View>
      </View>

      {/* Clinical Diagnosis */}
      <Text style={styles.label}>Clinical Diagnosis</Text>
      <TextInput
        style={styles.input}
        value={clinicalDiagnosis}
        onChangeText={setClinicalDiagnosis}
      />

      {/* History of Previous Transfusion */}
      <Text style={styles.label}>History of Previous Transfusion</Text>
      <TextInput
        style={styles.input}
        value={historyTransfusion}
        onChangeText={setHistoryTransfusion}
      />

      {/* When / Where */}
      <View style={styles.row}>
        <View style={styles.halfField}>
          <Text style={styles.label}>When</Text>
          <TextInput
            style={styles.input}
            value={transfusionWhen}
            onChangeText={setTransfusionWhen}
          />
        </View>
        <View style={styles.halfField}>
          <Text style={styles.label}>Where</Text>
          <TextInput
            style={styles.input}
            value={transfusionWhere}
            onChangeText={setTransfusionWhere}
          />
        </View>
      </View>

      {/* Next Button */}
      <View style={styles.btnRow}>
        <Pressable style={styles.nextBtn} onPress={() => setStep(2)}>
          <Text style={styles.nextBtnText}>Next</Text>
        </Pressable>
      </View>
    </>
  );

  // ─────────────────────────── STEP 2 ───────────────────────────
  const renderStep2 = () => (
    <>
      <Text style={styles.subtitle}>
        Please check component needed and indication for transfusion. Indicate
        number of units needed.
      </Text>

      {BLOOD_COMPONENTS.map((name) => {
        const checked = !!selectedComponents[name];
        return (
          <View key={name} style={styles.componentCard}>
            <Pressable
              style={styles.checkRow}
              onPress={() => toggleComponent(name)}
            >
              <View
                style={[styles.radioOuter, checked && styles.radioOuterActive]}
              >
                {checked && <View style={styles.radioInner} />}
              </View>
              <Text style={styles.componentName}>{name}</Text>
            </Pressable>

            <Text style={styles.unitsLabel}>Units needed</Text>
            <TextInput
              style={styles.input}
              value={componentUnits[name] || ""}
              onChangeText={(v) => setUnits(name, v)}
              keyboardType="number-pad"
              editable={checked}
              placeholder=""
            />
          </View>
        );
      })}

      {/* Requesting Physician */}
      <Text style={styles.label}>Requesting Physician</Text>
      <TextInput
        style={styles.input}
        value={requestingPhysician}
        onChangeText={setRequestingPhysician}
      />

      {/* Submit */}
      <View style={styles.btnRow}>
        <Pressable style={styles.submitBtn} onPress={() => {}}>
          <Text style={styles.submitBtnText}>Submit</Text>
        </Pressable>
      </View>
    </>
  );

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
            <Ionicons
              name="person-circle-outline"
              size={24}
              color={TEXT_CLR}
            />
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
          onPress={() => {
            if (step === 2) {
              setStep(1);
            } else {
              router.push("/home");
            }
          }}
        >
          <Ionicons name="arrow-back" size={20} color={TEXT_CLR} />
          <Text style={styles.backText}>Back</Text>
        </Pressable>

        <Text style={styles.title}>Request for Blood</Text>

        {step === 1 ? renderStep1() : renderStep2()}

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
    marginBottom: 6,
  },

  subtitle: {
    color: MUTED,
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 18,
  },

  // ── Form controls ──
  checkRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },

  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: BORDER,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  radioOuterActive: {
    borderColor: RED_BTN,
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: RED_BTN,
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

  // ── Component cards (step 2) ──
  componentCard: {
    marginBottom: 8,
  },

  componentName: {
    fontWeight: "800",
    color: TEXT_CLR,
    fontSize: 14,
  },

  unitsLabel: {
    fontWeight: "600",
    color: RED_BTN,
    fontSize: 11,
    marginBottom: 4,
    marginLeft: 2,
  },

  // ── Buttons ──
  btnRow: {
    alignItems: "center",
    marginTop: 18,
  },

  nextBtn: {
    backgroundColor: RED_BTN,
    paddingVertical: 14,
    paddingHorizontal: 50,
    borderRadius: 12,
    alignItems: "center",
  },
  nextBtnText: {
    color: "#fff",
    fontWeight: "900",
    fontSize: 15,
  },

  submitBtn: {
    backgroundColor: RED_BTN,
    paddingVertical: 14,
    paddingHorizontal: 50,
    borderRadius: 12,
    alignItems: "center",
    width: "100%",
  },
  submitBtnText: {
    color: "#fff",
    fontWeight: "900",
    fontSize: 15,
  },
});
