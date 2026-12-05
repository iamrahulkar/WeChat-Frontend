import { StatusBar, StyleSheet, View } from "react-native";
import { colors } from "../constants/theme";
import Animated, { FadeInDown } from "react-native-reanimated";
import { useEffect } from "react";
import { router } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import AuthContext from "../context/AuthContext";
import { useContext } from "react";
import { jwtDecode } from "jwt-decode";

const SplashScreen = () => {
  const { updateToken } = useContext(AuthContext);

  useEffect(() => {
    const checkTokenAndRedirect = async () => {
      const token = await getTokenFromStorage();

      console.log("token", token);

      if (token) {
        const decodedToken = jwtDecode(token);

        if (!decodedToken.exp || decodedToken.exp * 1000 <= Date.now()) {
          await removeTokenFromStorage();

          setTimeout(() => {
            router.replace("/(auth)/welcome");
          }, 1500);
          return;
        }

        await updateToken(token);
        setTimeout(() => {
          router.replace("/(main)/home");
        }, 1500);
      } else {
        setTimeout(() => {
          router.replace("/(auth)/welcome");
        }, 1500);
      }
    };

    const removeTokenFromStorage = async () => {
      try {
        await AsyncStorage.removeItem("token");
      } catch (error) {
        console.log("Error removing token from storage:", error);
      }
    };

    const getTokenFromStorage = async () => {
      try {
        const token = await AsyncStorage.getItem("token");
        console.log("Token when app opens:", token);
        return token;
      } catch (error) {
        console.log("Error retrieving token from storage:", error);
        return null;
      }
    };

    checkTokenAndRedirect().catch((error) => {
      console.log("Error checking token and redirecting:", error);
    });
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.neutral900} />

      <Animated.Image
        source={require("../assets/images/splashImage.png")}
        style={styles.logo}
        entering={FadeInDown.duration(700).springify()}
        resizeMode="contain"
      />
    </View>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.neutral900,
  },
  logo: {
    height: "23%",
    aspectRatio: 1,
  },
});
