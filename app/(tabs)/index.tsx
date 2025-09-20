import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import { Link } from "expo-router";
import { useFonts } from "expo-font";
import finn from "../../assets/finn.png";

export default function Home() {
  const [fontsLoaded] = useFonts({
    "PlaypenSans-Bold": require("../../assets/fonts/PlaypenSans-Bold.ttf"),
  });

  if (!fontsLoaded) return null;

  return (
    <View style={styles.container}>
      <Image source={finn} style={styles.image} />

      <Text style={styles.title}>🐾 Welcome to Pawsome Pup!</Text>

      <Link href="/checklist" asChild>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Go to Checklist</Text>
        </TouchableOpacity>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    backgroundColor: "#A6D7D2",
    paddingTop: 60,
  },
  image: {
    width: 350,
    height: 350,
    borderRadius: 90,
    marginBottom: 0,
  },
  title: {
    fontSize: 20,
    fontFamily: "PlaypenSans-Bold",
    marginBottom: 20,
    textAlign: "center",
    color: "#333",
  },
  button: {
    backgroundColor: "#220c859f", // Coral
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 999, // pill shape
    alignItems: "bottom",
    justifyContent: "bottom",
    marginTop: 150,
    elevation: 5, // Android shadow
  },
  buttonText: {
    fontFamily: "PlaypenSans-Bold",
    fontSize: 18,
    color: "#fff",
  },
});