import { io } from "socket.io-client";
import API_URL from "../constants/apiUrl";
import AsyncStorage from "@react-native-async-storage/async-storage";

let socket = null;

const connectSocket = async () => {
  const token = await AsyncStorage.getItem("token");
  if (!token) return null;

  if (!socket) {
    socket = io(API_URL, {
      auth: {
        token: token,
      },
    });

    socket.on("connect", () => {
      console.log("Connected to socket server");
    });

    socket.on("disconnect", () => {
      console.log("Disconnected from socket server");
    });

    if (!socket.connected) {
      socket.connect();
    }
  }

  return socket;
};

const disconnectSocket = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};

const getSocket = () => {
  return socket;
};

export { connectSocket, disconnectSocket, getSocket };
