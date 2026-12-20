import { getSocket } from "./connectSocket";

export const emitUpdateProfile = (data) => {
  return new Promise((resolve, reject) => {
    const socket = getSocket();

    socket.timeout(10000).emit("updateProfile", data, (error, response) => {
      if (error) {
        return reject(new Error("Server timeout"));
      }

      if (!response?.success) {
        return reject(new Error(response?.msg || "Profile update failed"));
      }

      resolve(response);
    });
  });
};

export const listenUpdateProfile = (callback) => {
  const socket = getSocket();

  socket.on("updateProfile", callback);

  return () => {
    socket.off("updateProfile", callback);
  };
};

export const getContactsEvent = (callback, off = false) => {
  const socket = getSocket();

  if (!socket) {
    console.log("Socket is not connected");
    return;
  }

  if (off) {
    socket.off("get_contacts", callback);
    return;
  }

  if (typeof callback === "function") {
    socket.emit("get_contacts", callback);
  }
};

export const createConversationEvent = (data, callback) => {
  const socket = getSocket();

  if (!socket || !socket.connected) {
    console.log("Socket is not connected");
    return;
  }

  socket.emit("create_conversation", data, (response) => {
    callback?.(response);
  });
};

export const getAllConversationsEvent = (callback) => {
  const socket = getSocket();

  if (!socket) {
    console.log("Socket is not connected");
    return;
  }

  socket.emit("get_conversations", (response) => {
    callback?.(response);
  });
};
