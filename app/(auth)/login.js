import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
  Pressable,
  Alert,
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

const Login = () => {
  const [email, setEmail] = useState("udayan@gmail.com");
  const [password, setPassword] = useState("1234");

  const [isLoading, setIsLoading] = useState(false);
  const { signIn } = useContext(AuthContext);

  async function handleSubmit() {
    if (!email || !password) {
      Alert.alert("Sign Up", "Please fill all the feilds");
      return;
    }

    try {
      setIsLoading(true);
      await signIn(email, password);
    } catch (error) {
      Alert.alert("Sign In", "An error occurred while signing in");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behaviour={Platform.OS == "ios" ? "padding" : "height"}
    >
      <ScreenWrapper showPattern={true}>
        <View style={styles.container}>
          <View style={styles.header}>
            <BackButton />
            <Typo color={colors.white} size={16}>
              Forgot your password?
            </Typo>
          </View>

          <View style={styles.content}>
            <ScrollView
              contentContainerStyle={styles.form}
              showVerticalScrollIndicator={false}
            >
              <View style={{ gap: spacingX._10, marginBottom: spacingY._15 }}>
                <Typo fontWeight={600} size={26}>
                  Welcome back
                </Typo>

                <Typo color={colors.neutral600}>We are happy to see you</Typo>
              </View>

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
                    Login
                  </Typo>
                </Button>

                <View style={styles.footer}>
                  <Typo size={13}>Don't have an account?</Typo>
                  <Pressable
                    onPress={() => {
                      router.push("/(auth)/register");
                    }}
                  >
                    <Typo
                      color={colors.primaryDark}
                      fontWeight={"bold"}
                      size={13}
                    >
                      Sign Up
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
    justifyContentv: "space_between",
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
