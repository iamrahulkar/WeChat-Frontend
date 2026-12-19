import { StyleSheet, TextInput, View } from "react-native";
import { colors, radius, spacingX } from "../constants/theme";
import { verticalScale } from "react-native-size-matters";
import { useState } from "react";

const Input = ({
  containerStyle,
  inputStyle,
  icon,
  inputRef,
  onFocus,
  onBlur,
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View
      style={[
        styles.container,
        containerStyle,
        isFocused && styles.primaryBorder,
      ]}
    >
      {icon}

      <TextInput
        placeholderTextColor={colors.neutral400}
        style={{
          flex: 1,

          color: "black",
          padding: 10,
        }}
        {...props}
      />
    </View>
  );
};

export default Input;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    height: verticalScale(45),
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.neutral200,
    borderRadius: radius.full,
    borderCurve: "continuous",
    paddingHorizontal: spacingX._15,
    backgroundColor: colors.neutral100,
    gap: spacingX._10,
  },
  primaryBorder: {
    borderColor: colors.primary,
  },
  input: {
    flex: 1,
    color: colors.text,
    fontSize: verticalScale(12),
  },
});
