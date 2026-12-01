import { StyleSheet, TouchableOpacity } from "react-native";
import { colors } from "../constants/theme";
import * as Icons from "phosphor-react-native";
import { router } from "expo-router";
import { verticalScale } from "react-native-size-matters";

const BackButton = ({ style, iconSize = 24, color = colors.white }) => {
  return (
    <TouchableOpacity
      onPress={() => {
        router.back();
      }}
      style={[styles.button, style]}
    >
      <Icons.CaretLeftIcon
        size={verticalScale(iconSize)}
        color={color}
        weight="bold"
      ></Icons.CaretLeftIcon>
    </TouchableOpacity>
  );
};

export default BackButton;

const styles = StyleSheet.create({
  button: {},
});
