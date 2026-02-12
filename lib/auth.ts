import AsyncStorage from "@react-native-async-storage/async-storage";

export type Role = "donor" | "patient" | "bloodbank";

const KEY = "claret_session";

export async function saveSession(session: {
  role: Role;
  email: string;
  name: string;
}) {
  await AsyncStorage.setItem(KEY, JSON.stringify(session));
}

export async function getSession(): Promise<null | {
  role: Role;
  email: string;
  name: string;
}> {
  const raw = await AsyncStorage.getItem(KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export async function clearSession() {
  await AsyncStorage.removeItem(KEY);
}
