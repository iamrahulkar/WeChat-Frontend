import { ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";
import { useContext, useEffect, useState } from "react";
import ScreenWrapper from "../../components/ScreenWrapper";
import Typo from "../../components/Typo";
import { colors, spacingX, spacingY, radius } from "../../constants/theme";
import * as Icons from "phosphor-react-native";
import { verticalScale } from "react-native-size-matters";
import { router } from "expo-router";
import ConversationItem from "../../components/ConversationItem";
import Loading from "../../components/Loading";
import Button from "../../components/Button";
import AuthContext from "../../context/AuthContext";
import { useDispatch, useSelector } from "react-redux";
import { getAllConversationsEvent } from "../../socket/socketEvents";
import {
  setConversations,
  setConversationLoading,
  setConversationError,
} from "../../utils/conversationSlice";

const home = () => {
  const [selectedTab, setSelectedTab] = useState(0);
  const dispatch = useDispatch();

  const {
    conversations,
    isLoading: loading,
    error,
  } = useSelector((state) => state.conversation);

  let directConversations = conversations
    .filter((c) => !c.isGroup)
    .sort((a, b) => {
      const aDate = a?.lastMessage?.createdAt || a.createdAt;
      const bDate = b?.lastMessage?.createdAt || b.createdAt;

      return new Date(bDate) - new Date(aDate);
    });

  let groupConversations = conversations
    .filter((c) => c.isGroup)
    .sort((a, b) => {
      const aDate = a?.lastMessage?.createdAt || a.createdAt;
      const bDate = b?.lastMessage?.createdAt || b.createdAt;

      return new Date(bDate) - new Date(aDate);
    });

  const { user } = useContext(AuthContext);

  useEffect(() => {
    const fetchConversations = () => {
      dispatch(setConversationLoading(true));

      getAllConversationsEvent((response) => {
        if (response?.success) {
          dispatch(setConversations(response.data));
          dispatch(setConversationError(null));
        } else {
          dispatch(
            setConversationError(
              response?.msg || "Failed to fetch conversations",
            ),
          );
        }

        dispatch(setConversationLoading(false));
      });
    };

    fetchConversations();
  }, [dispatch]);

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
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingVertical: spacingY._20 }}
          >
            <View style={styles.navbar}>
              <View style={styles.tabs}>
                <TouchableOpacity
                  onPress={() => {
                    setSelectedTab(0);
                  }}
                  style={[
                    styles.tabStyle,
                    selectedTab == 0 && styles.activeTabStyle,
                  ]}
                >
                  <Typo size={14}>Direct Messages</Typo>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => {
                    setSelectedTab(1);
                  }}
                  style={[
                    styles.tabStyle,
                    selectedTab == 1 && styles.activeTabStyle,
                  ]}
                >
                  <Typo size={14}>Groups</Typo>
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.conversationList}>
              {selectedTab == 0 &&
                directConversations.map((conversation, index) => {
                  return (
                    <ConversationItem
                      item={conversation}
                      key={index}
                      router={router}
                      showDivider={directConversations.length != index + 1}
                    >
                      {" "}
                    </ConversationItem>
                  );
                })}

              {selectedTab == 1 &&
                groupConversations.map((conversation, index) => {
                  return (
                    <ConversationItem
                      item={conversation}
                      key={index}
                      router={router}
                      showDivider={groupConversations.length != index + 1}
                    >
                      {" "}
                    </ConversationItem>
                  );
                })}
            </View>

            {!loading &&
              selectedTab == 0 &&
              directConversations.length == 0 && (
                <Typo
                  style={{ textAlign: "center" }}
                  size={verticalScale(12)}
                  color={"grey"}
                >
                  You don't have any messages
                </Typo>
              )}

            {!loading && selectedTab == 1 && groupConversations.length == 0 && (
              <Typo
                style={{ textAlign: "center" }}
                size={verticalScale(12)}
                color={"grey"}
              >
                You haven't joined any groups yet
              </Typo>
            )}

            {loading && <Loading></Loading>}
          </ScrollView>
        </View>

        <Button
          style={styles.floatingButton}
          onPress={() => {
            router.push({
              pathname: "/(main)/conversationModal",
              params: { isGroup: selectedTab },
            });
          }}
        >
          <Icons.PlusIcon
            color={colors.black}
            weight="bold"
            size={verticalScale(24)}
          ></Icons.PlusIcon>
        </Button>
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
  navbar: {
    flexDirection: "row",
    gap: spacingX._15,
    alignItems: "center",
    paddingHorizontal: spacingX._10,
  },
  tabs: {
    flex: 1,
    flexDirection: "row",
    gap: spacingX._10,
    justifyContent: "center",
    alignItems: "center",
  },
  tabStyle: {
    paddingVertical: spacingY._10,
    paddingHorizontal: spacingX._20,
    borderRadius: radius.full,
    backgroundColor: colors.neutral100,
  },
  activeTabStyle: {
    backgroundColor: colors.primaryLight,
  },
  conversationList: {
    paddingVertical: spacingY._20,
  },
  settingIcon: {
    padding: spacingY._10,
    backgroundColor: colors.neutral700,
    borderRadius: radius.full,
  },
  floatingButton: {
    height: verticalScale(50),
    width: verticalScale(50),
    borderRadius: 100,
    position: "absolute",
    bottom: verticalScale(30),
    right: verticalScale(30),
  },
});
