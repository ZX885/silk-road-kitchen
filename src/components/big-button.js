import { Pressable, StyleSheet, Text } from "react-native";

import { Colors, FontSizes, MIN_BUTTON_HEIGHT } from "@/constants/theme";

// A big full-width button. Props: label (text), onPress (function) and
// disabled (true greys it out and it does nothing).
export default function BigButton({ label, onPress, disabled = false }) {
  return (
    <Pressable
      disabled={disabled}
      onPress={() => {
        if (!disabled) {
          onPress();
        }
      }}
      style={({ pressed }) => [
        styles.button,
        disabled && styles.disabled,
        pressed && !disabled && styles.pressed,
      ]}>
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
  disabled: {
    backgroundColor: "#BDB3A6",
  },
  label: {
    color: Colors.cream,
    fontSize: FontSizes.body,
    fontWeight: "bold",
  },
});
