import {
  Platform,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
  Alert,
} from "react-native";

import { useContext, useEffect, useRef, useState } from "react";
import * as ImagePicker from "expo-image-picker";
import * as Icons from "phosphor-react-native";
import { verticalScale, scale } from "react-native-size-matters";
import { router } from "expo-router";

import ScreenWrapper from "../../components/ScreenWrapper";
import Header from "../../components/Header";
import BackButton from "../../components/BackButton";
import Avatar from "../../components/Avatar";
import Input from "../../components/Input";
import Typo from "../../components/Typo";
import Button from "../../components/Button";

import { colors, spacingX, spacingY } from "../../constants/theme";
import AuthContext from "../../context/AuthContext";

import { emitUpdateProfile } from "../../socket/socketEvents";
import uploadImage from "../../services/uploadImage";

const ProfileModal = () => {
  const { user, signOut, updateToken } = useContext(AuthContext);

  const [userData, setUserData] = useState(user?._doc || user || {});
  const [image, setImage] = useState(
    user?._doc?.avatar || user?.avatar || null,
  );
  const [loading, setLoading] = useState(false);

  // Prevent multiple submissions
  const submitting = useRef(false);

  useEffect(() => {
    const currentUser = user?._doc || user || {};

    setUserData((prev) => ({
      ...prev,
      ...currentUser,
    }));

    setImage(currentUser.avatar || null);
  }, [user]);

  // Select profile image
  const pickImage = async () => {
    try {
      const permission =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permission.granted) {
        Alert.alert(
          "Permission required",
          "Please allow gallery access to select an image.",
        );
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled) {
        setImage(result.assets[0]);
      }
    } catch (error) {
      Alert.alert("Image Picker Error", error.message);
    }
  };

  // Get image URI for Avatar component
  const getImageUri = () => {
    if (!image) return null;

    if (typeof image === "string") {
      return image;
    }

    return image.uri;
  };

  // Update profile
  const onSubmit = async () => {
    if (submitting.current) return;

    const name = userData?.name?.trim();

    if (!name) {
      Alert.alert("User", "Name cannot be empty");
      return;
    }

    try {
      submitting.current = true;
      setLoading(true);

      // Keep existing avatar unless a new image is selected
      let avatar = userData.avatar;

      // Upload only when a new local image is selected
      if (image && typeof image === "object") {
        const uploadedImage = await uploadImage(image);

        if (!uploadedImage?.data?.url) {
          throw new Error("Image upload failed");
        }

        avatar = uploadedImage.data.url;
      }

      // Send one request and wait for acknowledgement
      const response = await emitUpdateProfile({
        name,
        avatar,
      });

      if (!response?.success) {
        throw new Error(response?.msg || "Profile update failed");
      }

      // Update authentication token
      if (response.data?.token) {
        await updateToken(response.data.token);
      }

      // Update local state
      setUserData((prev) => ({
        ...prev,
        name,
        avatar,
      }));

      setImage(avatar);

      Alert.alert("Profile updated", "Your profile was updated successfully.");
    } catch (error) {
      console.log("Profile update error:", error);

      Alert.alert("Update failed", error.message || "Something went wrong.");
    } finally {
      submitting.current = false;
      setLoading(false);
    }
  };

  // Logout confirmation
  const showLogoutAlert = () => {
    Alert.alert("Confirm", "Are you sure you want to logout?", [
      {
        text: "Cancel",
        style: "cancel",
      },
      {
        text: "Logout",
        style: "destructive",
        onPress: handleLogout,
      },
    ]);
  };

  const handleLogout = async () => {
    try {
      await signOut();
      router.back();
    } catch (error) {
      Alert.alert("Logout Failed", error.message);
    }
  };

  return (
    <ScreenWrapper isModal={true}>
      <View style={styles.container}>
        <Header
          title="Update Profile"
          leftIcon={
            Platform.OS === "android" ? (
              <BackButton color={colors.black} />
            ) : null
          }
          style={{ marginVertical: spacingY._15 }}
        />

        <ScrollView contentContainerStyle={styles.form}>
          {/* Profile Avatar */}
          <View style={styles.avatarContainer}>
            <Avatar size={170} uri={getImageUri()} />

            <TouchableOpacity
              style={styles.editIcon}
              onPress={pickImage}
              disabled={loading}
            >
              <Icons.PencilIcon
                size={verticalScale(20)}
                color={colors.neutral800}
              />
            </TouchableOpacity>
          </View>

          {/* Email */}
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
              />
            </View>

            {/* Name */}
            <View style={styles.inputContainer}>
              <Typo style={{ paddingLeft: spacingX._10 }}>Name</Typo>

              <Input
                value={userData?.name || ""}
                containerStyle={{
                  borderColor: colors.neutral350,
                  paddingLeft: spacingX._20,
                }}
                editable={!loading}
                onChangeText={(value) => {
                  setUserData((prev) => ({
                    ...prev,
                    name: value,
                  }));
                }}
              />
            </View>
          </View>
        </ScrollView>
      </View>

      {/* Footer */}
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
            />
          </Button>
        )}

        <Button onPress={onSubmit} style={{ flex: 1 }} loading={loading}>
          <Typo color={colors.black} fontWeight="700">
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
