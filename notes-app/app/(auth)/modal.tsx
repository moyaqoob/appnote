import images from "@/lib/assets";
import { Ionicons } from "@expo/vector-icons";
import { useFonts } from "expo-font";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
export default function modal() {
  return (
    <View style={styles.container}>
      <View>
        <Image source={images.HeroImage1} style={styles.image} />
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.title}>All Thoughts One Place</Text>
        <Text style={styles.text}>
          Dive right in and clear that mind of yours by writing your thoughts
          down.
        </Text>
      </View>
      <View>
        <TouchableOpacity>
          <Ionicons name="chevron-forward" size={20} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "column",
    alignContent: "center",
    justifyContent: "space-between",
  },
  textContainer: {
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 40,
    backgroundColor: "red",
  },

  image: {
    width: 334,
    height: 320,
    alignSelf: "center",
    position: "relative",
    top: 50,
  },
  title: {
    fontSize: 40,
    fontWeight: "bold",
    fontFamily: "OtamaEp",
  },
  text: {
    color: "#686868",
    fontSize: 20,
    fontWeight: "400",
    lineHeight: 21.6,
    fontFamily: "OtamaEp",
  },
});
