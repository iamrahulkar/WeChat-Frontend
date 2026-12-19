import { StyleSheet } from "react-native";
import { Stack } from "expo-router";
import AuthContext from "../context/AuthContext";
import { useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { login, register } from "../services/authServices";
import { jwtDecode } from "jwt-decode";
import { useRouter } from "expo-router";
import { connectSocket, disconnectSocket } from "../socket/connectSocket";
import { useEffect } from "react";

const RootLayout = () => {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);

  const router = useRouter();

  const updateToken = async (newToken) => {
    if (newToken) {
      setToken(newToken);
      await AsyncStorage.setItem("token", newToken);
      const decodedToken = jwtDecode(newToken);
      setUser(decodedToken.user);
    }
  };

  const signIn = async (email, password) => {
    const response = await login(email, password);
    await updateToken(response.token);
    connectSocket();
    router.replace("/(main)/home");
  };

  const signUp = async (name, email, password) => {
    const response = await register(email, password, name);
    await updateToken(response.token);
    connectSocket();
    router.replace("/(main)/home");
  };

  const signOut = async () => {
    setToken(null);
    setUser(null);
    await AsyncStorage.removeItem("token");
    disconnectSocket();
    router.replace("/(auth)/welcome");
  };

  useEffect(() => {
    async function getToken() {
      const token = await AsyncStorage.getItem("token");

      if (token) {
        const decodedToken = jwtDecode(token);
        if (decodedToken.exp * 1000 > Date.now()) {
          setToken(token);
          connectSocket();
          setUser(decodedToken.user);
        } else {
          await AsyncStorage.removeItem("token");
        }
      }
    }

    getToken();
  }, []);

  useEffect(() => {
    if (!token) {
      disconnectSocket();
    }

    connectSocket();

    return () => {
      disconnectSocket();
    };
  }, [token]);

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        updateToken,
        signIn,
        signOut,
        signUp,
      }}
    >
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen
          name="(main)/profileModal"
          options={{ presentation: "modal" }}
        />

        <Stack.Screen
          name="(main)/conversationModal"
          options={{ presentation: "modal" }}
        ></Stack.Screen>
      </Stack>
    </AuthContext.Provider>
  );
};

export default RootLayout;

const styles = StyleSheet.create({});
