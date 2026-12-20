import { useLocalSearchParams } from "expo-router";
import {
  View,
  Alert,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import ScreenWrapper from "../../components/ScreenWrapper";
import { colors, radius, spacingX, spacingY } from "../../constants/theme";
import Header from "../../components/Header";
import Avatar from "../../components/Avatar";
import BackButton from "../../components/BackButton";
import * as ImagePicker from "expo-image-picker";
import { useEffect, useState } from "react";
import Input from "../../components/Input";
import Button from "../../components/Button";
import { verticalScale } from "react-native-size-matters";
import {
  getContactsEvent,
  createConversationEvent,
} from "../../socket/socketEvents";
import Typo from "../../components/Typo";
import { useRouter } from "expo-router";
import { useDispatch } from "react-redux";
import {
  addConversation,
  setActiveConversation,
} from "../../utils/conversationSlice";

const ConversationModal = () => {
  const { isGroup } = useLocalSearchParams();
  const router = useRouter();
  const dispatch = useDispatch();

  const isGroupMode = isGroup === "1";

  const [groupAvatar, setGroupAvatar] = useState(null);
  const [groupName, setGroupName] = useState("");
  const [selectedParticipants, setSelectedParticipants] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [contacts, setContacts] = useState([]);

  const onPickImage = async () => {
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
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled) {
        setGroupAvatar(result.assets[0]);
      }
    } catch (error) {
      Alert.alert("Image Picker Error", error.message);
    }
  };

  const toggleParticipant = (user) => {
    setSelectedParticipants((prev) => {
      if (prev.includes(user.id)) {
        const filteredParticipants = prev.filter((id) => {
          return id != user.id;
        });

        return filteredParticipants;
      }

      return [...prev, user.id];
    });
  };

  const onSelectUser = (user) => {
    if (isGroupMode) {
      toggleParticipant(user);
    } else {
      createDirectConversation(user);
    }
  };

  const createGroupConversation = () => {};

  const createDirectConversation = (user) => {
    if (isLoading) return;

    const recipientId = user._id || user.id;

    if (!recipientId) {
      Alert.alert("Error", "User ID is missing");
      return;
    }

    setIsLoading(true);

    createConversationEvent(
      {
        isGroup: false,
        recipientId,
      },
      (response) => {
        setIsLoading(false);


        if (!response?.success) {
          Alert.alert(
            "Error",
            response?.msg || "Unable to create conversation",
          );
          return;
        }

        const conversation = response.data;

        dispatch(addConversation(conversation));

        dispatch(setActiveConversation(conversation));

        router.replace({
          pathname: "/(main)/conversation",
          params: {
            conversationId: conversation._id,
          },
        });
      },
    );
  };

  useEffect(() => {
    const processGetContacts = (data) => {
      if (data?.success) {
        setContacts(data.data);
      } else {
        console.log(data?.msg);
      }
    };

    getContactsEvent(processGetContacts);

    return () => {
      getContactsEvent(processGetContacts, true);
    };
  }, []);

  return (
    <ScreenWrapper isModal={true}>
      <View style={styles.container}>
        <Header
          title={isGroupMode ? "New Group" : "Select User"}
          leftIcon={<BackButton color={colors.black}></BackButton>}
        ></Header>

        {isGroupMode && (
          <View style={styles.groupInfoContainer}>
            <View style={styles.avatarContainer}>
              <TouchableOpacity onPress={onPickImage}>
                <Avatar
                  uri={groupAvatar?.uri || null}
                  size={80}
                  isGroup={true}
                ></Avatar>
              </TouchableOpacity>
            </View>

            <View style={styles.groupNameContainer}>
              <Input
                placeholder={"Group Name"}
                value={groupName}
                onChangeText={setGroupName}
              ></Input>
            </View>
          </View>
        )}

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.contactList}
        >
          {contacts.map((user, index) => {
            const isSelected = selectedParticipants.includes(user.id);
            return (
              <TouchableOpacity
                key={index}
                disabled={isLoading}
                style={[
                  styles.contactRow,
                  isSelected && styles.selectedContact,
                ]}
                onPress={() => {
                  onSelectUser(user);
                }}
              >
                <View
                  style={{ alignItems: "center", justifyContent: "center" }}
                >
                  <Avatar size={43} uri={user.avatar}></Avatar>
                </View>
                <View>
                  <Typo fontWeight={500}>{user.name}</Typo>
                  <Typo style={{ color: "grey" }} size={12}>
                    Tap to open conversation
                  </Typo>
                </View>

                {isGroupMode && (
                  <View style={styles.selectionIndicator}>
                    <View
                      style={[styles.checkbox, isSelected && styles.checked]}
                    ></View>
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {isGroupMode && selectedParticipants.length >= 2 && (
          <View style={styles.createGroupButton}>
            <Button
              onPress={createGroupConversation}
              disabled={!groupName.trim()}
              loading={isLoading}
            >
              <Typo fontWeight={"bold"} size={15}>
                Create Group
              </Typo>
            </Button>
          </View>
        )}
      </View>
    </ScreenWrapper>
  );
};

export default ConversationModal;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginHorizontal: spacingX._15,
  },
  groupInfoContainer: {
    alignItems: "center",
    marginTop: spacingY._10,
  },
  avatarContainer: {
    marginBottom: spacingY._10,
  },
  groupNameContainer: {
    width: "100%",
  },
  contactRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacingX._10,
    paddingVertical: spacingY._5,
    paddingHorizontal: spacingX._10,
  },
  contactList: {
    gap: spacingX._12,
    marginTop: spacingY._10,
    paddingTop: spacingY._10,
    paddingBottom: verticalScale(120),
  },
  selectedContact: {
    backgroundColor: colors.neutral100,
    borderRadius: radius._15,
    paddingHorizontal: spacingX._10,
  },
  selectionIndicator: {
    marginLeft: "auto",
    marginRight: spacingX._10,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: colors.primary,
  },
  checked: {
    backgroundColor: colors.primary,
  },
  createGroupButton: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: spacingX._15,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.neutral200,
  },
});
