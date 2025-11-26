import { View, TouchableOpacity, Text } from "react-native";
import Fontawesome from "react-native-vector-icons/FontAwesome";

const OptionsMenu = ({ setSelectedOption, selectedOption, setMenuVisible }) => {
  return (
    <View style={styles.menuContainer}>
      <TouchableOpacity
        onPress={() => {
          setSelectedOption("video");
          setMenuVisible(false);
        }}
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          paddingVertical: 8,
        }}
      >
        <Text style={{ color: "white", fontSize: 16 }}>
          Video Summarization
        </Text>

        {selectedOption === "video" && (
          <Fontawesome name="check" color="#3D7DFF" size={18} />
        )}
      </TouchableOpacity>

      {/* Divider */}
      <View
        style={{
          height: 1,
          backgroundColor: "#333",
          marginVertical: 8,
        }}
      />

      {/* Option 2 */}
      <TouchableOpacity
        onPress={() => {
          setSelectedOption("expo");
          setMenuVisible(false);
        }}
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          paddingVertical: 8,
        }}
      >
        <Text style={{ color: "white", fontSize: 16 }}>
          Ask About Expo Docs
        </Text>

        {selectedOption === "expo" && (
          <Fontawesome name="check" color="#3D7DFF" size={18} />
        )}
      </TouchableOpacity>
    </View>
  );
};

const styles = {
  menuContainer: {
    position: "absolute",
    top: 55,
    right: 15,
    backgroundColor: "#1E1E1E",
    padding: 12,
    borderRadius: 12,
    width: 220,
    zIndex: 20,
    borderWidth: 1,
    borderColor: "#2F2F2F",
  },
};

export default OptionsMenu;
