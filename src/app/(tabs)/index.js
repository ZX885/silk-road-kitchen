import { useRouter } from "expo-router";
import { ScrollView, StyleSheet, Text, View } from "react-native";

import BigButton from "@/components/big-button";
import { Colors, FontSizes } from "@/constants/theme";
import { restaurant } from "@/data/restaurant";

export default function Home() {
  const router = useRouter();

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      {/* Placeholder for the restaurant photo */}
      <View style={styles.photo}>
        <Text style={styles.photoText}>{restaurant.name}</Text>
      </View>

      <Text style={styles.hours}>{restaurant.openingHours}</Text>

      <BigButton label="Book a table" onPress={() => router.push("/book")} />
      <View style={styles.space} />
      <BigButton label="View menu" onPress={() => router.navigate("/menu")} />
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
  hours: {
    fontSize: FontSizes.body,
    color: Colors.brown,
    marginVertical: 20,
  },
  space: {
    height: 16,
  },
});
