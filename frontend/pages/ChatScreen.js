import { useState, useEffect } from "react";
import {
  View,
  Text,
  KeyboardAvoidingView,
  FlatList,
  Platform,
  Keyboard,
  TouchableOpacity,
  Image,
  Linking,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Fontawesome from "react-native-vector-icons/FontAwesome";
import InputBox from "../components/InputBox";
import OptionsMenu from "../components/OptionsMenu";

const ChatScreen = ({ navigation }) => {
  const [behaviour, setBehaviour] = useState("padding");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([]);

  // NEW — menu state
  const [menuVisible, setMenuVisible] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  // "video", "expo"

  const openYouTube = (videoId) => {
    const url = `https://www.youtube.com/watch?v=${videoId}`;
    Linking.openURL(url);
  };
  const uuid = () =>
    Date.now().toString() + Math.random().toString(36).slice(2);

  useEffect(() => {
    const showListener = Keyboard.addListener("keyboardDidShow", () => {
      setBehaviour("padding");
    });
    const hideListener = Keyboard.addListener("keyboardDidHide", () => {
      setBehaviour(undefined);
    });

    return () => {
      showListener.remove();
      hideListener.remove();
    };
  }, []);

  // --- Render chat bubble ---
  const renderMessage = ({ item }) => {
    const isUser = item.sender === "user";
    return (
      <TouchableOpacity
        onPress={() => {
          openYouTube(item?.videoId);
        }}
      >
        <View
          style={{
            width: "100%",
            flexDirection: isUser ? "row-reverse" : "row",
            marginVertical: 6,
          }}
        >
          <View
            style={{
              maxWidth: "75%",
              backgroundColor: isUser ? "#3D7DFF" : "#2A2A2A",
              padding: 12,
              borderRadius: 18,
              borderBottomRightRadius: isUser ? 0 : 18,
              borderBottomLeftRadius: isUser ? 18 : 0,
            }}
          >
            <Text style={{ color: "white", fontSize: 16 }}>{item.text}</Text>

            {item?.image && (
              <View style={{ marginTop: 8 }}>
                <Image
                  source={{ uri: item.image }}
                  style={{ width: "100%", minHeight: 150, borderRadius: 10 }}
                />
              </View>
            )}
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  // NEW — menu UI
  const renderMenu = () => {
    if (!menuVisible) return null;

    return (
      <OptionsMenu
        setSelectedOption={setSelectedOption}
        selectedOption={selectedOption}
        setMenuVisible={setMenuVisible}
      />
    );
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#121212" }}>
      {/* Header */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          paddingHorizontal: 15,
          paddingVertical: 10,
        }}
      >
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Fontawesome name="chevron-left" size={20} color="white" />
        </TouchableOpacity>

        <Text
          style={{ color: "white", fontSize: 26, fontFamily: "Inter-Bold" }}
        >
          BrainBox
        </Text>

        {/* 3-dots menu button */}
        <TouchableOpacity onPress={() => setMenuVisible((p) => !p)}>
          <Fontawesome name="ellipsis-v" size={25} color="white" />
        </TouchableOpacity>
      </View>

      {/* Menu */}
      {renderMenu()}

      <KeyboardAvoidingView
        style={{ width: "100%", flex: 1, paddingHorizontal: 10 }}
        behavior={Platform.OS === "android" ? behaviour : undefined}
      >
        <FlatList
          showsVerticalScrollIndicator={false}
          data={
            loading
              ? [
                  ...messages,
                  {
                    id: "thinking-" + uuid(),
                    text: "Thinking...",
                    sender: "ai",
                  },
                ]
              : messages
          }
          keyExtractor={(item) => item.id}
          renderItem={renderMessage}
          contentContainerStyle={{ paddingVertical: 10 }}
          style={{ flex: 1 }}
        />

        <InputBox setMessages={setMessages} setLoading={setLoading} />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default ChatScreen;
