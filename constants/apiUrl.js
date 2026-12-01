import { Platform } from "react-native";

const API_URL = (Platform.OS = "android"
  ? "http://192.168.29.132:3000"
  : "http://localhost:3000");

export default API_URL;
