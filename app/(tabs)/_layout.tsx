import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { useRef, useState } from "react";
import { Animated, Easing, Image, StyleSheet, TouchableOpacity, View } from "react-native";
import Sidebar from "./sidebar";

export default function TabsLayout() {
  const [sidebarVisible, setSidebarVisible] = useState(false);
  const [sparkleVisible, setSparkleVisible] = useState(false);

  const sparkleAnim = useRef(new Animated.Value(0)).current;

  const handleSideBar = () => {
    setSidebarVisible(true);
    onProfilePress()
  }

  const closeSidebar = () => setSidebarVisible(false);

  const headerLeftMenu = () => (
    <TouchableOpacity onPress={() => handleSideBar()} style={{ marginLeft: 15 }}>
      <Ionicons name="menu" size={24} color="#e6850f" on />
    </TouchableOpacity>
  );

  const onProfilePress = () => {
    setSparkleVisible(true);
    sparkleAnim.setValue(0);
    Animated.timing(sparkleAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
      easing: Easing.linear,
    }).start(() => setSparkleVisible(false));
  };

  const sparkleStyle = {
    opacity: sparkleAnim,
    transform: [
      { scale: sparkleAnim.interpolate({ inputRange: [0, 0.5, 1], outputRange: [0.5, 1.5, 1] }) },
      { rotate: sparkleAnim.interpolate({ inputRange: [0, 1], outputRange: ["0deg", "360deg"] }) },
    ],
  };

  const ProfileIcon = () => (
    <TouchableOpacity onPress={onProfilePress}>
      <Image
        source={{ uri: "https://i.pravatar.cc/100" }}
        style={{ width: 35, height: 35, borderRadius: 20, marginRight: 15 }}
      />
    </TouchableOpacity>
  );

  return (
    <>
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: "#e6850f",
          tabBarInactiveTintColor: "#999",
          headerTitleAlign: "center",
          headerStyle: { backgroundColor: "#fff" },
          headerTitleStyle: { color: "#e6850f", fontWeight: "bold" },
        }}
      >
        <Tabs.Screen
          name="home"
          options={{
            title: "HOME",
            headerLeft: headerLeftMenu,
            headerRight: ProfileIcon,
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="home-outline" size={size} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="scan"
          options={{
            title: "SCAN",
            headerLeft: headerLeftMenu,
            headerRight: ProfileIcon,
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="scan-outline" size={size} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="compare"
          options={{
            title: "COMPARE",
            headerLeft: headerLeftMenu,
            headerRight: ProfileIcon,
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="git-compare-outline" size={size} color={color} />
            ),
          }}
        />

        {/* Hide unwanted tabs */}
        <Tabs.Screen name="index" options={{ href: null }} />
        <Tabs.Screen name="explore" options={{ href: null }} />
        <Tabs.Screen name="settings" options={{ href: null }} />
        <Tabs.Screen name="Result" options={{ href: null }} />
        <Tabs.Screen name="sidebar" options={{ href: null }} />
        <Tabs.Screen name="Profile" options={{ href: null }} />
      </Tabs>

      {/* Sidebar Overlay */}
      {sidebarVisible && <Sidebar visible={sidebarVisible} onClose={closeSidebar} />}

      {/* Center Sparkle */}
      {sparkleVisible && (
        <View style={styles.sparkleContainer}>
          <Animated.Text style={[styles.sparkle, sparkleStyle]}>✨</Animated.Text>
        </View>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  sparkleContainer: {
    position: "absolute",
    top: "50%",
    left: "50%",
    marginLeft: -24,
    marginTop: -24,
    zIndex: 1000,
  },
  sparkle: {
    fontSize: 48,
  },
});
