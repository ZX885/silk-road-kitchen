import { Stack, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

import BigButton from "@/components/big-button";
import Stepper from "@/components/stepper";
import { Colors, FontSizes } from "@/constants/theme";
import { useBookingDraft } from "@/context/booking-draft-context";
import { menu } from "@/data/menu";
import { formatPrice } from "@/utils/format-price";

export default function DishDetails() {
  const { id } = useLocalSearchParams();
  const { addDish } = useBookingDraft();
  const [portion, setPortion] = useState(1);
  const [added, setAdded] = useState(false);

  const dish = menu.find((item) => String(item.id) === String(id));

  if (!dish) {
    return (
      <View style={styles.screen}>
        <Text style={styles.prep}>Dish not found.</Text>
      </View>
    );
  }

  function handleAdd() {
    addDish(dish, portion);
    setAdded(true);
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Stack.Screen options={{ title: dish.name }} />

      {/* Placeholder for the dish photo */}
      <View style={styles.photo}>
        <Text style={styles.photoText}>{dish.name}</Text>
      </View>

      <Text style={styles.title}>
        {dish.name} — {formatPrice(dish.priceUZS)}
      </Text>
      <Text style={styles.prep}>Ready in about {dish.prepMinutes} minutes</Text>

      <Stepper value={portion} onChange={setPortion} min={1} />
      <View style={styles.space} />

      <BigButton label="Add to pre-order" onPress={handleAdd} />
      {added && <Text style={styles.added}>Added to pre-order</Text>}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.cream,
  },
  content: {
    padding: 16,
  },
  photo: {
    height: 220,
    borderRadius: 12,
    backgroundColor: Colors.terracotta,
    alignItems: "center",
    justifyContent: "center",
  },
  photoText: {
    color: Colors.cream,
    fontSize: FontSizes.title,
    fontWeight: "bold",
  },
  title: {
    fontSize: FontSizes.title,
    fontWeight: "bold",
    color: Colors.brown,
    marginTop: 16,
  },
  prep: {
    fontSize: FontSizes.body,
    color: Colors.brown,
    marginVertical: 16,
  },
  space: {
    height: 24,
  },
  added: {
    fontSize: FontSizes.body,
    fontWeight: "bold",
    color: Colors.brown,
    textAlign: "center",
    marginTop: 16,
  },
});
