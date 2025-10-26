import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useRouter } from "expo-router";
import { useRoute } from "@react-navigation/native";
export default function HomeScreen() {
  const router = useRouter();
  return (
    <View style={styles.titleContainer}>
      <TouchableOpacity onPress={()=>router.push("/(auth)/modal")}>
        <Text style={styles.headerText}>Notes App</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  headerText: {
    backgroundColor: "red",
    padding: 6,
    borderRadius: 8,
    textAlign: "center",
  },
});
