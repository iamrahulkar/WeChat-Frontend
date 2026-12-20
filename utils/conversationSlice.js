import { createSlice } from "@reduxjs/toolkit";

const conversationSlice = createSlice({
  name: "conversation",
  initialState: {
    conversations: [],
    activeConversation: null,
    loading: false,
    error: null,
  },
  reducers: {
    setConversations: (state, action) => {
      state.conversations = action.payload;
    },
    addConversation: (state, action) => {
      const conversation = action.payload;

      const exists = state.conversations.some(
        (item) => item._id === conversation._id,
      );

      if (!exists) {
        state.conversations.unshift(conversation);
      }
    },
    setActiveConversation: (state, action) => {
      state.activeConversation = action.payload;
    },
    clearActiveConversation: (state) => {
      state.activeConversation = null;
    },
    setConversationLoading: (state, action) => {
      state.loading = action.payload;
    },
    setConversationError: (state, action) => {
      state.error = action.payload;
    },
  },
});

export const {
  setConversations,
  addConversation,
  setActiveConversation,
  clearActiveConversation,
  setConversationLoading,
  setConversationError,
} = conversationSlice.actions;

export default conversationSlice.reducer;
