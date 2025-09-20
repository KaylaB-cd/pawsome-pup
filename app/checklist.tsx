import { View, Text, StyleSheet } from "react-native";

export default function Checklist() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Your Puppy Checklist 📝</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#A6D7D2",
  },
  text: {
    fontSize: 20,
  },
});