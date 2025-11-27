import { useState, useEffect } from "react";
import {
  View,
  Text,
  KeyboardAvoidingView,
  FlatList,
  Platform,
  Keyboard,
  TouchableOpacity
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Fontawesome from "react-native-vector-icons/FontAwesome";
import InputBox from "../components/InputBox";
import OptionsMenu from "../components/OptionsMenu";
import Markdown from "react-native-markdown-display";

const ChatScreen = ({ navigation }) => {
  const [behaviour, setBehaviour] = useState("padding");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([]);

  // NEW — menu state
  const [menuVisible, setMenuVisible] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  // "video", "expo"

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
          {
            isUser ? <Text style={{ color: "white", fontSize: 16 }}>{item.text}</Text> : <Markdown style={markdownStyles}>{item.text}</Markdown>
          }
        </View>
      </View>
    );
  };

  const markdownStyles = {
    body: {
      color: "#FFFFFF", // normal text
    },
    text: {
      color: "#FFFFFF",
    },
    strong: {
      color: "#FFFFFF", // **bold**
    },
    em: {
      color: "#FFFFFF", // *italic*
    },
    link: {
      color: "#4DA6FF", // or #fff if you want links white
    },
    heading1: { color: "#FFFFFF" },
    heading2: { color: "#FFFFFF" },
    heading3: { color: "#FFFFFF" },

    code_inline: {
    backgroundColor: '#2a2a2a',
    color: '#3d7dff',
    padding: 2,
    borderRadius: 4,
  },

  // MULTILINE CODE BLOCKS (```)
  code_block: {
    backgroundColor: '#1E1E1E',
    color: '#3d7dff',
    padding: 10,
    borderRadius: 8,
  },

  // IMPORTANT → needed for fenced blocks like ```javascript
  fence: {
    backgroundColor: '#1E1E1E',
    color: '#fff',
    padding: 10,
    borderRadius: 8,
  },

    blockquote: {
      backgroundColor: "transparent",
      borderLeftColor: "#666",
      color: "#FFFFFF",
    },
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
          Expo Docs RAG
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

        <InputBox
          setMessages={setMessages}
          setLoading={setLoading}
          selectedOption={selectedOption}
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default ChatScreen;
