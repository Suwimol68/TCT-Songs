import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Platform } from "react-native";

export default function RootLayout() {
  return (
    <>
      <StatusBar
        style="light"
        translucent
        backgroundColor="transparent"
      />

      <Stack
        initialRouteName="index"
        screenOptions={{
          // ซ่อน Header ของ Expo Router
          headerShown: false,

          // พื้นหลังหลักของทุกหน้า
          contentStyle: {
            backgroundColor: "#F7E8C9",
          },

          // Animation
          animation:
            Platform.OS === "ios"
              ? "default"
              : "slide_from_right",

          animationDuration: 300,

          // Gesture
          gestureEnabled: true,
          fullScreenGestureEnabled: true,

          // Presentation
          presentation: "card",
        }}
      >
        <Stack.Screen
          name="index"
          options={{
            animation: "fade",
          }}
        />

        <Stack.Screen
          name="preview"
          options={{
            animation: "slide_from_right",
          }}
        />
      </Stack>
    </>
  );
}