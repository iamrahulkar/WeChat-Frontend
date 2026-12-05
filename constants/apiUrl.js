import { Platform } from "react-native";

const API_URL =
  Platform.OS === "android" ? "http://10.0.2.2:3000" : "http://localhost:3000";

export default API_URL;

const hello = {
  $__: { activePaths: { paths: [Object], states: [Object] }, skipId: true },
  $isNew: false,
  _doc: {
    __v: 0,
    _id: "6b12b6adc85588423a3396ee",
    about: "Hey there! I am using We Chat.",
    avatar:
      "https://t4.ftcdn.net/jpg/11/68/50/57/360_F_1168505794_IBCEiafsIrHFJ09e65P2vh5115C1XI7e.jpg",
    createdAt: "2026-12-04T12:48:45.346Z",
    email: "udayan@gmail.com",
    isOnline: false,
    lastSeen: "2026-12-04T12:48:45.344Z",
    name: "Udayana Kar",
    password: "$2b$12$AVlz5ElrJkdU1EV4AyCELO6PJrZ68sIFkxav7rEamEGOVfkbrRPwe",
    updatedAt: "2026-12-04T12:48:45.346Z",
  },
};
