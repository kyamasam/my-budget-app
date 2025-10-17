// app/_layout.tsx

import { SplashScreen, Stack } from "expo-router";
import { useEffect } from "react";
import "./global.css";

// Keep the splash screen visible while we fetch resources
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  // Add a useEffect to hide the splash screen once the layout is rendered.
  useEffect(() => {
    // You can add any logic here to load fonts, make API calls, etc.
    // For this example, we'll just hide it immediately.
    SplashScreen.hideAsync();
  }, []); // The empty dependency array ensures this runs only once.

  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* <Stack.Screen name="index" /> */}
      <Stack.Screen name="login" />
      <Stack.Screen name="sign-up" />
      <Stack.Screen name="forget-password" />
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    </Stack>
  );
}
