import { useRouter } from "expo-router";
import { useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";

import BigButton from "@/components/big-button";
import DishRow from "@/components/dish-row";
import { Colors, FontSizes, MIN_BUTTON_HEIGHT } from "@/constants/theme";
import { useBookingDraft } from "@/context/booking-draft-context";
import { CATEGORIES, menu } from "@/data/menu";

export default function Menu() {
  const router = useRouter();
  const { slot } = useBookingDraft();
  const [category, setCategory] = useState("Plov");

  // Only the dishes of the selected category
  const dishes = menu.filter((dish) => dish.category === category);

  return (
    <View style={styles.screen}>
      {slot !== null && (
        <View style={styles.back}>
          <BigButton label="Back to pre-order" onPress={() => router.navigate("/preorder")} />
        </View>
      )}
      <View style={styles.categories}>
        {CATEGORIES.map((name) => (
          <Pressable
            key={name}
            onPress={() => setCategory(name)}
            style={[styles.category, name === category && styles.selected]}>
            <Text style={[styles.categoryText, name === category && styles.selectedText]}>
              {name}
            </Text>
          </Pressable>
        ))}
      </View>

      <FlatList
        data={dishes}
        keyExtractor={(dish) => String(dish.id)}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <DishRow dish={item} onPress={() => router.push("/dish/" + item.id)} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.cream,
  },
  back: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  categories: {
    flexDirection: "row",
    padding: 16,
    gap: 8,
  },
  category: {
    flex: 1,
    minHeight: MIN_BUTTON_HEIGHT,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: Colors.terracotta,
    alignItems: "center",
    justifyContent: "center",
  },
  selected: {
    backgroundColor: Colors.terracotta,
  },
  categoryText: {
    fontSize: FontSizes.body,
    fontWeight: "bold",
    color: Colors.terracotta,
  },
  selectedText: {
    color: Colors.cream,
  },
  list: {
    paddingHorizontal: 16,
  },
});
