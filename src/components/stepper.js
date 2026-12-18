import { Pressable, StyleSheet, Text, View } from "react-native";

import { Colors, FontSizes, MIN_BUTTON_HEIGHT } from "@/constants/theme";

// The "- 1 +" control. Props: value (number), onChange (function that gets
// the new number) and min (the smallest allowed number).
export default function Stepper({ value, onChange, min = 1 }) {
  function minus() {
    if (value > min) {
      onChange(value - 1);
    }
  }

  return (
    <View style={styles.row}>
      <Pressable
        onPress={minus}
        accessibilityLabel="Less"
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
        <Text style={styles.buttonText}>-</Text>
      </Pressable>
      <Text style={styles.value}>{value}</Text>
      <Pressable
        onPress={() => onChange(value + 1)}
        accessibilityLabel="More"
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
        <Text style={styles.buttonText}>+</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  button: {
    width: MIN_BUTTON_HEIGHT,
    height: MIN_BUTTON_HEIGHT,
    borderRadius: 12,
    backgroundColor: Colors.terracotta,
    alignItems: "center",
    justifyContent: "center",
  },
  pressed: {
    opacity: 0.7,
  },
  buttonText: {
    color: Colors.cream,
    fontSize: FontSizes.title,
    fontWeight: "bold",
  },
  value: {
    minWidth: 60,
    textAlign: "center",
    fontSize: FontSizes.title,
    fontWeight: "bold",
    color: Colors.brown,
  },
});
