import { StyleSheet, Text, View } from "react-native";
import { colors } from "../constants/theme";
import { verticalScale } from "react-native-size-matters";

const Typo = ({
  size = 16,
  color = colors.text,
  fontWeight = 400,
  children,
  textProps = {},
  style,
}) => {
  const textStyle = {
    fontSize: verticalScale(size),
    color,
    fontWeight,
  };
  return (
    <Text style={[textStyle, style]} {...textProps}>
      {children}
    </Text>
  );
};

export default Typo;

const styles = StyleSheet.create({});
