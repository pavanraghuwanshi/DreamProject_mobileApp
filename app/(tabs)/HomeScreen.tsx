import React, { useState, useCallback }  from "react";
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleProp, 
  ViewStyle,
  RefreshControl
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { WebView } from "react-native-webview";
import Constants from "expo-constants";

const BASE_URL = Constants?.expoConfig?.extra?.BASE_URL;
const videoUrl = `${BASE_URL}/api/video/stream/68d97d176cf6e4b732e15fff`;

const { height, width } = Dimensions.get("window");

const cardData = [
  {
    title: "पशु सलाहकार",
    description: "जानकारी और सुझाव",
    image: require("../../assets/ChatBotIcon.png"),
  },
  {
    title: "पशु विशेषज्ञ से जानें",
    description: "विशेषज्ञ सलाह",
    image: require("../../assets/ExpertFarmer.png"),
  },
  { title: "Card 3", description: "Description 3" },
  { title: "Card 4", description: "Description 4" },
  { title: "Card 5", description: "Description 5" },
];

const topUsersData = [
  {
    name: "Pavan",
    role: "खरीदार",
    details: "काल किए : 6",
    image: require("../../assets/buyershaller.png"),
  },
  {
    name: "Gagan",
    role: "पशु पालक",
    details: "पशु बेचें : 1",
    image: require("../../assets/buyershaller.png"),
  },
];



export default function HomeScreen() {
  const [refreshing, setRefreshing] = useState(false);
  const [time, setTime] = useState(new Date().toLocaleTimeString());
  const [isPlaying, setIsPlaying] = useState(false);
  

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    // Simulate fetching new data
    setTimeout(() => {
      setTime(new Date().toLocaleTimeString());
      setRefreshing(false);
    }, 1000);
  }, []);

  const firstRowHeight = (height / 2 - 20) / 2;
  const scrollCardWidth = width * 0.7; 
  const scrollCardHeight = firstRowHeight * 0.9;

  return (
    <ScrollView
     style={{ flex: 1, backgroundColor: "#f2f2f2" }}
      contentContainerStyle={{ justifyContent: "flex-start", alignItems: "center", paddingTop: 10 }}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      <View style={styles.cardsContainer}>
        {/* First row - 2 cards with image */}
        <View style={[styles.row, { marginBottom: 10, height: firstRowHeight }]}>
          {cardData.slice(0, 2).map((card, index) => (
            <View
              key={index}
              style={[
                styles.card,
                {
                  width: "48%",
                  borderWidth: 2,
                  borderColor: "#fff",
                  backgroundColor: "#fff",
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.25,
                  shadowRadius: 3.84,
                  elevation: 5,
                },
              ]}
            >
              {card.image && (
                <Image
                  source={card.image}
                  style={{ width: 50, height: 50, marginBottom: 8 }}
                  resizeMode="contain"
                />
              )}
              <Text style={styles.cardText}>{card.title}</Text>
              <Text style={styles.cardDesc}>{card.description}</Text>
            </View>
          ))}
        </View>

        {/* Header row with "मेरे पशु" and "सब देखें >" */}
        <View style={styles.headerRow}>
          <Text style={styles.headerText}>मेरे पशु</Text>
          <TouchableOpacity>
            <Text style={styles.viewAllText}>सब देखें &gt;</Text>
          </TouchableOpacity>
        </View>

        {/* Second row - horizontal scroll cards */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingLeft: 10, paddingVertical: 5 }}
        >
          {cardData.slice(2, 5).map((card, index) => (
            <View
              key={index}
              style={[
                styles.card,
                {
                  width: scrollCardWidth,
                  height: scrollCardHeight,
                  marginRight: 15,
                  borderRadius: 15,
                  justifyContent: "flex-end",
                  padding: 12,
                  backgroundColor: "#fff",
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.25,
                  shadowRadius: 3.84,
                  elevation: 5,
                },
              ]}
            >
              <Text style={styles.cardText}>{card.title}</Text>
              <Text style={styles.cardDesc}>{card.description}</Text>
            </View>
          ))}
        </ScrollView>

        {/* Featured Video */}
        <View style={{ marginTop: 20 }}>
          <Text style={[styles.headerText, { marginBottom: 10 }]}>Animal's Video</Text>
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
                onPress={() => setIsPlaying(false)} // second tap goes back to thumbnail
                activeOpacity={1}
              >
                <WebView
                  key={time}
                  source={{ uri: videoUrl }}
                  style={{ flex: 1 }}
                  allowsInlineMediaPlayback
                  mediaPlaybackRequiresUserAction
                />

                {/* Close/stop button overlay */}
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
                onPress={() => setIsPlaying(true)}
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
        </View>

        {/* Top users section */}
        <View style={{ marginTop: 20 }}>
          <View style={styles.headerRow}>
            <Text style={styles.headerText}>टॉप खरीदार व पशु पालक</Text>
            <TouchableOpacity>
              <Text style={styles.viewAllText}>और जानें &gt;</Text>
            </TouchableOpacity>
          </View>

          {topUsersData.map((user, index) => (
            <View key={index} style={styles.userCard}>
              <Image
                source={user.image}
                style={{ width: 50, height: 50, borderRadius: 25, marginRight: 10 }}
              />
              <View style={{ flex: 1 }}>
                <Text style={{ fontWeight: "bold", fontSize: 14 }}>{user.name}</Text>
                <Text style={{ fontSize: 12 }}>{user.role} | {user.details}</Text>
              </View>
              <View style={{ flexDirection: "row" }}>
                <TouchableOpacity style={styles.iconButton}>
                  <Ionicons name="call" size={20} color="#fff" />
                </TouchableOpacity>
                <TouchableOpacity style={[styles.iconButton, { backgroundColor: "#25D366", marginLeft: 5 }]}>
                  <Ionicons name="logo-whatsapp" size={20} color="#fff" />
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    // justifyContent: "flex-start",
    // alignItems: "center",
    backgroundColor: "#f2f2f2",
  },
  cardsContainer: {
    width: "100%",
    paddingHorizontal: 10,
    paddingTop: 10,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    marginBottom: 5,
  },
  headerText: {
    color: "#000",
    fontSize: 16,
    fontWeight: "bold",
  },
  viewAllText: {
    color: "#007bff",
    fontSize: 14,
    fontWeight: "bold",
  },
  card: {
    backgroundColor: "#515150ff",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  cardText: {
    color: "#0e0d0dff",
    fontWeight: "bold",
    fontSize: 16,
    textAlign: "center",
  },
  cardDesc: {
    color: "#0e0d0dff",
    fontSize: 12,
    textAlign: "center",
  },
  userCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 10,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  iconButton: {
    width: 35,
    height: 35,
    borderRadius: 18,
    backgroundColor: "#007bff",
    justifyContent: "center",
    alignItems: "center",
  },
});
