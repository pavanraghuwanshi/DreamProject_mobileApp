import React, { useState, useEffect, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  Image,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  ActivityIndicator,
   Linking, Alert,
   Platform 
} from "react-native";
import { WebView } from "react-native-webview";
import Constants from "expo-constants";
import { Ionicons } from "@expo/vector-icons";

const BASE_URL = Constants?.expoConfig?.extra?.BASE_URL;
const { width } = Dimensions.get("window");

interface Video {
  _id: string;
  title: string;
  location?: {
    type: "Point";
    coordinates: [number, number];
  };
  distance?: number;
  userName?: string;
  userMobile?: string;
}

export default function BuyerScreen() {
  const [videos, setVideos] = useState<Video[]>([]);
  const [selectedVideoId, setSelectedVideoId] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  const lat = 21.468; // from example response
  const lng = 79.265;

  // Fetch videos by page
  const fetchVideos = async (pageNumber: number, append = false) => {
    if (!hasMore && append) return;

    try {
      if (append) setLoadingMore(true);
      const res = await fetch(
        `${BASE_URL}/api/video/nearby?lat=${lat}&lng=${lng}&page=${pageNumber}`
      );
      const data = await res.json();
      if (data.success && data.videos.length > 0) {
        setVideos((prev) => (append ? [...prev, ...data.videos] : data.videos));
      } else {
        setHasMore(false);
      }
    } catch (err) {
      console.error("Error fetching videos:", err);
    } finally {
      setRefreshing(false);
      setLoadingMore(false);
    }
  };

  useEffect(() => {
    fetchVideos(1);
  }, []);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setPage(1);
    setHasMore(true);
    fetchVideos(1);
  }, []);

  const handleScroll = ({ nativeEvent }: any) => {
    const paddingToBottom = 20;
    const isBottom =
      nativeEvent.layoutMeasurement.height + nativeEvent.contentOffset.y >=
      nativeEvent.contentSize.height - paddingToBottom;

    if (isBottom && !loadingMore && hasMore) {
      const nextPage = page + 1;
      setPage(nextPage);
      fetchVideos(nextPage, true);
    }
  };

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: "#f2f2f2" }}
      contentContainerStyle={{ paddingTop: 10 }}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      onScroll={handleScroll}
      scrollEventThrottle={400}
    >
      <View style={styles.cardsContainer}>
        <Text style={[styles.headerText, { marginBottom: 10 }]}>Nearby Videos</Text>

        {videos.map((video) => {
          const videoUrl = `${BASE_URL}/api/video/stream/${video._id}`;
          const isPlaying = selectedVideoId === video._id;

          return (
            <View key={video._id} style={{ marginBottom: 15 }}>
              {/* Video Card */}
              <Text style={{ fontWeight: "bold", marginBottom: 5 }}>{video.title}</Text>
              <View
                style={{
                  width: width * 0.95,
                  height: 200,
                  borderRadius: 15,
                  overflow: "hidden",
                  backgroundColor: "#000",
                }}
              >
                {isPlaying ? (
                  <TouchableOpacity
                    style={{ flex: 1 }}
                    onPress={() => setSelectedVideoId(null)}
                    activeOpacity={1}
                  >
                    <WebView
                      key={time}
                      source={{ uri: videoUrl }}
                      style={{ flex: 1 }}
                      allowsInlineMediaPlayback
                      mediaPlaybackRequiresUserAction
                    />
                    <View
                      style={{
                        position: "absolute",
                        top: 10,
                        right: 10,
                        width: 30,
                        height: 30,
                        borderRadius: 15,
                        backgroundColor: "rgba(0,0,0,0.6)",
                        justifyContent: "center",
                        alignItems: "center",
                      }}
                    >
                      <Text style={{ color: "#fff", fontSize: 18 }}>✕</Text>
                    </View>
                  </TouchableOpacity>
                ) : (
                  <TouchableOpacity
                    style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
                    onPress={() => setSelectedVideoId(video._id)}
                  >
                    <Image
                      source={require("../../assets/logo.png")}
                      style={{ width: "100%", height: "100%" }}
                      resizeMode="cover"
                    />
                    <View
                      style={{
                        position: "absolute",
                        width: 60,
                        height: 60,
                        borderRadius: 30,
                        backgroundColor: "rgba(0,0,0,0.6)",
                        justifyContent: "center",
                        alignItems: "center",
                      }}
                    >
                      <Text style={{ color: "#fff", fontSize: 24 }}>▶</Text>
                    </View>
                  </TouchableOpacity>
                )}
              </View>

        {/* Info Card styled like top users */}
      <View style={styles.userCard}>
          <Image
            source={require("../../assets/buyershaller.png")} // Replace with actual user image if available
            style={{ width: 50, height: 50, borderRadius: 25, marginRight: 10 }}
          />
          <View style={{ flex: 1 }}>
            <Text style={{ fontWeight: "bold", fontSize: 14 }}>{video.userName}</Text>
            <Text style={{ fontSize: 12 }}>{video.userMobile} | {video.distance} km</Text>
          </View>
          <View style={{ flexDirection: "row" }}>
            <TouchableOpacity
              style={styles.iconButton}
              onPress={() => {
                if (!video.userMobile) {
                  Alert.alert("Error", "Mobile number not available");
                  return;
                }

                // Remove all non-digit characters
                const phone = video.userMobile.replace(/\D/g, "");

                // Construct tel URL
                const url = `tel:${phone}`;

                // On Android, you can also use 'telprompt:' for prompt
                const dialUrl = Platform.OS === "android" ? `tel:${phone}` : `telprompt:${phone}`;

                Linking.openURL(dialUrl).catch((err) => {
                  console.error("Error opening dialer", err);
                  Alert.alert("Error", "Cannot open phone dialer. Try on a real device.");
                });
              }}
            >
              <Ionicons name="call" size={20} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.iconButton, { backgroundColor: "#25D366", marginLeft: 20 }]}
              onPress={() => {
                const phone = video?.userMobile.replace(/\D/g, "");
                const message = encodeURIComponent("Hello!"); 
                const url = `https://wa.me/${phone}?text=${message}`;
                
                Linking.canOpenURL(url)
                  .then((supported) => {
                    if (supported) {
                      return Linking.openURL(url);
                    } else {
                      Alert.alert("Error", "WhatsApp is not installed or cannot be opened.");
                    }
                  })
                  .catch((err) => console.error("An error occurred", err));
              }}
            >
              <Ionicons name="logo-whatsapp" size={20} color="#fff" />
            </TouchableOpacity>
          </View>
      </View>

    </View>
          );
        })}

        {loadingMore && (
          <View style={{ padding: 20 }}>
            <ActivityIndicator size="large" color="#000" />
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  cardsContainer: { width: "100%", paddingHorizontal: 10, paddingTop: 10 },
  headerText: { color: "#000", fontSize: 16, fontWeight: "bold" },
  userCard: {
  flexDirection: "row",
  alignItems: "center",
  backgroundColor: "#fff",
  padding: 10,
  borderRadius: 10,
  marginTop: 5,
  shadowColor: "#000",
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.2,
  shadowRadius: 3,
  elevation: 2,
},
iconButton: {
  width: 30,
  height: 30,
  borderRadius: 15,
  backgroundColor: "#000",
  justifyContent: "center",
  alignItems: "center",
},

});
