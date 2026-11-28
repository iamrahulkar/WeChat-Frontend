import { StatusBar, StyleSheet, Text, View } from "react-native";
import { colors } from "../constants/theme";
import Animated, { FadeInDown } from "react-native-reanimated";
import { useEffect } from "react";
import { router } from "expo-router";

const SplashScreen = () => {
  useEffect(() => {
    setTimeout(() => {
      router.replace("/(auth)/welcome");
    }, 1500);
  }, []);
  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={colors.neutral900}
      ></StatusBar>
      <Animated.Image
        source={require("../assets/images/splashImage.png")}
        style={styles.logo}
        entering={FadeInDown.duration(700).springify()}
        resizeMode={"contain"}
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
