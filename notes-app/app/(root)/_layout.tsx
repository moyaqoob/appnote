import { Stack, Tabs } from "expo-router";
import React from "react";

import { HapticTab } from "@/components/haptic-tab";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import Icon from "react-native-vector-icons/Ionicons";

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <Stack screenOptions={{headerShown:false}}/>
  );
}
