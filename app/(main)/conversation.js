import { useContext, useEffect, useState } from "react";

import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Modal,
  Image,
  Pressable,
  Alert,
} from "react-native";

import { useLocalSearchParams } from "expo-router";
import { colors, radius, spacingX, spacingY } from "../../constants/theme";
import { scale, verticalScale } from "react-native-size-matters";

import ScreenWrapper from "../../components/ScreenWrapper";
import Header from "../../components/Header";
import BackButton from "../../components/BackButton";
import Typo from "../../components/Typo";
import Input from "../../components/Input";
import MessageItem from "../../components/MessageItem";

import * as Icons from "phosphor-react-native";
import * as ImagePicker from "expo-image-picker";
import * as DocumentPicker from "expo-document-picker";
import Avatar from "../../components/Avatar";
import API_URL from "../../constants/apiUrl";

import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import AuthContext from "../../context/AuthContext";

const Conversation = () => {
  const { conversationId } = useLocalSearchParams();

  const [message, setMessage] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);

  const [menuVisible, setMenuVisible] = useState(false);
  const [attachmentVisible, setAttachmentVisible] = useState(false);
  const [previewVisible, setPreviewVisible] = useState(false);

  const [messages, setMessages] = useState([]);
  const [conversation, setConversation] = useState(null);
  const [loading, setLoading] = useState([]);

  const { user } = useContext(AuthContext);

  const currentUserId = user?._doc?._id || user?._id;

  let otherParticipant = null;

  if (conversation && !conversation?.isGroup) {
    otherParticipant = conversation.participants.find(
      (user) => user._id !== currentUserId,
    );
  } else {
  }

  const onContactInfo = () => {
    setMenuVisible(false);

    // Navigate to contact information screen
    Alert.alert("Contact Info", "Open contact information screen");
  };

  const onVideoCall = () => {
    setMenuVisible(false);

    // Implement video calling later
    Alert.alert("Video Call", "Video calling will be implemented here");
  };

  const onVoiceCall = () => {
    setMenuVisible(false);

    // Implement voice calling later
    Alert.alert("Voice Call", "Voice calling will be implemented here");
  };

  const onPickFile = () => {
    setAttachmentVisible(true);
  };

  const pickImage = async () => {
    try {
      setAttachmentVisible(false);

      const permission =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permission.granted) {
        Alert.alert(
          "Permission Required",
          "Please allow gallery access to select images.",
        );
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        quality: 0.8,
        allowsEditing: true,
      });

      if (!result.canceled) {
        const asset = result.assets[0];

        setSelectedFile({
          uri: asset.uri,
          name: asset.fileName || "Image",
          mimeType: asset.mimeType || "image/jpeg",
          type: "image",
        });

        setPreviewVisible(true);
      }
    } catch (error) {
      Alert.alert("Image Picker Error", error.message);
    }
  };

  const pickDocument = async () => {
    try {
      setAttachmentVisible(false);

      const result = await DocumentPicker.getDocumentAsync({
        type: "*/*",
        copyToCacheDirectory: true,
        multiple: false,
      });

      if (!result.canceled) {
        const asset = result.assets[0];

        setSelectedFile({
          uri: asset.uri,
          name: asset.name,
          mimeType: asset.mimeType,
          size: asset.size,
          type: "file",
        });

        setPreviewVisible(true);
      }
    } catch (error) {
      Alert.alert("File Picker Error", error.message);
    }
  };

  const onSend = () => {};

  const fetchConversation = async () => {
    try {
      setLoading(true);

      const token = await AsyncStorage.getItem("token");

      const response = await axios.get(
        `${API_URL}/api/conversations/${conversationId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      if (response.data.success) {
        setConversation(response.data.conversation);
      }
    } catch (error) {
      console.log(
        "Fetch conversation error:",
        error.response?.data || error.message,
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (conversationId) {
      fetchConversation();
    }
  }, [conversationId]);

  return (
    <ScreenWrapper showPattern={true} bgOpacity={0.5}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.container}
      >
        <Header
          style={styles.header}
          leftIcon={
            <View style={styles.headerLeft}>
              <BackButton color={colors.white} />

              <Avatar
                size={37}
                uri={otherParticipant?.avatar || ""}
                isGroup={conversation?.isGroup || null}
              ></Avatar>

              <TouchableOpacity onPress={onContactInfo}>
                <View>
                  <Typo color={colors.white} fontWeight={600} size={18}>
                    {otherParticipant?.name}
                  </Typo>

                  <Typo color={colors.neutral200} size={11}>
                    Online
                  </Typo>
                </View>
              </TouchableOpacity>
            </View>
          }
          rightIcon={
            <TouchableOpacity
              style={styles.menuButton}
              onPress={() => setMenuVisible(true)}
            >
              <Icons.DotsThreeOutlineVerticalIcon
                weight="fill"
                color={colors.white}
                size={verticalScale(22)}
              />
            </TouchableOpacity>
          }
        />

        <View style={styles.content}>
          <FlatList
            data={messages}
            inverted
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.messageContainer}
            renderItem={({ item }) => <MessageItem item={item} />}
            keyExtractor={(item) => item.id}
            keyboardShouldPersistTaps="handled"
          />

          <View style={styles.footer}>
            <Input
              value={message}
              onChangeText={setMessage}
              placeholder="Type message"
              containerStyle={styles.inputContainer}
              icon={
                <TouchableOpacity style={styles.inputIcon} onPress={onPickFile}>
                  <Icons.PlusIcon
                    color={colors.black}
                    weight="bold"
                    size={verticalScale(20)}
                  />
                </TouchableOpacity>
              }
            />

            <View style={styles.inputRightIcon}>
              <TouchableOpacity style={styles.inputIcon} onPress={onSend}>
                <Icons.PaperPlaneTiltIcon
                  color={colors.black}
                  size={verticalScale(20)}
                  weight="fill"
                />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <Modal
          visible={menuVisible}
          transparent
          animationType="fade"
          onRequestClose={() => setMenuVisible(false)}
        >
          <Pressable
            style={styles.menuOverlay}
            onPress={() => setMenuVisible(false)}
          >
            <Pressable style={styles.menuPopup} onPress={() => {}}>
              <TouchableOpacity style={styles.menuItem} onPress={onContactInfo}>
                <Icons.UserCircleIcon size={21} color={colors.black} />

                <Text style={styles.menuText}>Contact Info</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.menuItem} onPress={onVideoCall}>
                <Icons.VideoCameraIcon size={21} color={colors.black} />

                <Text style={styles.menuText}>Video Call</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.menuItem} onPress={onVoiceCall}>
                <Icons.PhoneIcon size={21} color={colors.black} />

                <Text style={styles.menuText}>Voice Call</Text>
              </TouchableOpacity>
            </Pressable>
          </Pressable>
        </Modal>

        <Modal
          visible={attachmentVisible}
          transparent
          animationType="slide"
          onRequestClose={() => setAttachmentVisible(false)}
        >
          <Pressable
            style={styles.attachmentOverlay}
            onPress={() => setAttachmentVisible(false)}
          >
            <Pressable style={styles.attachmentSheet} onPress={() => {}}>
              <View style={styles.sheetHandle} />

              <Typo size={17} fontWeight="bold">
                Share attachment
              </Typo>

              <View style={styles.attachmentOptions}>
                <TouchableOpacity
                  style={styles.attachmentOption}
                  onPress={pickImage}
                >
                  <View
                    style={[
                      styles.attachmentCircle,
                      { backgroundColor: "#DCEAFE" },
                    ]}
                  >
                    <Icons.ImageIcon size={25} color="#2878D0" />
                  </View>

                  <Typo size={12}>Gallery</Typo>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.attachmentOption}
                  onPress={pickDocument}
                >
                  <View
                    style={[
                      styles.attachmentCircle,
                      { backgroundColor: "#FCE4D6" },
                    ]}
                  >
                    <Icons.FileIcon size={25} color="#DB7B38" />
                  </View>

                  <Typo size={12}>Document</Typo>
                </TouchableOpacity>
              </View>
            </Pressable>
          </Pressable>
        </Modal>

        <Modal
          visible={previewVisible}
          transparent
          animationType="slide"
          onRequestClose={() => {
            setPreviewVisible(false);
            setSelectedFile(null);
          }}
        >
          <View style={styles.previewOverlay}>
            <View style={styles.previewModal}>
              <View style={styles.previewHeader}>
                <Typo size={17} fontWeight="bold">
                  Preview
                </Typo>

                <TouchableOpacity
                  onPress={() => {
                    setPreviewVisible(false);
                    setSelectedFile(null);
                  }}
                >
                  <Icons.XIcon size={23} color={colors.black} />
                </TouchableOpacity>
              </View>

              {selectedFile?.type === "image" ? (
                <Image
                  source={{ uri: selectedFile.uri }}
                  style={styles.previewImage}
                  resizeMode="contain"
                />
              ) : (
                <View style={styles.filePreview}>
                  <Icons.FilePdfIcon size={55} color={colors.primary} />

                  <Typo size={14} fontWeight="bold" textAlign="center">
                    {selectedFile?.name}
                  </Typo>

                  <Typo size={11} color={colors.neutral500}>
                    {selectedFile?.size
                      ? `${(selectedFile.size / 1024).toFixed(1)} KB`
                      : "Document"}
                  </Typo>
                </View>
              )}

              <View style={styles.previewFooter}>
                <View style={styles.previewCaption}>
                  <Input
                    placeholder="Add a caption..."
                    value={message}
                    onChangeText={setMessage}
                    containerStyle={styles.captionInput}
                  />
                </View>

                <TouchableOpacity
                  style={styles.sendPreviewButton}
                  onPress={onSend}
                >
                  <Icons.PaperPlaneTiltIcon
                    color={colors.white}
                    size={22}
                    weight="fill"
                  />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      </KeyboardAvoidingView>
    </ScreenWrapper>
  );
};

export default Conversation;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  header: {
    paddingHorizontal: spacingX._15,
    paddingTop: spacingY._10,
    paddingBottom: spacingY._15,
  },

  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacingX._12,
  },

  menuButton: {
    padding: 5,
  },

  content: {
    flex: 1,
    backgroundColor: colors.white,
    borderTopLeftRadius: radius._50,
    borderTopRightRadius: radius._50,
    borderCurve: "continuous",
    overflow: "hidden",
    paddingHorizontal: spacingX._15,
  },

  messageContainer: {
    flexGrow: 1,
    paddingTop: spacingY._20,
    paddingBottom: spacingY._10,
    gap: spacingY._12,
  },

  footer: {
    paddingTop: spacingY._7,
    paddingBottom: verticalScale(22),
    justifyContent: "center",
  },

  inputContainer: {
    paddingLeft: spacingX._10,
    paddingRight: scale(60),
    borderWidth: 0,
  },

  inputIcon: {
    backgroundColor: colors.primary,
    borderRadius: radius.full,
    padding: 8,
  },

  inputRightIcon: {
    position: "absolute",
    right: scale(10),
    top: verticalScale(15),
    paddingLeft: spacingX._12,
    borderLeftWidth: 1.5,
    borderLeftColor: colors.neutral300,
  },

  menuOverlay: {
    flex: 1,
    backgroundColor: "transparent",
    alignItems: "flex-end",
    paddingTop: verticalScale(65),
    paddingRight: spacingX._15,
  },

  menuPopup: {
    width: scale(190),
    backgroundColor: colors.white,
    borderRadius: radius._15,
    paddingVertical: spacingY._7,
    elevation: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.18,
    shadowRadius: 8,
  },

  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: spacingX._15,
    paddingVertical: spacingY._12,
    gap: spacingX._12,
  },

  menuText: {
    fontSize: 14,
    color: colors.black,
  },

  attachmentOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "flex-end",
  },

  attachmentSheet: {
    backgroundColor: colors.white,
    borderTopLeftRadius: radius._30,
    borderTopRightRadius: radius._30,
    paddingHorizontal: spacingX._20,
    paddingTop: spacingY._10,
    paddingBottom: verticalScale(35),
    gap: spacingY._20,
  },

  sheetHandle: {
    width: scale(40),
    height: 4,
    borderRadius: 5,
    backgroundColor: colors.neutral300,
    alignSelf: "center",
  },

  attachmentOptions: {
    flexDirection: "row",
    gap: spacingX._30,
    paddingTop: spacingY._10,
  },

  attachmentOption: {
    alignItems: "center",
    gap: spacingY._7,
  },

  attachmentCircle: {
    width: verticalScale(55),
    height: verticalScale(55),
    borderRadius: radius.full,
    alignItems: "center",
    justifyContent: "center",
  },

  previewOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0)",
    justifyContent: "center",
    alignItems: "center",
    padding: spacingX._15,
  },

  previewModal: {
    width: "100%",
    backgroundColor: colors.white,
    borderRadius: radius._20,
    overflow: "hidden",
  },

  previewHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: spacingX._15,
  },

  previewImage: {
    width: "100%",
    height: verticalScale(300),
    backgroundColor: colors.neutral100,
  },

  filePreview: {
    height: verticalScale(250),
    alignItems: "center",
    justifyContent: "center",
    gap: spacingY._12,
    paddingHorizontal: spacingX._20,
  },

  previewFooter: {
    flexDirection: "row",
    alignItems: "center",
    padding: spacingX._12,
    gap: spacingX._10,
  },

  previewCaption: {
    flex: 1,
  },

  captionInput: {
    borderWidth: 0,
  },

  sendPreviewButton: {
    width: verticalScale(45),
    height: verticalScale(45),
    borderRadius: radius.full,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
});
