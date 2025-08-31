import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      {/* Heading */}
      <Text style={styles.heading}>Welcome to Grocery Savor 🛒</Text>

      {/* Big Promo Card at Top */}
      <View style={styles.bigCard}>
        <View style={styles.bigCardContent}>
          <Text style={styles.bigCardTitle}>Mega Sale 60% OFF</Text>
          {/* Custom Progress Bar */}
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: "60%" }]} />
          </View>
          <Text style={styles.progressText}>60% Claimed</Text>
        </View>
        <Image
          source={{
            uri: "https://cdn-icons-png.flaticon.com/512/3081/3081559.png",
          }}
          style={styles.bigCardImage}
        />
      </View>

      {/* Categories Heading */}
      <Text style={styles.sectionHeading}>Shop by Categories</Text>

      {/* Categories */}
      <View style={styles.categories}>
        {[
          { name: "Fruits", icon: "🍎" },
          { name: "Vegetables", icon: "🥦" },
          { name: "Dairy", icon: "🥛" },
          { name: "Snacks", icon: "🍪" },
        ].map((item, index) => (
          <View key={index} style={styles.card}>
            <Text style={styles.emoji}>{item.icon}</Text>
            <Text style={styles.cardText}>{item.name}</Text>
            <TouchableOpacity style={styles.cartButton}>
              <Ionicons name="cart-outline" size={22} color="#e6850f" />
            </TouchableOpacity>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 16 },

  // Heading
  heading: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#e6850f",
    marginBottom: 16,
    textAlign: "center",
    textShadowColor: "rgba(0,0,0,0.2)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },

  // Section Heading
  sectionHeading: {
    fontSize: 18,
    fontWeight: "600",
    color: "#333",
    marginBottom: 12,
    marginTop: 8,
  },

  // Categories
  categories: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginTop: 5,
  },
  card: {
    width: "47%",
    backgroundColor: "#f9f9f9",
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
    position: "relative",
    alignItems: "center",
  },
  emoji: { fontSize: 32, marginBottom: 8 },
  cardText: { fontSize: 14, fontWeight: "500" },
  cartButton: {
    position: "absolute",
    top: 10,
    right: 10,
  },

  // Big Promo Card
  bigCard: {
    backgroundColor: "#ffe7c7",
    borderRadius: 16,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  bigCardContent: { flex: 1 },
  bigCardTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 8 },
  progressBar: {
    width: "100%",
    height: 10,
    backgroundColor: "#ddd",
    borderRadius: 5,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#e6850f",
  },
  progressText: { marginTop: 6, fontSize: 12, color: "#555" },
  bigCardImage: { width: 80, height: 80, marginLeft: 12 },
});
