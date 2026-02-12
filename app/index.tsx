import { router } from "expo-router";
import { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";

export default function Splash() {
  useEffect(() => {
    const t = setTimeout(() => router.replace("/landing"), 1200);
    return () => clearTimeout(t);
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>CLARET</Text>
      <Text style={styles.tag}>Blood Donation & Inventory</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#C62828",
    alignItems: "center",
    justifyContent: "center",
  },
  logo: { color: "#fff", fontSize: 40, fontWeight: "900", letterSpacing: 2 },
  tag: { color: "#fff", marginTop: 8, opacity: 0.9 },
});
