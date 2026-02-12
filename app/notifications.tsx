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
const RED_SOFT = "#FDECEC";
const TEXT = "#111";
const MUTED = "#777";
const BORDER = "#E9E9E9";
const BG = "#fff";

type Notif = {
  id: string;
  title: string;
  time: string;
  urgent?: boolean;
};

export default function Notifications() {
  const data: Notif[] = [
    {
      id: "1",
      title: "Urgent: O- blood needed",
      time: "2 hours ago",
      urgent: true,
    },
    {
      id: "2",
      title: "Thank you for your last donation!",
      time: "2 months ago",
    },
    { id: "3", title: "Incoming appointment reminder", time: "2 months ago" },
  ];

  return (
    <SafeAreaView style={styles.safe}>
      {/* HEADER */}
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

      {/* BODY */}
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Pressable
          style={styles.backBtn}
          onPress={() => router.push("/home")}
        >
          <Ionicons name="arrow-back" size={20} color={TEXT} />
          <Text style={styles.backText}>Back</Text>
        </Pressable>

        <Text style={styles.title}>Notifications</Text>

        <View style={{ marginTop: 10 }}>
          {data.map((n) => (
            <Pressable
              key={n.id}
              style={({ pressed }) => [
                styles.card,
                n.urgent ? styles.cardUrgent : styles.cardNormal,
                pressed && { opacity: 0.92 },
              ]}
              onPress={() => {}}
            >
              <Text style={styles.cardTitle}>{n.title}</Text>

              <View style={styles.timeRow}>
                <Ionicons name="time-outline" size={16} color={MUTED} />
                <Text style={styles.timeText}>{n.time}</Text>
              </View>
            </Pressable>
          ))}
        </View>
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

  brandText: {
    fontWeight: "900",
    letterSpacing: 1,
    color: RED,
    fontSize: 16,
  },

  headerActions: {
    flexDirection: "row",
    alignItems: "center",
  },

  iconBtn: {
    flexDirection: "row",
    alignItems: "center",
    padding: 6,
    borderRadius: 10,
    marginLeft: 10,
  },

  container: { flex: 1, backgroundColor: BG },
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
    color: TEXT,
    fontSize: 14,
  },

  title: {
    fontSize: 26,
    fontWeight: "900",
    color: TEXT,
    marginTop: 6,
  },

  card: {
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
  },

  cardUrgent: {
    backgroundColor: RED_SOFT,
    borderWidth: 1,
    borderColor: "#E07A7A",
  },

  cardNormal: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: BORDER,
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 8 },
    elevation: 1,
  },

  cardTitle: {
    fontSize: 16,
    fontWeight: "900",
    color: TEXT,
    marginBottom: 12,
  },

  timeRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  timeText: {
    marginLeft: 8,
    color: MUTED,
    fontWeight: "700",
  },
});
