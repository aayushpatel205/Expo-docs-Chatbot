import { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { Feather, Entypo, MaterialIcons, Ionicons } from "@expo/vector-icons";
import * as Font from "expo-font";

const FEATURES = [
  {
    icon: <MaterialIcons name="menu-book" size={24} color="white" />,
    title: "Ask questions about Expo documentation",
  },
  {
    icon: <Ionicons name="code-slash" size={24} color="white" />,
    title: "Correct your code instantly",
  },
  {
    icon: <Feather name="youtube" size={24} color="white" />,
    title: "Generate YouTube video summaries",
  },
];

const HomePage = ({ navigation }) => {
  const [isAppReady, setAppReady] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function prepare() {
      try {
        await Font.loadAsync({
          "Inter-Regular": require("./assets/fonts/Inter-Regular.ttf"),
          "Inter-Bold": require("./assets/fonts/Inter-Bold.ttf"),
        });
      } catch (e) {
        console.warn("Font loading error:", e);
      } finally {
        setAppReady(true);
      }
    }

    prepare();
  }, []);

  if (!isAppReady) return null;

  return (
    <SafeAreaProvider>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.keyboardView}
      >
        <SafeAreaView style={styles.appContainer}>
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity
              style={styles.iconButton}
              onPress={() => navigation?.goBack?.()}
            >
              <Feather name="arrow-left" size={24} color="white" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.iconButton}>
              <Entypo name="dots-three-horizontal" size={22} color="white" />
            </TouchableOpacity>
          </View>

          {/* Page Title */}
          <Text style={styles.mainTitle}>Expo Docs Chatbot</Text>

          <View style={{ width: "100%", marginVertical: 30 }}>
            {FEATURES.map((item, index) => (
              <View style={styles.featureCard} key={index}>
                <View style={styles.featureRow}>
                  {item.icon}
                  <Text style={styles.featureText}>{item.title}</Text>
                </View>
              </View>
            ))}
          </View>

          <TouchableOpacity
            style={styles.button}
            onPress={() => navigation.navigate("Chat")}
          >
            <Text
              style={{
                color: "#000",
                fontSize: 18,
                fontWeight: "600",
                paddingHorizontal: 20,
              }}
            >
              Start Chatting
            </Text>
          </TouchableOpacity>
        </SafeAreaView>
      </KeyboardAvoidingView>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  keyboardView: {
    flex: 1,
    backgroundColor: "#121212",
  },
  appContainer: {
    flex: 1,
    backgroundColor: "#121212",
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 16,
  },
  iconButton: {
    backgroundColor: "#2c2c2e",
    padding: 8,
    borderRadius: 50,
  },

  mainTitle: {
    fontFamily: "Inter-Bold",
    fontSize: 30,
    color: "white",
    textAlign: "center",
    marginTop: 10,
  },

  scrollArea: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
  },

  featureCard: {
    backgroundColor: "#2c2c2e",
    borderRadius: 16,
    padding: 20,
    marginBottom: 14,
    marginHorizontal: 10,
  },
  featureRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  featureText: {
    fontFamily: "Inter-Regular",
    fontSize: 17,
    color: "#e0e0e0",
    marginLeft: 14,
  },

  button: {
    marginTop: 20,
    alignSelf: "center",
    height: 60,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 30,
    paddingHorizontal: 20,
  },
});

export default HomePage;
