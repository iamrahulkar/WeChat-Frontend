import conversationReducer from "./conversationSlice";
import { configureStore } from "@reduxjs/toolkit";

const appStore = configureStore({
  reducer: {
    conversation: conversationReducer,
  },
});

export default appStore;
