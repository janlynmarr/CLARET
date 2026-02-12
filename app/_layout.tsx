import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="landing" />
      <Stack.Screen name="login" />
      <Stack.Screen name="register" />
      <Stack.Screen name="home" />
      <Stack.Screen name="forgot-password" />
      <Stack.Screen name="schedule-donation" />
      <Stack.Screen name="find-blood-banks" />
      <Stack.Screen name="donation-history" />
      <Stack.Screen name="notifications" />
      <Stack.Screen name="profile" />
      <Stack.Screen name="request-blood" />
      <Stack.Screen name="request-details" />
      <Stack.Screen name="blood-bank-home" />
    </Stack>
  );
}
