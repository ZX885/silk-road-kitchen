import { Pressable, StyleSheet, Text } from "react-native";

import { Colors, FontSizes, MIN_BUTTON_HEIGHT } from "@/constants/theme";

// A big full-width button. Props: label (text) and onPress (function).
export default function BigButton({ label, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: Colors.terracotta,
    minHeight: MIN_BUTTON_HEIGHT,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
  },
  pressed: {
    opacity: 0.7,
  },
  label: {
    color: Colors.cream,
    fontSize: FontSizes.body,
    fontWeight: "bold",
  },
});
