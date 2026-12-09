import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useContext } from "react";
import AuthContext from "../../context/AuthContext";
import ScreenWrapper from "../../components/ScreenWrapper";
import Typo from "../../components/Typo";
import { colors, spacingX, spacingY, radius } from "../../constants/theme";
import * as Icons from "phosphor-react-native";
import { verticalScale } from "react-native-size-matters";
import { router } from "expo-router";
import { useEffect } from "react";
import { connectSocket } from "../../socket/connectSocket";

const home = () => {
  const { user } = useContext(AuthContext);

  useEffect(() => {
    connectSocket();
  }, [user]);

  return (
    <ScreenWrapper showPattern={true} bgOpacity={0.4}>
      <View style={styles.container}>
        <View style={styles.header}>
          <View style={{ flex: 1 }}>
            <Typo
              color={colors.neutral200}
              size={19}
              textProps={{ numberOfLines: 1 }}
            >
              Welcome,{" "}
              <Typo size={18} fontWeight={700} color={colors.white}>
                {user?._doc.name || "User"}!
              </Typo>
            </Typo>
          </View>

          <TouchableOpacity
            style={styles.settingIcon}
            onPress={() => router.push("/(main)/profileModal")}
          >
            <Icons.GearSixIcon
              color={colors.white}
              weight="fill"
              size={verticalScale(20)}
            />
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          <Text>Welcome to the home screen!</Text>
        </View>
      </View>
    </ScreenWrapper>
  );
};

export default home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: spacingX._20,
    gap: spacingY._15,
    paddingTop: spacingY._15,
    paddingBottom: spacingY._20,
  },
  settingIcon: {
    padding: spacingY._10,
    backgroundColor: colors.neutral700,
    borderRadius: radius.full,
  },

  content: {
    flex: 1,
    backgroundColor: colors.white,
    borderTopLeftRadius: radius._50,
    borderTopRightRadius: radius._50,
    borderCurve: "continuous",
    paddingHorizontal: spacingX._20,
    overflow: "hidden",
  },
});
