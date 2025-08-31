import { useLocalSearchParams } from "expo-router";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";

// Sample dataset: multiple products for same ID
const products = [
  {
    id: "16",
    name: "Apple",
    title: "Fresh Red Apple",
    description: "Juicy and sweet red apples from Kashmir",
    price: "$2.50",
    store: "Green Grocery",
    image: "https://cdn.pixabay.com/photo/2014/02/01/17/28/apple-256261_1280.jpg",
  },
  {
    id: "16",
    name: "Orange",
    title: "Citrus Oranges",
    description: "Fresh oranges full of Vitamin C",
    price: "$3.00",
    store: "Green Grocery",
    image: "https://cdn.pixabay.com/photo/2017/01/20/15/06/orange-1995056_1280.jpg",
  },
  {
    id: "16",
    name: "Banana",
    title: "Organic Bananas",
    description: "Ripe and organic bananas full of energy",
    price: "$1.20",
    store: "Fruit Mart",
    image: "https://cdn.pixabay.com/photo/2018/06/20/20/53/bananas-3482289_1280.jpg",
  },
  {
    id: "16",
    name: "Pineapple",
    title: "Tropical Pineapple",
    description: "Sweet and tangy pineapple",
    price: "$2.80",
    store: "Fruit Mart",
    image: "https://cdn.pixabay.com/photo/2016/03/05/22/13/pineapple-1239428_1280.jpg",
  },
  {
    id: "3",
    name: "Milk",
    title: "Dairy Milk",
    description: "Fresh cow milk, 1 liter pack",
    price: "$0.99",
    store: "Daily Dairy",
    image: "https://cdn.pixabay.com/photo/2017/05/23/22/36/milk-2344552_1280.jpg",
  },
  {
    id: "3",
    name: "Cheese",
    title: "Cheddar Cheese",
    description: "Aged cheddar cheese block",
    price: "$4.50",
    store: "Daily Dairy",
    image: "https://cdn.pixabay.com/photo/2016/03/05/22/09/cheese-1239432_1280.jpg",
  },
];

export default function ResultScreen() {
  const { data } = useLocalSearchParams(); // scanned ID

  // filter all products with matching id
  const filteredProducts = products.filter((item) => item.id === data);

  if (filteredProducts.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>❌ No products found for ID: {data}</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>📦 Products for ID: {data}</Text>

      {filteredProducts.map((product, index) => (
        <View key={index} style={styles.card}>
          <Image source={{ uri: product.image }} style={styles.image} />
          <View style={styles.infoContainer}>
            <Text style={styles.name}>{product.name}</Text>
            <Text style={styles.titleText}>{product.title}</Text>
            <Text style={styles.description}>{product.description}</Text>
            <Text style={styles.price}>{product.price}</Text>
            <Text style={styles.store}>🏬 {product.store}</Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f0f4f8" },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
    color: "#2c3e50",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 18,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 5,
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: 180,
  },
  infoContainer: {
    padding: 16,
  },
  name: {
    fontSize: 18,
    fontWeight: "700",
    color: "#2c3e50",
  },
  titleText: {
    fontSize: 16,
    fontWeight: "600",
    marginTop: 4,
    color: "#34495e",
  },
  description: {
    fontSize: 14,
    marginTop: 6,
    color: "#7f8c8d",
  },
  price: {
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 10,
    color: "#27ae60",
  },
  store: {
    fontSize: 14,
    marginTop: 6,
    color: "#8e44ad",
    fontWeight: "600",
  },
});
