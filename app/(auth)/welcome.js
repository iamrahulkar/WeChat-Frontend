import { View, StyleSheet } from "react-native";
import ScreenWrapper from "../../components/ScreenWrapper";
import Typo from "../../components/Typo";
import { colors, spacingX, spacingY } from "../../constants/theme";
import { verticalScale } from "react-native-size-matters";
import Animated, { FadeIn } from "react-native-reanimated";
import Button from "../../components/Button";
import { router } from "expo-router";

const Welcome = () => {
  return (
    <ScreenWrapper showPattern={true}>
      <View style={styles.container}>
        <View style={{ alignSelf: "center" }}>
          <Typo color={colors.white} size={33} fontWeight={"900"}>
            We Chat
          </Typo>
        </View>

        <Animated.Image
          entering={FadeIn.duration(700).springify()}
          source={require("../../assets/images/welcome.png")}
          style={styles.welcomeImage}
          resizeMode={"contain"}
        ></Animated.Image>

        <View>
          <Typo color={colors.white} size={23} fontWeight={800}>
            Stay Connected
          </Typo>
          <Typo color={colors.white} size={23} fontWeight={800}>
            with your friends
          </Typo>
          <Typo color={colors.white} size={23} fontWeight={800}>
            and family
          </Typo>
        </View>

        <Button
          style={{ backgroundColor: colors.white }}
          onPress={() => {
            router.push("/(auth)/register");
          }}
        >
          <Typo size={20} fontWeight={"bold"}>
            Get Started
          </Typo>
        </Button>
      </View>
    </ScreenWrapper>
  );
};

export default Welcome;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-around",
    paddingHorizontal: spacingX._20,
    marginVertical: spacingY._10,
  },
  background: {
    flex: 1,
    backgroundColor: colors.neutral900,
  },
  welcomeImage: {
    height: verticalScale(300),
    aspectRatio: 1,
    alignSelf: "center",
  },
});
