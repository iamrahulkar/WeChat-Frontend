import { StyleSheet, Text, View } from "react-native";
import { colors, radius } from "../constants/theme";
import { verticalScale } from "react-native-size-matters";
import { Image } from "expo-image";
import avatarPath from "../services/imageServices";

const Avatar = ({ uri, style, size, isGroup = false }) => {
  return (
    <View
      style={[
        styles.avatar,
        {
          height: verticalScale(size),
          width: verticalScale(size),
        },
        style,
      ]}
    >
      <Image
        source={avatarPath(uri, isGroup)}
        style={{ flex: 1 }}
        contentFit="cover"
        transition={100}
      />
    </View>
  );
};

export default Avatar;

const styles = StyleSheet.create({
  avatar: {
    alignSelf: "center",
    backgroundColor: colors.neutral200,
    height: verticalScale(45),
    width: verticalScale(45),
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.neutral100,
    overflow: "hidden",
  },
});
