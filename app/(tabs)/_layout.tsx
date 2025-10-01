import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { TouchableOpacity, View, Text, Image } from "react-native";
import { useRouter } from "expo-router";

export default function TabsLayout() {
  const router = useRouter();

  const ProfileButton = () => (
    <TouchableOpacity
      onPress={() => router.push("/ProfileScreen")}
      style={{ marginRight: 15,marginTop:15 }}
    >
      <Ionicons name="person-circle" size={35} color="black" />
    </TouchableOpacity>
  );

const HeaderTitle = () => (
  <View style={{ flexDirection: "row", alignItems: "center", marginTop: 10 }}>
    <Image
      source={require("../../assets/mainlogo.png")}
      style={{ 
        width: 40, 
        height: 40, 
        marginRight: 8, 
        backgroundColor: "transparent"
      }}
      resizeMode="contain"
    />
    <View style={{ flexDirection: "column" }}>
      <Text style={{ fontSize: 18, fontWeight: "bold" }}>AnimalHub.com</Text>
      <Text style={{ fontSize: 14, color: "gray" }}>पशु बेचो ऐप</Text>
    </View>
  </View>
);


  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        headerTitle: () => <HeaderTitle />,
        headerTitleAlign: "left",
        headerRight: () => <ProfileButton />,
        tabBarActiveTintColor: "dark",
        tabBarInactiveTintColor: "gray",
        headerStyle: {
          height: 100,           // ↑ make header taller
          paddingHorizontal: 15,
          paddingTop: 20,        // ↑ push content slightly down
        },
      
      }}
    >
      <Tabs.Screen
        name="HomeScreen"
        options={{
          title: "Home",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" size={size} color={color} />
          ),
        }}
      />
      {/* <Tabs.Screen
        name="SearchScreen"
        options={{
          title: "Search",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="search" size={size} color={color} />
          ),
        }}
      /> */}

       <Tabs.Screen
      name="BuyerScreen"
      options={{
        title: "पशु खरीदे",
        tabBarIcon: ({ focused, size }) => (
          <Image
          source={ focused?require("../../assets/BothOfDark.png"):require("../../assets/CoworBuffalo.png")}

           style={{
          width: size * 1.6, // 👈 wider than default (1.6x width)
          height: size,      // keep normal height
          resizeMode: "contain", // makes sure image doesn’t stretch
           }}
          />
        ),
      }}
    />
      
    <Tabs.Screen
      name="ShallerScreen"
      options={{
        title: "पशु बेचे",
        tabBarIcon: ({ focused, size }) => (
          <Image
          source={ focused?require("../../assets/DarkOfCow.png"):require("../../assets/singleCowImage.png")}
          style={{
          width: size * 1.6, // 👈 wider than default (1.6x width)
          height: size,      // keep normal height
          resizeMode: "contain", // makes sure image doesn’t stretch
           }}
          />
        ),
      }}
    />

   
    </Tabs>
  );
}
