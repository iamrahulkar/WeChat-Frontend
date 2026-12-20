import { io } from "socket.io-client";
import API_URL from "../constants/apiUrl";

let socket = null;

export const connectSocket = (token) => {
  if (!token) {
    console.log("No authentication token provided");
    return;
  }

  if (!socket) {
    socket = io(API_URL, {
      autoConnect: false,
      auth: {
        token,
      },
    });

    socket.on("connect", () => {
      console.log("Socket connected:", socket.id);
    });

    socket.on("disconnect", () => {
      console.log("Socket disconnected:", socket.id);
    });

    socket.on("connect_error", (error) => {
      console.log("Socket connection error:", error.message);
    });
  } else {
    socket.auth = { token };
  }

  if (!socket.connected && !socket.active) {
    socket.connect();
  }

  return socket;
};

export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect();
  }
};

export const getSocket = () => socket;
