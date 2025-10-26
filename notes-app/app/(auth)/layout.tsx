import React from "react";

import { Stack } from "expo-router";
import { useFonts } from "expo-font";

export default function AuthLayout() {
  const [loaded] = useFonts({
    'OtamaEp':require("../../assets/fonts/Otama-ep.otf")
  });

  if(!loaded) return null;
  return <Stack screenOptions={{ headerShown: false }} />;
}

// const styles = StyleSheet.create({});
