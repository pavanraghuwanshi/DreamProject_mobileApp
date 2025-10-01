import React, { useEffect, useState } from "react";
import { View, ActivityIndicator, StyleSheet } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";

export default function Index() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkToken = async () => {
      try {
        // ✅ getItem returns string | null
        const token = await AsyncStorage.getItem("token");

        if (token) {
          // ✅ Navigate to HomeScreen inside tabs
          router.replace("/(tabs)/HomeScreen");
        } else {
          router.replace("/LoginPage");
        }
      } catch (error) {
        console.error("Error checking token:", error);
        router.replace("/LoginPage");
      } finally {
        setLoading(false);
      }
    };

    checkToken();
  }, [router]);

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#2f95dc" />
      </View>
    );
  }

  // Nothing visible once redirect happens
  return null;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
