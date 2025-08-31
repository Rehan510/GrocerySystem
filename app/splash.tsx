import { router } from "expo-router";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function SplashScreen() {
  const handleContinue = () => {
    router.replace("/signup"); 
    // <Redirect href="/okgin" />// go to login screen
  };

  return (
    <View style={styles.container}>
      <Image
        source={require("@/assets/images/grocery.jpg")} // grocery logo
        style={styles.logo}
      />
      <Text style={styles.title}>Grocery Manager</Text>
      <Text style={styles.subtitle}>Fresh • Smart • Easy</Text>

      <TouchableOpacity style={styles.button} onPress={handleContinue}>
        <Text style={styles.buttonText}>Continue</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#e6850f", // primary theme
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  logo: {
    width: 180,
    height: 180,
    resizeMode: "contain",
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#ffffff", // secondary theme
  },
  subtitle: {
    marginTop: 8,
    fontSize: 16,
    color: "#ffffff",
    opacity: 0.9,
  },
  button: {
    marginTop: 40,
    backgroundColor: "#ffffff", // secondary theme
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 25,
  },
  buttonText: {
    color: "#e6850f", // primary theme
    fontSize: 18,
    fontWeight: "bold",
  },
});
