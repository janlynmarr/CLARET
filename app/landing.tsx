import { router } from "expo-router";
import React from "react";
import {
  Dimensions,
  ImageBackground,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

const { width } = Dimensions.get("window");
const P = 20;
const CARD_GAP = 12;
const CARD_W = (width - P * 2 - CARD_GAP) / 2;

const RED = "#C62828";
const TEXT = "#111";
const MUTED = "#666";
const BORDER = "#EDEDED";

export default function Landing() {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* HEADER */}
        <View style={styles.header}>
          <View style={styles.brandRow}>
            <View style={styles.dropDot} />
            <Text style={styles.logo}>CLARET</Text>
          </View>

          <View style={styles.headerActions}>
            <Pressable
              onPress={() => router.push("/login")}
              style={styles.loginBtn}
            >
              <Text style={styles.loginText}>Login</Text>
            </Pressable>

            <Pressable
              onPress={() => router.push("/register")}
              style={styles.signupBtn}
            >
              <Text style={styles.signupText}>Sign up</Text>
            </Pressable>
          </View>
        </View>

        {/* HERO CARD */}
        <View style={styles.heroCard}>
          <ImageBackground
            source={{
              uri: "https://images.unsplash.com/photo-1615461065929-4f8ffed6ca40?auto=format&fit=crop&w=1600&q=80",
            }}
            style={styles.heroImage}
            imageStyle={styles.heroImageRadius}
          >
            {/* overlay para readable */}
            <View style={styles.heroOverlay} />
          </ImageBackground>

          <View style={styles.heroBody}>
            <Text style={styles.heroTitle}>
              Saving Lives,{"\n"}One Drop at a Time
            </Text>
            <Text style={styles.heroSub}>
              Join Claret and help hospitals and patients by responding to
              emergency blood needs near you.
            </Text>

            <Pressable
              style={({ pressed }) => [
                styles.primaryBtn,
                pressed && styles.pressed,
              ]}
              onPress={() => router.push("/home")} // palitan later kung may request flow ka
            >
              <Text style={styles.primaryText}>Request Blood (Emergency)</Text>
            </Pressable>

            <Pressable
              style={({ pressed }) => [
                styles.secondaryBtn,
                pressed && styles.pressed,
              ]}
              onPress={() => router.push("/register")} // donor flow
            >
              <Text style={styles.secondaryText}>Become a Donor</Text>
            </Pressable>
          </View>
        </View>

        {/* FEATURES */}
        <Text style={styles.sectionTitle}>Powerful Features</Text>
        <Text style={styles.sectionSub}>
          Whether you’re a donor, recipient, or blood bank, Claret provides the
          tools you need to make a difference.
        </Text>

        <View style={styles.grid}>
          <FeatureCard title="GPS Location Services" />
          <FeatureCard title="Automated Notifications" />
          <FeatureCard title="Secure & Reliable" />
          <FeatureCard title="Real-Time Inventory" />
          <FeatureCard title="Community Driven" />
          <FeatureCard title="Smart Matching" />
        </View>

        {/* HOW IT WORKS (simple version) */}
        <Text style={[styles.sectionTitle, { marginTop: 14 }]}>
          How It Works
        </Text>
        <Text style={styles.sectionSub}>
          Simple steps to start saving lives
        </Text>

        <View style={styles.stepsRow}>
          <StepBubble n="1" label="Sign Up" />
          <StepBubble n="2" label="Connect" />
          <StepBubble n="3" label="Save Lives" />
        </View>

        {/* CTA */}
        <View style={styles.cta}>
          <Text style={styles.ctaTitle}>Ready to Make a Difference?</Text>
          <Text style={styles.ctaSub}>
            Join thousands of donors and recipients using Claret to save lives
            every day.
          </Text>

          <Pressable
            style={({ pressed }) => [
              styles.ctaBtn,
              pressed && styles.ctaBtnPressed,
            ]}
            onPress={() => router.push("/register")}
          >
            <Text style={styles.ctaText}>Sign Up Now</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function FeatureCard({ title }: { title: string }) {
  return (
    <View style={styles.card}>
      <View style={styles.icon} />
      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={styles.cardDesc}>
        {title === "GPS Location Services"
          ? "Find nearby blood banks and donors instantly."
          : title === "Automated Notifications"
            ? "Receive alerts for urgent blood requests."
            : title === "Secure & Reliable"
              ? "Your data is protected with secure storage."
              : title === "Real-Time Inventory"
                ? "Track available blood units in real-time."
                : title === "Community Driven"
                  ? "Build a network of donors and volunteers."
                  : "Smart matching based on type, location, and availability."}
      </Text>
    </View>
  );
}

function StepBubble({ n, label }: { n: string; label: string }) {
  return (
    <View style={styles.step}>
      <View style={styles.stepCircle}>
        <Text style={styles.stepNum}>{n}</Text>
      </View>
      <Text style={styles.stepLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#fff" },
  container: { flex: 1, backgroundColor: "#fff" },
  content: { paddingBottom: 24 },

  header: {
    paddingHorizontal: P,
    paddingTop: Platform.OS === "android" ? 10 : 6,
    paddingBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  brandRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  dropDot: { width: 10, height: 10, borderRadius: 3, backgroundColor: RED },
  logo: { fontWeight: "900", fontSize: 16, color: RED, letterSpacing: 1 },

  headerActions: { flexDirection: "row", alignItems: "center", gap: 10 },
  loginBtn: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: "#fff",
  },
  loginText: { fontWeight: "700", color: TEXT },
  signupBtn: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    backgroundColor: RED,
  },
  signupText: { color: "#fff", fontWeight: "800" },

  heroCard: {
    marginHorizontal: P,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: "#fff",
    overflow: "hidden",
  },
  heroImage: {
    height: 180,
    width: "100%",
  },
  heroImageRadius: { borderTopLeftRadius: 20, borderTopRightRadius: 20 },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.25)",
  },
  heroBody: {
    padding: 16,
  },
  heroTitle: {
    color: TEXT,
    fontSize: 22,
    fontWeight: "900",
    lineHeight: 26,
    marginBottom: 8,
  },
  heroSub: { color: MUTED, lineHeight: 18, marginBottom: 14 },

  primaryBtn: {
    backgroundColor: RED,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 10,
  },
  primaryText: { color: "#fff", fontWeight: "900" },

  secondaryBtn: {
    backgroundColor: "#fff",
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: BORDER,
    alignItems: "center",
  },
  secondaryText: { fontWeight: "800", color: TEXT },
  pressed: { opacity: 0.9 },

  sectionTitle: {
    marginTop: 18,
    marginHorizontal: P,
    fontSize: 18,
    fontWeight: "900",
    color: TEXT,
  },
  sectionSub: {
    marginTop: 6,
    marginHorizontal: P,
    color: MUTED,
    lineHeight: 18,
    marginBottom: 12,
  },

  grid: {
    paddingHorizontal: P,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: CARD_GAP,
  },
  card: {
    width: CARD_W,
    backgroundColor: "#FAFAFA",
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 16,
    padding: 12,
  },
  icon: {
    width: 28,
    height: 28,
    borderRadius: 10,
    backgroundColor: RED,
    marginBottom: 10,
  },
  cardTitle: {
    fontWeight: "900",
    fontSize: 12.5,
    color: TEXT,
    marginBottom: 6,
  },
  cardDesc: { fontSize: 11.5, color: MUTED, lineHeight: 16 },

  stepsRow: {
    marginTop: 10,
    paddingHorizontal: P,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  step: { alignItems: "center", width: (width - P * 2) / 3 },
  stepCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: RED,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 6,
  },
  stepNum: { color: "#fff", fontWeight: "900" },
  stepLabel: { fontWeight: "800", color: TEXT, fontSize: 12 },

  cta: {
    marginTop: 18,
    marginHorizontal: P,
    borderRadius: 18,
    backgroundColor: RED,
    padding: 18,
    alignItems: "center",
  },
  ctaTitle: { color: "#fff", fontWeight: "900", fontSize: 16, marginBottom: 6 },
  ctaSub: {
    color: "rgba(255,255,255,0.9)",
    textAlign: "center",
    lineHeight: 18,
    marginBottom: 12,
  },
  ctaBtn: {
    backgroundColor: "#fff",
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 12,
  },
  ctaBtnPressed: { opacity: 0.9 },
  ctaText: { fontWeight: "900", color: TEXT },
});
