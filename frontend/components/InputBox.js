import { useState } from "react";
import { View, TouchableOpacity, TextInput } from "react-native";
import Fontawesome from "react-native-vector-icons/FontAwesome";
import { generateExpoDocsAnswer } from "../services/generateExpoDocsAnswer";

const InputBox = ({ setMessages, setLoading }) => {
  const uuid = () =>
    Date.now().toString() + Math.random().toString(36).slice(2);
  const [input, setInput] = useState("");
  const handleSend = async () => {
    if (!input.trim()) return;
    try {
      setMessages((prevMessages) => [
        ...prevMessages,
        { id: uuid(), text: input, sender: "user" },
      ]);
      setInput("");
      setLoading(true);
      const response = await generateExpoDocsAnswer(input);
      setLoading(false);
      setMessages((prevMessages) => [
        ...prevMessages,
        { id: uuid(), text: response, sender: "ai" },
      ]);
      setInput("");
    } catch (error) {
      console.log("Error generating response for rag !!", error);
    }
  };
  return (
    <View
      style={{
        width: "100%",
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 12,
        marginTop: 10,
      }}
    >
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          backgroundColor: "#1d1d1d",
          borderRadius: 25,
          paddingHorizontal: 18,
          height: 60,
          flex: 1,
        }}
      >
        <TextInput
          placeholderTextColor="#999"
          placeholder="Send a message..."
          value={input}
          onChangeText={(text) => setInput(text)}
          style={{
            flex: 1,
            color: "white",
            fontSize: 17,
          }}
        />

        <TouchableOpacity onPress={handleSend}>
          <Fontawesome name="send" size={20} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default InputBox;
