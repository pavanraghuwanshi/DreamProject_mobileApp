import { Stack } from "expo-router";
import Toast from "react-native-toast-message";

export default function RootLayout() {
  return (
    <>
    <Stack screenOptions={{ headerShown: false }}>
      {/* 👇 Order does not matter, but index should redirect to login */}
      <Stack.Screen name="index" />     
      <Stack.Screen name="LoginPage" />
      <Stack.Screen name="RegisterPage" />
      {/* <Stack.Screen name="ProfileScreen" /> */}
    </Stack>
    <Toast />
    </>
  );
}
