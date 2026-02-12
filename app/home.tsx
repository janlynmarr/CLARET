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
const TEXT = "#111";
const MUTED = "#777";
const BORDER = "#E9E9E9";
const BG = "#fff";

export default function Home() {
  // demo data (replace later with API)
  const userName = "User";

  const totalDonations = 7;
  const nextEligibleDays = 12;
  const donorLevel = "Gold";

  const appt = {
    date: "February 20, 2026 at 10:00 AM",
    place: "Dasmariñas City Medical Center",
  };

  const donationHistory = [
    {
      id: "d1",
      place: "Dasmariñas City Medical Center",
      date: "2025-12-27",
      ml: "450ml",
      status: "Completed",
    },
    {
      id: "d2",
      place: "Red Cross Blood Bank",
      date: "2025-07-15",
      ml: "450ml",
      status: "Completed",
    },
  ];

  const activeRequests = [
    {
      id: "r1",
      blood: "O+",
      level: "Urgent",
      status: "Searching",
      hospital: "Dasmariñas City Medical Center",
      date: "2026-02-07",
      units: 2,
      matches: 3,
    },
    {
      id: "r2",
      blood: "O+",
      level: "Normal",
      status: "Match Found",
      hospital: "Dasmariñas City Medical Center",
      date: "2026-01-05",
      units: 1,
      matches: 5,
    },
  ];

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
            <Ionicons name="mail-outline" size={20} color={TEXT} />
          </Pressable>

          <Pressable
            style={styles.iconBtn}
            onPress={() => router.push("/profile")}
          >
            <Ionicons name="person-circle-outline" size={24} color={TEXT} />
            <Ionicons name="chevron-down" size={16} color={TEXT} />
          </Pressable>
        </View>
      </View>

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Welcome */}
        <Text style={styles.welcome}>Welcome back, [{userName}]!</Text>

        {/* Stats */}
        <StatCard title="Total Donations" value={String(totalDonations)} />
        <StatCard
          title="Next Eligible"
          value={String(nextEligibleDays)}
          suffix="days"
        />
        <StatCard title="Donor Level" value={donorLevel} valueColor="#C9A227" />

        {/* Action buttons card */}
        <View style={styles.actionsCard}>
          <Pressable
            style={[styles.bigPrimary, { marginBottom: 10 }]}
            onPress={() => router.push("/schedule-donation")}
          >
            <Text style={styles.bigPrimaryText}>Schedule Donation</Text>
          </Pressable>

          <Pressable
            style={[styles.bigPrimary, { marginBottom: 10 }]}
            onPress={() => router.push("/request-blood")}
          >
            <Text style={styles.bigPrimaryText}>Request for Blood</Text>
          </Pressable>

          <Pressable
            style={styles.bigGhost}
            onPress={() => router.push("/find-blood-banks")}
          >
            <Text style={styles.bigGhostText}>Find Blood Banks</Text>
          </Pressable>
        </View>

        {/* Appointment */}
        <View style={styles.apptCard}>
          <View style={styles.apptTop}>
            <Ionicons name="calendar-outline" size={18} color={TEXT} />
            <Text style={styles.apptTitle}>Upcoming Appointment</Text>
          </View>

          <Text style={styles.apptDate}>{appt.date}</Text>

          <View style={styles.apptPlaceRow}>
            <Ionicons name="location-outline" size={16} color={MUTED} />
            <Text style={styles.apptPlace}>{appt.place}</Text>
          </View>

          <View style={styles.apptActions}>
            <Pressable
              style={[styles.smallBtn, styles.smallBtnPrimary]}
              onPress={() => {}}
            >
              <Text style={styles.smallBtnPrimaryText}>Get Directions</Text>
            </Pressable>
            <Pressable
              style={[styles.smallBtn, styles.smallBtnGhost]}
              onPress={() => {}}
            >
              <Text style={styles.smallBtnGhostText}>Reschedule</Text>
            </Pressable>
          </View>
        </View>

        {/* Donation history */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Donation History</Text>
          <Text style={styles.sectionSub}>Your recent blood donations</Text>

          {donationHistory.map((h) => (
            <View key={h.id} style={styles.historyItem}>
              <View style={styles.historyLeft}>
                <View style={styles.avatar} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.historyPlace}>{h.place}</Text>
                  <Text style={styles.historyDate}>{h.date}</Text>
                </View>
              </View>

              <View style={styles.historyRight}>
                <Text style={styles.historyMl}>{h.ml}</Text>
                <View style={styles.statusPill}>
                  <Text style={styles.statusText}>{h.status}</Text>
                </View>
              </View>
            </View>
          ))}

          <Pressable
            style={styles.viewAll}
            onPress={() => router.push("/donation-history")}
          >
            <Text style={styles.viewAllText}>View all history</Text>
          </Pressable>
        </View>

        {/* Active Blood Requests */}
        <View style={[styles.sectionCard, { marginTop: 14 }]}>
          <Text style={styles.sectionTitle}>Active Blood Requests</Text>
          <Text style={styles.sectionSub}>
            Track the status of your blood requests
          </Text>

          {activeRequests.map((r) => (
            <View key={r.id} style={styles.reqCard}>
              <View style={styles.reqTopRow}>
                <View style={styles.reqLeft}>
                  <View style={styles.reqAvatar} />
                  <View style={{ flex: 1 }}>
                    <View style={styles.reqTitleRow}>
                      <Text style={styles.reqBlood}>{r.blood}</Text>
                      <Pill
                        text={r.level}
                        kind={r.level === "Urgent" ? "urgent" : "normal"}
                      />
                    </View>
                    <Text style={styles.reqHospital}>{r.hospital}</Text>
                    <Text style={styles.reqDate}>{r.date}</Text>
                  </View>
                </View>

                <Pill
                  text={r.status}
                  kind={r.status === "Match Found" ? "ok" : "search"}
                />
              </View>

              <View style={styles.reqBottomRow}>
                <Text style={styles.reqMeta}>Units: {r.units}</Text>
                <Text style={styles.reqMeta}>Matches: {r.matches}</Text>

                <Pressable
                  style={styles.reqBtn}
                  onPress={() => router.push("/request-details")}
                >
                  <Text style={styles.reqBtnText}>View Details</Text>
                </Pressable>
              </View>
            </View>
          ))}
        </View>

        <View style={{ height: 20 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

function StatCard({
  title,
  value,
  suffix,
  valueColor,
}: {
  title: string;
  value: string;
  suffix?: string;
  valueColor?: string;
}) {
  return (
    <View style={styles.statCard}>
      <View style={styles.statIcon} />
      <View style={{ flex: 1 }}>
        <Text style={styles.statTitle}>{title}</Text>
        <View style={styles.valueRow}>
          <Text
            style={[
              styles.statValue,
              valueColor ? { color: valueColor } : null,
            ]}
          >
            {value}
          </Text>
          {!!suffix && <Text style={styles.statSuffix}>{suffix}</Text>}
        </View>
      </View>
    </View>
  );
}

function Pill({
  text,
  kind,
}: {
  text: string;
  kind: "urgent" | "normal" | "search" | "ok";
}) {
  const style =
    kind === "urgent"
      ? styles.pillUrgent
      : kind === "normal"
        ? styles.pillNormal
        : kind === "ok"
          ? styles.pillOk
          : styles.pillSearch;

  const textStyle =
    kind === "urgent"
      ? styles.pillUrgentText
      : kind === "normal"
        ? styles.pillNormalText
        : kind === "ok"
          ? styles.pillOkText
          : styles.pillSearchText;

  return (
    <View style={[styles.pillBase, style]}>
      <Text style={[styles.pillTextBase, textStyle]}>{text}</Text>
    </View>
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

  welcome: { fontSize: 20, fontWeight: "900", color: TEXT, marginBottom: 14 },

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
  statTitle: { color: MUTED, fontWeight: "700", marginBottom: 4 },
  valueRow: { flexDirection: "row", alignItems: "baseline" },
  statValue: { fontSize: 22, fontWeight: "900", color: RED, marginRight: 6 },
  statSuffix: { color: MUTED, fontWeight: "700" },

  actionsCard: {
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 16,
    padding: 14,
    backgroundColor: "#fff",
    marginTop: 6,
    marginBottom: 14,
  },
  bigPrimary: {
    backgroundColor: RED_BTN,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  bigPrimaryText: { color: "#fff", fontWeight: "900", fontSize: 12.5 },
  bigGhost: {
    backgroundColor: "#fff",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
    borderWidth: 1,
    borderColor: BORDER,
  },
  bigGhostText: { color: TEXT, fontWeight: "900", fontSize: 12.5 },

  apptCard: {
    borderWidth: 1,
    borderColor: "#E07A7A",
    backgroundColor: RED_SOFT,
    borderRadius: 16,
    padding: 14,
    marginBottom: 14,
  },
  apptTop: { flexDirection: "row", alignItems: "center", marginBottom: 8 },
  apptTitle: { fontWeight: "900", color: TEXT, marginLeft: 8 },
  apptDate: { fontSize: 14, fontWeight: "900", color: TEXT, marginBottom: 8 },
  apptPlaceRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  apptPlace: { color: MUTED, fontWeight: "700", marginLeft: 6, flex: 1 },

  apptActions: { flexDirection: "row" },
  smallBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: "center",
  },
  smallBtnPrimary: { backgroundColor: RED_BTN, marginRight: 10 },
  smallBtnPrimaryText: { color: "#fff", fontWeight: "900", fontSize: 12 },
  smallBtnGhost: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: BORDER,
  },
  smallBtnGhostText: { color: TEXT, fontWeight: "900", fontSize: 12 },

  sectionCard: {
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 16,
    backgroundColor: "#fff",
    padding: 14,
  },
  sectionTitle: { fontSize: 16, fontWeight: "900", color: TEXT },
  sectionSub: { color: MUTED, marginTop: 4, marginBottom: 12 },

  historyItem: {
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
  historyLeft: { flexDirection: "row", alignItems: "center", flex: 1 },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: RED_BTN,
    marginRight: 10,
  },
  historyPlace: { fontWeight: "900", color: TEXT, fontSize: 12.5 },
  historyDate: { color: MUTED, fontSize: 12, marginTop: 2 },
  historyRight: { alignItems: "flex-end" },
  historyMl: { fontWeight: "900", color: TEXT, fontSize: 12, marginBottom: 6 },
  statusPill: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    backgroundColor: "#EFEFEF",
  },
  statusText: { fontSize: 11, fontWeight: "900", color: TEXT },

  viewAll: {
    marginTop: 6,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: "#fff",
  },
  viewAllText: { fontWeight: "900", color: TEXT },

  // Requests
  reqCard: {
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 14,
    padding: 12,
    backgroundColor: "#fff",
    marginBottom: 12,
  },
  reqTopRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  reqLeft: {
    flexDirection: "row",
    alignItems: "flex-start",
    flex: 1,
    marginRight: 10,
  },
  reqAvatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: RED_BTN,
    marginRight: 10,
  },

  reqTitleRow: { flexDirection: "row", alignItems: "center" },
  reqBlood: { fontWeight: "900", color: TEXT, marginRight: 8 },

  reqHospital: { color: TEXT, fontWeight: "800", fontSize: 12 },
  reqDate: { color: MUTED, marginTop: 2, fontSize: 11.5 },

  reqBottomRow: { flexDirection: "row", alignItems: "center" },
  reqMeta: { color: MUTED, fontWeight: "700", fontSize: 11.5, marginRight: 12 },

  reqBtn: {
    marginLeft: "auto",
    backgroundColor: RED_BTN,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 10,
  },
  reqBtnText: { color: "#fff", fontWeight: "900", fontSize: 11.5 },

  // Pills
  pillBase: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    marginLeft: 8,
  },
  pillTextBase: { fontSize: 11, fontWeight: "900" },

  pillUrgent: {
    backgroundColor: "#FBE4E4",
    borderWidth: 1,
    borderColor: "#E07A7A",
  },
  pillUrgentText: { color: "#B71C1C" },

  pillNormal: {
    backgroundColor: "#EFEFEF",
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  pillNormalText: { color: "#444" },

  pillSearch: {
    backgroundColor: "#F1F5FF",
    borderWidth: 1,
    borderColor: "#9BB2FF",
  },
  pillSearchText: { color: "#2F5BFF" },

  pillOk: {
    backgroundColor: "#E8F7EE",
    borderWidth: 1,
    borderColor: "#8AD6A1",
  },
  pillOkText: { color: "#1B7F3B" },
});
