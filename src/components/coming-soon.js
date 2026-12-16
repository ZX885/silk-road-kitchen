import { StyleSheet, Text, View } from "react-native";

import { Colors, FontSizes } from "@/constants/theme";

// Placeholder for a screen that is built in a later phase.
export default function ComingSoon({ title, phase }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.text}>Coming in Phase {phase}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.cream,
    padding: 24,
  },
  title: {
    fontSize: FontSizes.title,
    fontWeight: "bold",
    color: Colors.brown,
    marginBottom: 8,
  },
  text: {
    fontSize: FontSizes.body,
    color: Colors.brown,
  },
});
