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

const assest = {
  assets: [
    {
      assetId: "99D53A1F-FEEF-40E1-8BB3-7DD55A43C8B7/L0/001",
      base64: null,
      duration: null,
      exif: null,
      fileName: "IMG_0004.jpg",
      fileSize: 1003277,
      height: 2500,
      mimeType: "image/jpeg",
      pairedVideoAsset: null,
      type: "image",
      uri: "file:///Users/rahulkar/Library/Developer/CoreSimulator/Devices/3E3882FB-82D4-4CBC-B637-2C5112F5327F/data/Containers/Data/Application/2C4500D3-9218-420B-8529-9E52FF452A0E/Library/Caches/ImagePicker/0DB829C0-D3CB-499D-9323-F792903B2E88.jpg",
      width: 1668,
    },
  ],
  canceled: false,
};
