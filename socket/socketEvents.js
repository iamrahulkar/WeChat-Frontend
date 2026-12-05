import { getSocket } from "./connectSocket";

const updateProfile = (payload, off = false) => {
  const socket = getSocket();

  if (!socket) {
    console.log("socket connection is not formed");
    return;
  }

  if (off) {
    socket.off("updateUserProfile", payload);
  } else if (typeof payload === "function") {
    socket.on("updateUserProfile", payload);
  } else {
    socket.emit("updateUserProfile", payload);
  }
};

export { updateProfile };
