import { ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";
import { useContext, useState } from "react";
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

const home = () => {
  const [selectedTab, setSelectedTab] = useState(0);
  const [loading, setLoading] = useState(false);

  const conversations = [
    {
      name: "Alice",
      type: "direct",
      lastMessage: {
        senderName: "Alice",
        content: "Hey! Are we still on for tonight?",
        createdAt: "2025-06-22T18:45:00Z",
      },
    },
    {
      name: "Project Team",
      type: "group",
      lastMessage: {
        senderName: "Sarah",
        content: "Meeting rescheduled to 3pm tomorrow.",
        createdAt: "2025-06-21T14:10:00Z",
      },
    },
    {
      name: "Bob",
      type: "direct",
      lastMessage: {
        senderName: "Bob",
        content: "Did you check the new design?",
        createdAt: "2025-06-21T12:30:00Z",
      },
    },
    {
      name: "Emma Wilson",
      type: "direct",
      lastMessage: {
        senderName: "You",
        content: "I'll send you the documents shortly.",
        createdAt: "2025-06-21T11:20:00Z",
      },
    },
    {
      name: "Family Group",
      type: "group",
      lastMessage: {
        senderName: "Mom",
        content: "Don't forget to come home this weekend!",
        createdAt: "2025-06-20T19:15:00Z",
      },
    },
    {
      name: "David",
      type: "direct",
      lastMessage: {
        senderName: "David",
        content: "Bro, that was an amazing game!",
        createdAt: "2025-06-20T16:40:00Z",
      },
    },
    {
      name: "College Friends",
      type: "group",
      lastMessage: {
        senderName: "Rahul",
        content: "Guys, let's plan a reunion soon.",
        createdAt: "2025-06-20T13:25:00Z",
      },
    },
    {
      name: "Sophia",
      type: "direct",
      lastMessage: {
        senderName: "Sophia",
        content: "Thank you so much for helping me!",
        createdAt: "2025-06-19T21:10:00Z",
      },
    },
    {
      name: "Developers Hub",
      type: "group",
      lastMessage: {
        senderName: "Alex",
        content: "I pushed the latest changes to GitHub.",
        createdAt: "2025-06-19T17:50:00Z",
      },
    },
    {
      name: "Michael",
      type: "direct",
      lastMessage: {
        senderName: "You",
        content: "Sounds good! See you tomorrow.",
        createdAt: "2025-06-19T15:30:00Z",
      },
    },
    {
      name: "Weekend Plans",
      type: "group",
      lastMessage: {
        senderName: "Jessica",
        content: "Anyone up for a movie this Saturday?",
        createdAt: "2025-06-18T20:15:00Z",
      },
    },
    {
      name: "Olivia",
      type: "direct",
      lastMessage: {
        senderName: "Olivia",
        content: "I just sent you the pictures.",
        createdAt: "2025-06-18T14:45:00Z",
      },
    },
    {
      name: "Work Buddies",
      type: "group",
      lastMessage: {
        senderName: "Daniel",
        content: "The presentation looks great!",
        createdAt: "2025-06-17T18:20:00Z",
      },
    },
    {
      name: "James",
      type: "direct",
      lastMessage: {
        senderName: "James",
        content: "Are you free for a quick call?",
        createdAt: "2025-06-17T12:05:00Z",
      },
    },
    {
      name: "Travel Group",
      type: "group",
      lastMessage: {
        senderName: "Emily",
        content: "I've booked the hotel for our trip!",
        createdAt: "2025-06-16T09:30:00Z",
      },
    },
  ];

  let directConversations = conversations
    .filter((c) => {
      return c.type === "direct";
    })
    .sort((a, b) => {
      const aDate = a?.lastMessage?.createdAt || a.createdAt;
      const bDate = b?.lastMessage?.createdAt || b.createdAt;
      return new Date(bDate).getTime() - new Date(aDate).getTime();
    });

  let groupConversations = conversations
    .filter((c) => {
      return c.type === "group";
    })
    .sort((a, b) => {
      const aDate = a?.lastMessage?.createdAt || a.createdAt;
      const bDate = b?.lastMessage?.createdAt || b.createdAt;
      return new Date(bDate).getTime() - new Date(aDate).getTime();
    });

  const { user } = useContext(AuthContext);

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
                <Typo style={{ textAlign: "center" }}>
                  You don't have any messages
                </Typo>
              )}

            {!loading && selectedTab == 1 && groupConversations.length == 0 && (
              <Typo style={{ textAlign: "center" }}>
                You haven't jpined any groups yet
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
