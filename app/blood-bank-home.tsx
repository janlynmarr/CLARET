import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import {
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

const RED = "#C62828";
const RED_BTN = "#D95858";
const RED_SOFT = "#FDECEC";
const TEXT_CLR = "#111";
const MUTED = "#777";
const BORDER = "#E9E9E9";
const BG = "#fff";
const GREEN = "#1B7F3B";
const GREEN_BG = "#E8F7EE";
const GREEN_BD = "#8AD6A1";
const YELLOW = "#B8860B";
const YELLOW_BG = "#FFF8E1";
const YELLOW_BD = "#E6CC80";
const COOL_BG = "#EAF4FF";
const COOL_BD = "#90BAE8";
const COOL_TXT = "#1A5FA0";

// ─── Demo data ───────────────────────────────────────────────
const stats = [
  {
    title: "Total Donations",
    value: "203",
    note: "+12 this week",
    noteColor: GREEN,
  },
  {
    title: "Critical Levels",
    value: "2",
    note: "Blood types below threshold",
    noteColor: RED,
  },
  {
    title: "Active Donors",
    value: "1,247",
    note: "+38 this month",
    noteColor: GREEN,
  },
  {
    title: "Today's Appointments",
    value: "8",
    note: "4 pending, 4 confirmed",
    noteColor: MUTED,
  },
];

type BloodRow = {
  type: string;
  units: number;
  optimal: number;
  critical: number;
  status: "Good" | "Low" | "Cool";
};

const inventory: BloodRow[] = [
  { type: "A+", units: 45, optimal: 50, critical: 20, status: "Good" },
  { type: "A-", units: 15, optimal: 30, critical: 10, status: "Low" },
  { type: "B+", units: 38, optimal: 45, critical: 15, status: "Cool" },
];

const scheduledDonors = [
  { donor: "Anonymous Donor", blood: "O+", time: "Today, 10:00am" },
  { donor: "Anonymous Donor", blood: "A+", time: "Today, 10:00am" },
  { donor: "Anonymous Donor", blood: "B+", time: "Today, 10:00am" },
];

const urgentRequests = [
  {
    blood: "O+",
    units: 3,
    hospital: "Dasmariñas City Medical Center",
  },
  {
    blood: "A-",
    units: 2,
    hospital: "Dasmariñas City Medical Center",
  },
];

// ─────────────────────────────────────────────────────────────
export default function BloodBankHome() {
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
      >
        {/* Title */}
        <Text style={styles.title}>Blood Bank Dashboard</Text>
        <Text style={styles.subtitle}>
          Manage blood inventory and coordinate donations.
        </Text>

        {/* Stat cards */}
        {stats.map((s, i) => (
          <View key={i} style={styles.statCard}>
            <View style={styles.statIcon} />
            <View style={{ flex: 1 }}>
              <Text style={styles.statTitle}>{s.title}</Text>
              <View style={styles.statValueRow}>
                <Text style={styles.statValue}>{s.value}</Text>
                <Text style={[styles.statNote, { color: s.noteColor }]}>
                  {s.note}
                </Text>
              </View>
            </View>
          </View>
        ))}

        {/* Blood Inventory */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Blood Inventory</Text>
          <Text style={styles.sectionSub}>
            Current stock levels by blood type
          </Text>

          {inventory.map((b, i) => {
            const pill =
              b.status === "Good"
                ? styles.pillGood
                : b.status === "Low"
                  ? styles.pillLow
                  : styles.pillCool;
            const pillText =
              b.status === "Good"
                ? styles.pillGoodText
                : b.status === "Low"
                  ? styles.pillLowText
                  : styles.pillCoolText;

            return (
              <View key={i} style={styles.invRow}>
                <View style={styles.invLeft}>
                  <View style={styles.invBadge}>
                    <Text style={styles.invBadgeText}>{b.type}</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.invUnits}>{b.units} Units</Text>
                    <Text style={styles.invMeta}>
                      Optimal: {b.optimal} | Critical: {b.critical}
                    </Text>
                  </View>
                </View>
                <View style={[styles.pillBase, pill]}>
                  <Text style={[styles.pillTextBase, pillText]}>
                    {b.status}
                  </Text>
                </View>
              </View>
            );
          })}

          <Pressable style={styles.viewAllBtn} onPress={() => {}}>
            <Text style={styles.viewAllText}>View all</Text>
          </Pressable>
        </View>

        {/* Scheduled Donors */}
        <View style={[styles.sectionCard, { marginTop: 14 }]}>
          <Text style={styles.sectionTitle}>Scheduled Donors</Text>
          <Text style={styles.sectionSub}>
            Upcoming donation appointments
          </Text>

          {/* Table header */}
          <View style={styles.tableHeader}>
            <Text style={[styles.thText, { flex: 1.2 }]}>Donor</Text>
            <Text style={[styles.thText, { flex: 0.8 }]}>Blood Type</Text>
            <Text style={[styles.thText, { flex: 1 }]}>Time</Text>
          </View>

          {scheduledDonors.map((d, i) => (
            <View
              key={i}
              style={[
                styles.tableRow,
                i === scheduledDonors.length - 1 && { borderBottomWidth: 0 },
              ]}
            >
              <Text style={[styles.tdText, styles.tdBold, { flex: 1.2 }]}>
                {d.donor}
              </Text>
              <Text style={[styles.tdText, { flex: 0.8 }]}>{d.blood}</Text>
              <Text style={[styles.tdText, { flex: 1 }]}>{d.time}</Text>
            </View>
          ))}

          <Pressable style={styles.viewAllBtn} onPress={() => {}}>
            <Text style={styles.viewAllText}>View all</Text>
          </Pressable>
        </View>

        {/* Urgent Requests */}
        <View style={[styles.urgentCard, { marginTop: 14 }]}>
          <Text style={styles.sectionTitle}>Urgent Requests</Text>

          {urgentRequests.map((r, i) => (
            <View key={i} style={styles.urgentRow}>
              <View style={styles.urgentTop}>
                <View style={styles.urgentBadge}>
                  <Text style={styles.urgentBadgeText}>{r.blood}</Text>
                </View>
                <Text style={styles.urgentUnits}>
                  {r.units} units needed
                </Text>
              </View>
              <Text style={styles.urgentHospital}>{r.hospital}</Text>
              <Pressable onPress={() => {}}>
                <Text style={styles.fulfillLink}>Fulfill Request</Text>
              </Pressable>
            </View>
          ))}

          <Pressable style={styles.viewAllBtn} onPress={() => {}}>
            <Text style={styles.viewAllText}>View all</Text>
          </Pressable>
        </View>

        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

// ─── Styles ──────────────────────────────────────────────────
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

  title: {
    fontSize: 22,
    fontWeight: "900",
    color: TEXT_CLR,
    marginBottom: 4,
  },
  subtitle: {
    color: MUTED,
    fontSize: 13,
    marginBottom: 16,
    lineHeight: 18,
  },

  // ── Stat cards ──
  statCard: {
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 14,
    backgroundColor: "#fff",
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 6 },
    elevation: 1,
  },
  statIcon: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: RED_BTN,
    marginRight: 12,
  },
  statTitle: { color: MUTED, fontWeight: "700", marginBottom: 2, fontSize: 13 },
  statValueRow: { flexDirection: "row", alignItems: "baseline" },
  statValue: {
    fontSize: 22,
    fontWeight: "900",
    color: RED,
    marginRight: 8,
  },
  statNote: { fontSize: 11.5, fontWeight: "700" },

  // ── Section cards ──
  sectionCard: {
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 16,
    backgroundColor: "#fff",
    padding: 14,
    marginTop: 2,
  },
  sectionTitle: { fontSize: 16, fontWeight: "900", color: TEXT_CLR },
  sectionSub: { color: MUTED, marginTop: 4, marginBottom: 14, fontSize: 12.5 },

  // ── Inventory rows ──
  invRow: {
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 14,
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
    backgroundColor: "#fff",
  },
  invLeft: { flexDirection: "row", alignItems: "center", flex: 1 },
  invBadge: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: RED_SOFT,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  invBadgeText: { fontWeight: "900", color: RED, fontSize: 13 },
  invUnits: { fontWeight: "900", color: TEXT_CLR, fontSize: 14 },
  invMeta: { color: MUTED, fontSize: 11, marginTop: 2 },

  // ── Pills ──
  pillBase: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
  },
  pillTextBase: { fontSize: 11, fontWeight: "900" },

  pillGood: { backgroundColor: GREEN_BG, borderWidth: 1, borderColor: GREEN_BD },
  pillGoodText: { color: GREEN },

  pillLow: { backgroundColor: YELLOW_BG, borderWidth: 1, borderColor: YELLOW_BD },
  pillLowText: { color: YELLOW },

  pillCool: { backgroundColor: COOL_BG, borderWidth: 1, borderColor: COOL_BD },
  pillCoolText: { color: COOL_TXT },

  // ── View all button ──
  viewAllBtn: {
    marginTop: 6,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: "#fff",
  },
  viewAllText: { fontWeight: "900", color: TEXT_CLR, fontSize: 13 },

  // ── Scheduled donors table ──
  tableHeader: {
    flexDirection: "row",
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: BORDER,
    marginBottom: 2,
  },
  thText: { fontWeight: "900", color: TEXT_CLR, fontSize: 12 },

  tableRow: {
    flexDirection: "row",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: BORDER,
    alignItems: "center",
  },
  tdText: { fontSize: 12, color: TEXT_CLR },
  tdBold: { fontWeight: "800" },

  // ── Urgent requests ──
  urgentCard: {
    borderWidth: 1,
    borderColor: "#E07A7A",
    borderRadius: 16,
    backgroundColor: RED_SOFT,
    padding: 14,
  },
  urgentRow: {
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 14,
    padding: 12,
    backgroundColor: "#fff",
    marginTop: 12,
  },
  urgentTop: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },
  urgentBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: BORDER,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  urgentBadgeText: { fontWeight: "900", color: TEXT_CLR, fontSize: 13 },
  urgentUnits: { color: MUTED, fontSize: 12, fontWeight: "700" },
  urgentHospital: {
    fontWeight: "800",
    color: TEXT_CLR,
    fontSize: 13,
    marginLeft: 2,
    marginBottom: 4,
  },
  fulfillLink: {
    color: RED,
    fontWeight: "900",
    fontSize: 12,
    marginLeft: 2,
  },
});
