import {
  Platform,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
  Alert,
} from "react-native";
import ScreenWrapper from "../../components/ScreenWrapper";
import Header from "../../components/Header";
import BackButton from "../../components/BackButton";
import { colors, spacingX, spacingY } from "../../constants/theme";
import Avatar from "../../components/Avatar";
import * as Icons from "phosphor-react-native";
import { verticalScale, scale } from "react-native-size-matters";
import Input from "../../components/Input";
import Typo from "../../components/Typo";
import { useContext, useEffect } from "react";
import AuthContext from "../../context/AuthContext";
import { useState } from "react";
import Button from "../../components/Button";
import { router } from "expo-router";
import { updateProfile } from "../../socket/socketEvents";

const ProfileModal = () => {
  const { user, signOut, updateToken } = useContext(AuthContext);

  const [userData, setUserData] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setUserData((prev) => {
      return { ...prev, ...user._doc };
    });
  }, [user]);

  useEffect(() => {
    const profileUpdateHandler = async (data) => {
      try {
        if (data.success) {
          await updateToken(data.data.token);
          Alert.alert(
            "Profile updated",
            "Your profile was updated successfully.",
          );
        } else {
          Alert.alert("User", data.msg || "Profile update failed");
        }
      } catch (error) {
        Alert.alert("Error", error.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    updateProfile(profileUpdateHandler);

    return () => {
      updateProfile(profileUpdateHandler, true);
    };
  }, []);

  const onSubmit = () => {
    const { name, avatar } = userData;

    if (!name?.trim()) {
      Alert.alert("User", "Name cannot be empty");
      return;
    }

    setLoading(true);

    updateProfile({
      name: name.trim(),
      avatar,
    });
  };

  const showLogoutAlert = () => {
    Alert.alert("Confirm", "Are you sure you want to logout?", [
      {
        text: "Cancel",
        onPress: () => {},
        style: "cancel",
      },
      {
        text: "Logout",
        onPress: () => {
          handleLogout();
        },
        style: "destructive",
      },
    ]);
  };

  const handleLogout = async () => {
    try {
      router.back();
      await signOut();
    } catch (error) {
      Alert.alert("Logout Failed", error.message);
    }
  };
  return (
    <ScreenWrapper isModal={true}>
      <View style={styles.container}>
        <Header
          title={"Update Profile"}
          leftIcon={
            Platform.OS === "android" && (
              <BackButton color={colors.black}></BackButton>
            )
          }
          style={{ marginVertical: spacingY._15 }}
        ></Header>

        <ScrollView contentContainerStyle={styles.form}>
          <View style={styles.avatarContainer}>
            <Avatar size={170}></Avatar>
            <TouchableOpacity style={styles.editIcon}>
              <Icons.PencilIcon
                size={verticalScale(20)}
                color={colors.neutral800}
              ></Icons.PencilIcon>
            </TouchableOpacity>
          </View>

          <View style={{ gap: spacingY._20 }}>
            <View style={styles.inputContainer}>
              <Typo style={{ paddingLeft: spacingX._10 }}>Email</Typo>
              <Input
                value={userData?.email || ""}
                containerStyle={{
                  borderColor: colors.neutral350,
                  paddingLeft: spacingX._20,
                  backgroundColor: colors.neutral300,
                }}
                editable={false}
              ></Input>
            </View>

            <View style={styles.inputContainer}>
              <Typo style={{ paddingLeft: spacingX._10 }}>Name</Typo>
              <Input
                value={userData?.name || ""}
                containerStyle={{
                  borderColor: colors.neutral350,
                  paddingLeft: spacingX._20,
                }}
                onChangeText={(value) => {
                  setUserData((prev) => {
                    return { ...prev, name: value };
                  });
                }}
              ></Input>
            </View>
          </View>
        </ScrollView>
      </View>

      <View style={styles.footer}>
        {!loading && (
          <Button
            style={{
              backgroundColor: colors.rose,
              height: verticalScale(50),
              width: verticalScale(50),
            }}
            onPress={showLogoutAlert}
          >
            <Icons.SignOutIcon
              size={verticalScale(30)}
              color={colors.white}
              weight="bold"
            ></Icons.SignOutIcon>
          </Button>
        )}

        <Button onPress={onSubmit} style={{ flex: 1 }} loading={loading}>
          <Typo color={colors.black} fontWeight={"700"}>
            Update
          </Typo>
        </Button>
      </View>
    </ScreenWrapper>
  );
};

export default ProfileModal;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-between",
    paddingHorizontal: spacingY._20,
  },
  form: {
    gap: spacingY._30,
    marginTop: spacingY._15,
  },
  avatarContainer: {
    position: "relative",
    alignSelf: "center",
  },
  editIcon: {
    position: "absolute",
    bottom: spacingY._5,
    right: spacingY._7,
    borderRadius: 100,
    backgroundColor: colors.neutral100,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 4,
    padding: spacingY._7,
  },
  inputContainer: {},
  footer: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
    paddingHorizontal: spacingX._20,
    gap: scale(20),
    paddingTop: spacingY._15,
    borderTopColor: colors.neutral200,
    marginBottom: spacingY._10,
    borderTopWidth: 1,
  },
});
