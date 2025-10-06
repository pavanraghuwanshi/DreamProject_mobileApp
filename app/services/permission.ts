import { Alert } from "react-native";
import * as Location from "expo-location";

export const requestLocationPermission = async () => {
  try {
    const loc = await Location.requestForegroundPermissionsAsync();
    if (loc.status !== "granted") {
      Alert.alert(
        "Location Permission Denied",
        "Location access is required for tracking purposes."
      );
    }
  } catch (err) {
    console.log("Location permission error:", err);
    Alert.alert("Error", "Something went wrong while requesting location permission.");
  }
};







// // permissions.ts
// import { Alert } from "react-native";
// import * as Location from "expo-location";
// import * as ImagePicker from "expo-image-picker";

// export const requestAllPermissions = async () => {
//   try {
//     // 1️⃣ Location permission
//     const loc = await Location.requestForegroundPermissionsAsync();
//     if (loc.status !== "granted") {
//       Alert.alert("Location permission denied");
//     }

//     // 2️⃣ Gallery permission
//     const gallery = await ImagePicker.launchImageLibraryAsync({
//       mediaTypes: ImagePicker.MediaTypeOptions.Images,
//       allowsEditing: false,
//     });
//     if (gallery.canceled) {
//       console.log("Gallery picker canceled, permission granted if first time");
//     }

//     // 3️⃣ Camera permission
//     const camera = await ImagePicker.launchCameraAsync({
//       mediaTypes: ImagePicker.MediaTypeOptions.Images,
//       allowsEditing: false,
//     });
//     if (camera.canceled) {
//       console.log("Camera picker canceled, permission granted if first time");
//     }

//   } catch (err) {
//     console.log(err);
//     Alert.alert("Error", "Something went wrong while requesting permissions.");
//   }
// };
