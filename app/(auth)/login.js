import {
  View,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Pressable,
  Alert,
} from "react-native";
import Typo from "../../components/Typo";
import { colors, radius, spacingX, spacingY } from "../../constants/theme";
import ScreenWrapper from "../../components/ScreenWrapper";
import BackButton from "../../components/BackButton";
import Input from "../../components/Input";
import { useState } from "react";
import * as Icons from "phosphor-react-native";
import { verticalScale } from "react-native-size-matters";
import Button from "../../components/Button";
import { router } from "expo-router";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit() {
    if (!name || !email || !password) {
      Alert.alert("Sign up", "Please fill all the feilds");
      return;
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
            <BackButton iconSize={24}></BackButton>
            <Typo size={16} color={colors.white}>
              Forgot your password?
            </Typo>
          </View>

          <View style={styles.content}>
            <ScrollView
              contentContainerStyle={styles.form}
              showsVerticalScrollIndicator={false}
            >
              <View style={{ gap: spacingY._10, marginBottom: spacingY._15 }}>
                <Typo size={23} fontWeight={"700"}>
                  Welcome back
                </Typo>
                <Typo color={colors.neutral600}>We are happy to see you</Typo>
              </View>

              <Input
                value={email}
                placeholder="Enter your email"
                onChangeText={setEmail}
                icon={
                  <Icons.AtIcon
                    size={verticalScale(22)}
                    color={colors.neutral500}
                  ></Icons.AtIcon>
                }
              ></Input>

              <Input
                value={password}
                placeholder="Enter your password"
                onChangeText={setPassword}
                icon={
                  <Icons.LockIcon
                    size={verticalScale(22)}
                    color={colors.neutral500}
                  ></Icons.LockIcon>
                }
                secureTextEntry={true}
              ></Input>

              <View style={{ marginTop: spacingY._25, gap: spacingY._15 }}>
                <Button loading={isLoading} onPress={handleSubmit}>
                  <Typo fontWeight={"bold"} color={colors.black} size={18}>
                    Login
                  </Typo>
                </Button>

                <View style={styles.footer}>
                  <Typo size={14}>Don't have an account?</Typo>
                  <Pressable
                    onPress={() => {
                      router.replace("/(auth)/login");
                    }}
                  >
                    <Typo
                      size={14}
                      color={colors.primaryDark}
                      fontWeight={"700"}
                    >
                      Sign up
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

export default Login;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-between",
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
    borderCurve: "continouus",
    paddingHorizontal: spacingX._20,
    paddingTop: spacingY._20,
  },
  form: {
    gap: spacingY._15,
    marginTop: spacingY._15,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 5,
  },
});
