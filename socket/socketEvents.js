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
