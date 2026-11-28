import {
  Dimensions,
  Platform,
  StyleSheet,
  View,
  Image,
  StatusBar,
  ImageBackground,
} from "react-native";
import { colors } from "../constants/theme";

const ScreenWrapper = ({
  style,
  children,
  isModal = false,
  showPattern = false,
  bgOpacity = 1,
}) => {
  const { height } = Dimensions.get("window");

  let paddingTop = Platform.OS === "ios" ? height * 0.06 : 40;
  let paddingBottom = 0;

  if (isModal) {
    paddingTop = Platform.OS === "ios" ? height * 0.02 : 45;
    paddingBottom = height * 0.02;
  }

  return (
    <ImageBackground
      style={{
        flex: 1,
        backgroundColor: isModal ? colors.white : colors.neutral900,
      }}
      imageStyle={{ opacity: showPattern ? bgOpacity : 0 }}
      source={require("../assets/images/bgPattern.png")}
    >
      <View style={[{ flex: 1, paddingTop, paddingBottom, style }]}>
        <StatusBar
          barStyle="light-content"
          backgroundColor={"transparent"}
        ></StatusBar>
        {children}
      </View>
    </ImageBackground>
  );
};

export default ScreenWrapper;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    overflow: "hidden",
  },
  backgroundImage: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 0,
  },
});
