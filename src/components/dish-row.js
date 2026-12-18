import { Pressable, StyleSheet, Text, View } from "react-native";

import { Colors, FontSizes } from "@/constants/theme";
import { formatPrice } from "@/utils/format-price";

// One dish in the menu list. Props: dish (a MenuItem) and onPress (function).
export default function DishRow({ dish, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}>
      {/* Placeholder for the dish photo */}
      <View style={styles.photo}>
        <Text style={styles.photoText}>{dish.name}</Text>
      </View>
      <View style={styles.info}>
        <Text style={styles.name}>{dish.name}</Text>
        <Text style={styles.description}>{dish.description}</Text>
        <Text style={styles.price}>{formatPrice(dish.priceUZS)}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.gold,
  },
  pressed: {
    opacity: 0.7,
  },
  photo: {
    width: 90,
    height: 90,
    borderRadius: 12,
    backgroundColor: Colors.terracotta,
    alignItems: "center",
    justifyContent: "center",
    padding: 4,
  },
  photoText: {
    color: Colors.cream,
    fontSize: 14,
    fontWeight: "bold",
    textAlign: "center",
  },
  info: {
    flex: 1,
    marginLeft: 12,
  },
  name: {
    fontSize: FontSizes.title,
    fontWeight: "bold",
    color: Colors.brown,
  },
  description: {
    fontSize: FontSizes.body,
    color: Colors.brown,
  },
  price: {
    fontSize: FontSizes.body,
    fontWeight: "bold",
    color: Colors.brown,
    marginTop: 4,
  },
});
