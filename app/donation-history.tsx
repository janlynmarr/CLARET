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
const TEXT_CLR = "#111";
const BORDER = "#E9E9E9";
const BG = "#fff";

export default function DonationHistory() {
  return (
    <SafeAreaView style={styles.safe}>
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
      >
        <Pressable
          style={styles.backBtn}
          onPress={() => router.push("/home")}
        >
          <Ionicons name="arrow-back" size={20} color={TEXT_CLR} />
          <Text style={styles.backText}>Back</Text>
        </Pressable>

        <Text style={styles.title}>Donation History</Text>

        <View style={styles.placeholder}>
          <Text style={styles.placeholderText}>Donation History Screen</Text>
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
    fontSize: 26,
    fontWeight: "900",
    color: TEXT_CLR,
    marginTop: 6,
  },

  placeholder: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 60,
  },
  placeholderText: {
    color: "#999",
    fontSize: 16,
  },
});
