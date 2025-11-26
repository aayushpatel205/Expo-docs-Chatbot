import { useState } from "react";
import { View, TouchableOpacity, TextInput } from "react-native";
import Fontawesome from "react-native-vector-icons/FontAwesome";
import axios from "axios";

const InputBox = ({ setMessages, setLoading }) => {
  const uuid = () =>
    Date.now().toString() + Math.random().toString(36).slice(2);
  const [input, setInput] = useState("");
  const handleSend = async () => {
    if (!input.trim()) return;

    try {
      setLoading(true);
      // User message
      setMessages((prevMessages) => [
        ...prevMessages,
        { id: uuid(), text: input, sender: "user" },
      ]);
      setInput("");

      const response = await axios.post(
        "http://192.168.1.7:5000/api/fetch-videos",
        { question: input }
      );

      setLoading(false);

      if (response.data.answer.result.relevant === false) {
        // AI not relevant message
        setMessages((prevMessages) => [
          ...prevMessages,
          {
            id: uuid(),
            text: "Sorry, I can only help with questions related to Expo and React Native.",
            sender: "ai",
          },
        ]);
      } else {
        // AI intro message
        setMessages((prevMessages) => [
          ...prevMessages,
          {
            id: uuid(),
            text: "Here are some of the relevant videos I found , click on the video to generate the summary.",
            sender: "ai",
          },
        ]);

        // AI video results
        response.data.answer?.result?.videos?.forEach((video) => {
          setMessages((prevMessages) => [
            ...prevMessages,
            {
              id: uuid(),
              text: video.title,
              image: video.thumbnail,
              sender: "ai",
              videoId: video.videoId,
            },
          ]);
        });
      }
    } catch (error) {
      setLoading(false);
      console.error("Error fetching videos:", error);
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
