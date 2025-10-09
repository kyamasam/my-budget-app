import { AuthProvider } from "@/contexts/AuthContext";
import { Stack } from "expo-router";
import "./global.css";

export default function RootLayout() {
  return (
    <AuthProvider>
      <Stack screenOptions={{ headerShown: false }}>
        
        <Stack.Screen name="index" />
        <Stack.Screen name="login" />
        <Stack.Screen name="sign-up" />
        <Stack.Screen name="spend" />
        <Stack.Screen name="forget-password" />
        <Stack.Screen name="(tabs)" />
      </Stack>
    </AuthProvider>
  );
}
