import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
  Pressable,
} from "react-native";
import { colors, radius, spacingX, spacingY } from "../../constants/theme";
import ScreenWrapper from "../../components/ScreenWrapper";
import BackButton from "../../components/BackButton";
import Typo from "../../components/Typo";
import Input from "../../components/Input";
import { useState } from "react";
import * as Icons from "phosphor-react-native";
import { verticalScale } from "react-native-size-matters";
import Button from "../../components/Button";
import { router } from "expo-router";
import AuthContext from "../../context/AuthContext";
import { useContext } from "react";

const Register = () => {
  const [name, setName] = useState("Udayana Kar");
  const [email, setEmail] = useState("udayan@gmail.com");
  const [password, setPassword] = useState("1234");

  const [isLoading, setIsLoading] = useState(false);
  const { signUp } = useContext(AuthContext);

  async function handleSubmit() {
    if (!name.trim() || !email.trim() || !password.trim()) {
      Alert.alert("Sign Up", "Please fill all the fields");
      return;
    }

    try {
      setIsLoading(true);

      const response = await signUp(name.trim(), email.trim(), password);
    } catch (error) {
      console.log("Signup error:", error);

      Alert.alert(
        "Sign Up",
        error.message || "An error occurred while signing up",
      );
    } finally {
      setIsLoading(false);
    }
  }
  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScreenWrapper showPattern={true}>
        <View style={styles.container}>
          <View style={styles.header}>
            <BackButton />
            <Typo color={colors.white} size={16}>
              Need some help?
            </Typo>
          </View>

          <View style={styles.content}>
            <ScrollView
              contentContainerStyle={styles.form}
              showVerticalScrollIndicator={false}
            >
              <View style={{ gap: spacingX._10, marginBottom: spacingY._15 }}>
                <Typo fontWeight={600} size={26}>
                  Getting Started
                </Typo>

                <Typo color={colors.neutral600}>
                  Create an account to continue
                </Typo>
              </View>
              <Input
                placeholder="Enter your name"
                value={name}
                onChangeText={setName}
                icon={
                  <Icons.UserIcon
                    size={verticalScale(22)}
                    color={colors.neutral600}
                  ></Icons.UserIcon>
                }
              ></Input>

              <Input
                placeholder="Enter your email"
                value={email}
                onChangeText={setEmail}
                icon={
                  <Icons.AtIcon
                    size={verticalScale(22)}
                    color={colors.neutral600}
                  ></Icons.AtIcon>
                }
              ></Input>

              <Input
                placeholder="Enter your password"
                value={password}
                onChangeText={setPassword}
                icon={
                  <Icons.LockIcon
                    size={verticalScale(22)}
                    color={colors.neutral600}
                  ></Icons.LockIcon>
                }
                secureTextEntry={true}
              ></Input>

              <View style={{ marginTop: spacingY._10, gap: spacingY._15 }}>
                <Button onPress={handleSubmit} loading={isLoading}>
                  <Typo fontWeight={"bold"} color={colors.black} size={18}>
                    Sign Up
                  </Typo>
                </Button>

                <View style={styles.footer}>
                  <Typo size={13}>Already have an account?</Typo>
                  <Pressable
                    onPress={() => {
                      router.push("/(auth)/login");
                    }}
                  >
                    <Typo
                      color={colors.primaryDark}
                      fontWeight={"bold"}
                      size={13}
                    >
                      Sign In
                    </Typo>
                  </Pressable>
                </View>
              </View>
            </ScrollView>
          </View>
        </View>
      </ScreenWrapper>
    </KeyboardAvoidingView>
  );
};

export default Register;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space_between",
  },
  header: {
    paddingHorizontal: spacingX._20,
    paddingTop: spacingY._15,
    paddingBottom: spacingY._25,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  content: {
    flex: 1,
    backgroundColor: colors.white,
    borderTopLeftRadius: radius._50,
    borderTopRightRadius: radius._50,
    borderCurve: "continuous",
    paddingHorizontal: spacingX._20,
    paddingTop: spacingY._20,
  },
  form: {
    gap: spacingY._15,
    marginTop: spacingY._20,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 5,
  },
});
