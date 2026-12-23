import { StyleSheet, TouchableOpacity, View } from "react-native";
import { useContext } from "react";
import moment from "moment";
import Avatar from "./Avatar";
import Typo from "./Typo";
import AuthContext from "../context/AuthContext";
import { spacingX, spacingY } from "../constants/theme";

const ConversationItem = ({ item, showDivider, router }) => {
  const { user } = useContext(AuthContext);

  const currentUserId = user?._id || user?._doc?._id;

  const isGroup = item.isGroup;

  const otherParticipant = item.participants?.find(
    (participant) => String(participant._id) !== String(currentUserId),
  );

  const displayName = isGroup
    ? item.groupName
    : otherParticipant?.name || "Unknown User";

  const displayAvatar = isGroup
    ? item.groupAvatar
    : otherParticipant?.avatar || null;

  const lastMessage = item.lastMessage;

  const getLastMessageDate = () => {
    if (!lastMessage?.createdAt) return null;

    const messageDate = moment(lastMessage.createdAt);

    if (messageDate.isSame(moment(), "day")) {
      return messageDate.format("h:mm A");
    }

    if (messageDate.isSame(moment(), "year")) {
      return messageDate.format("MMM D");
    }

    return messageDate.format("MMM D, YYYY");
  };

  const getLastMessageContent = () => {
    if (!lastMessage) return "Say hi 👋";

    if (lastMessage.messageType === "image") return "📷 Image";
    if (lastMessage.messageType === "video") return "🎥 Video";
    if (lastMessage.messageType === "audio") return "🎤 Audio";
    if (lastMessage.messageType === "file") return "📎 File";

    return lastMessage.content || "Say hi 👋";
  };

  const openConversation = () => {
    router.push({
      pathname: "/(main)/conversation",
      params: {
        conversationId: item._id,
      },
    });
  };

  return (
    <View>
      <TouchableOpacity
        style={styles.conversationItem}
        onPress={openConversation}
        activeOpacity={0.7}
      >
        <Avatar uri={displayAvatar} size={47} isGroup={isGroup} />

        <View style={styles.content}>
          <View style={styles.row}>
            <Typo size={14} fontWeight={500}>
              {displayName}
            </Typo>

            {lastMessage && (
              <Typo size={12} color="grey">
                {getLastMessageDate()}
              </Typo>
            )}
          </View>

          <Typo size={12} color="grey" textProps={{ numberOfLines: 1 }}>
            {getLastMessageContent()}
          </Typo>
        </View>
      </TouchableOpacity>

      {showDivider && <View style={styles.divider} ></View>}
    </View>
  );
};

export default ConversationItem;

const styles = StyleSheet.create({
  conversationItem: {
    gap: spacingX._10,
    marginVertical: spacingY._12,
    flexDirection: "row",
    alignItems: "center",
  },

  content: {
    flex: 1,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  divider: {
    height: 1,
    width: "95%",
    alignSelf: "center",
    backgroundColor: "rgba(0,0,0,0.07)",
  },
});
