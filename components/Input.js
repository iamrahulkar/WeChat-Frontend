import { StyleSheet, TextInput, View } from "react-native";
import { useState } from "react";
import { colors, radius, spacingX } from "../constants/theme";
import { verticalScale } from "react-native-size-matters";

const Input = (props) => {
  const [isFocused, setFocused] = useState(false);
  return (
    <View
      style={[
        styles.container,
        props.containerStyle,
        isFocused ? styles.primaryBorder : {},
      ]}
    >
      {props.icon && props.icon}

      <TextInput
        style={[styles.input, props.inputStyle]}
        placeholderTextColor={colors.neutral400}
        ref={props.inputRef}
        onFocus={() => {
          setFocused(true);
        }}
        onBlur={() => {
          setFocused(false);
        }}
        {...props}
      ></TextInput>
    </View>
  );
};

export default Input;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    height: verticalScale(46),
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: colors.neutral200,
    borderRadius: radius.full,
    borderCurve: "continuous",
    paddingHorizontal: spacingX._15,
    backgroundColor: colors.neutral100,
    gap: spacingX._15,
  },
  primaryBorder: {
    borderColor: colors.primary,
  },
  input: {
    flex: 1,
    color: colors.text,
    fontSize: verticalScale(15),
  },
});
