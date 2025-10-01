import React from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function ProfileScreen() {
  const router = useRouter();

  // Define all profile options
  const profileOptions = [
    { title: "View Profile", onPress: () => router.push("/(tabs)/Profile/ViewProfile") },
    { title: "About Me", onPress: () => router.push("/(tabs)/Profile/AboutMe") },
    { title: "My History", onPress: () => router.push("/(tabs)/Profile/MyHistory") },
    { title: "Track Type", onPress: () => router.push("/(tabs)/Profile/TrackType") },
    { title: "Refer a Friend", onPress: () => router.push("/(tabs)/Profile/ReferFriend") },
    { title: "Logout", onPress: async () => {
        await AsyncStorage.removeItem("token");
        router.replace("/LoginPage");
      } 
    },
  ];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>👤 Profile</Text>

      {profileOptions.map((option, index) => (
        <TouchableOpacity key={index} style={styles.card} onPress={option.onPress}>
          <Text style={styles.cardText}>{option.title}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingTop: 40,
    alignItems: "center",
  },
  header: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
  },
  card: {
    width: "100%",
    padding: 15,
    marginVertical: 8,
    backgroundColor: "#fff",
    borderRadius: 10,
    elevation: 3, // shadow for Android
    shadowColor: "#000", // shadow for iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  cardText: {
    fontSize: 18,
    fontWeight: "500",
  },
});
