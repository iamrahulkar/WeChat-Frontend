import { StyleSheet, TouchableOpacity ,View} from "react-native";
import { colors, radius } from "../constants/theme";
import { verticalScale } from "react-native-size-matters";
import Loading from "./Loading";

const Button = ({ style, onPress, children, loading = false }) => {
  if (loading) {
    return (
      <View style={[styles.button, style, { backgroundColor: "transparent" }]}>
        <Loading></Loading>
      </View>
    );
  }
  return (
    <TouchableOpacity style={[styles.button, style]} onPress={onPress}>
      {children}
    </TouchableOpacity>
  );
};

export default Button;

const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.primary,
    borderRadius: radius.full,
    borderCurve: "continuous",
    height: verticalScale(45),
    justifyContent: "center",
    alignItems: "center",
  },
});
