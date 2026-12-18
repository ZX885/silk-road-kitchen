import { useState } from "react";
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { Colors, FontSizes, MIN_BUTTON_HEIGHT } from "@/constants/theme";

// A field that looks like a text box. Tapping it opens a list in a Modal.
// Props: value (the chosen value or null), placeholder (text when nothing is
// chosen), options (list of { value, label, disabled }) and onSelect
// (function that gets the chosen value).
export default function SelectField({ value, placeholder, options, onSelect }) {
  const [open, setOpen] = useState(false);

  const chosen = options.find((option) => option.value === value);

  function choose(option) {
    if (option.disabled) {
      return;
    }
    onSelect(option.value);
    setOpen(false);
  }

  return (
    <View style={styles.wrapper}>
      <Pressable onPress={() => setOpen(true)} style={styles.field}>
        <Text style={[styles.fieldText, !chosen && styles.placeholder]}>
          {chosen ? chosen.label : placeholder}
        </Text>
        <Text style={styles.arrow}>▾</Text>
      </Pressable>

      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        <Pressable style={styles.backdrop} onPress={() => setOpen(false)}>
          <View style={styles.sheet}>
            <ScrollView>
              {options.map((option) => (
                <Pressable
                  key={option.value}
                  disabled={option.disabled}
                  onPress={() => choose(option)}
                  style={[
                    styles.option,
                    option.value === value && styles.selected,
                    option.disabled && styles.optionDisabled,
                  ]}>
                  <Text
                    style={[
                      styles.optionText,
                      option.value === value && styles.selectedText,
                      option.disabled && styles.disabledText,
                    ]}>
                    {option.label}
                  </Text>
                </Pressable>
              ))}
            </ScrollView>
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
  },
  field: {
    minHeight: MIN_BUTTON_HEIGHT,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 2,
    borderColor: Colors.brown,
    borderRadius: 12,
    paddingHorizontal: 12,
    backgroundColor: "#FFFFFF",
  },
  fieldText: {
    fontSize: FontSizes.body,
    color: Colors.brown,
  },
  placeholder: {
    color: "#8A7B6E",
  },
  arrow: {
    fontSize: FontSizes.body,
    color: Colors.brown,
  },
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(59, 36, 22, 0.5)",
    justifyContent: "center",
    padding: 24,
  },
  sheet: {
    maxHeight: "80%",
    backgroundColor: Colors.cream,
    borderRadius: 12,
    padding: 8,
  },
  option: {
    minHeight: MIN_BUTTON_HEIGHT,
    justifyContent: "center",
    paddingHorizontal: 12,
    borderRadius: 12,
  },
  selected: {
    backgroundColor: Colors.terracotta,
  },
  optionDisabled: {
    backgroundColor: "#E4DCCF",
  },
  optionText: {
    fontSize: FontSizes.body,
    fontWeight: "bold",
    color: Colors.brown,
  },
  selectedText: {
    color: Colors.cream,
  },
  disabledText: {
    color: "#8A7B6E",
  },
});
