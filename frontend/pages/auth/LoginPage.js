import React, { useState } from "react";
import { useSignIn , useAuth } from "@clerk/clerk-expo";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from "react-native";
import { Ionicons, MaterialCommunityIcons, Feather } from "@expo/vector-icons";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

// Main component for the Login Screen
const LoginPage = ({ navigation }) => {
  const [emailAddress, setEmailAddress] = useState("");
  const [password, setPassword] = useState("");
  // State to manage password visibility
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const { signIn, isLoaded, setActive } = useSignIn();
  // const { isSignedIn, userId } = useAuth();

  // useLayoutEffect(()=>{
  //   if(isSignedIn){
  //     navigation.replace("Home");
  //   }
  // },[isSignedIn]);

  const onLoginPress = async () => {
    if (!isLoaded) return;

    // Start the sign-in process using the email and password provided
    try {
      const signInAttempt = await signIn.create({
        identifier: emailAddress,
        password,
      });

      // If sign-in process is complete, set the created session as active
      // and redirect the user
      if (signInAttempt.status === "complete") {
        await setActive({ session: signInAttempt.createdSessionId });
        navigation.replace("Home");
      } else {
        // If the status isn't complete, check why. User might need to
        // complete further steps.
        console.error(JSON.stringify(signInAttempt, null, 2));
      }
    } catch (err) {
      console.error(JSON.stringify(err, null, 2));
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />
      <View style={styles.container}>
        {/* Back Button */}
        <TouchableOpacity style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
        </TouchableOpacity>

        {/* Title */}
        <Text style={styles.title}>Login</Text>

        {/* Email Input */}
        <View style={styles.inputContainer}>
          <MaterialCommunityIcons
            name="email-outline"
            size={22}
            color="#9AA0A6"
            style={styles.inputIcon}
          />
          <TextInput
            onChangeText={(text) => setEmailAddress(text)}
            value={emailAddress}
            style={styles.input}
            placeholder="Enter Your Email"
            placeholderTextColor="#9AA0A6"
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        {/* Password Input */}
        <View style={styles.inputContainer}>
          <MaterialCommunityIcons
            name="lock-outline"
            size={22}
            color="#9AA0A6"
            style={styles.inputIcon}
          />
          <TextInput
            onChangeText={(text) => setPassword(text)}
            value={password}
            style={styles.input}
            placeholder="Password"
            placeholderTextColor="#9AA0A6"
            secureTextEntry={!isPasswordVisible} // Toggle visibility
          />
          <TouchableOpacity
            onPress={() => setIsPasswordVisible(!isPasswordVisible)}
            style={styles.eyeIconContainer}
          >
            <Feather
              name={isPasswordVisible ? "eye" : "eye-off"}
              size={22}
              color="#9AA0A6"
            />
          </TouchableOpacity>
        </View>

        {/* Forget Password Link */}
        <TouchableOpacity style={styles.forgotPasswordContainer}>
          <Text style={styles.forgotPasswordText}>Forget Password?</Text>
        </TouchableOpacity>

        {/* Login Button */}
        <TouchableOpacity
          onPress={onLoginPress}
          style={styles.loginButton}
        >
          <Text style={styles.loginButtonText}>Login</Text>
        </TouchableOpacity>

        {/* Sign Up Link */}
        <View style={styles.signupContainer}>
          <Text style={styles.signupText}>Create New Account? </Text>
          <TouchableOpacity>
            <Text
              onPress={() => navigation.navigate("SignUp")}
              style={styles.signupLink}
            >
              Sign up
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

// Stylesheet for the component
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#202124", // Dark background for the whole screen
  },
  container: {
    flex: 1,
    paddingHorizontal: 24, // Main padding for content
  },
  backButton: {
    position: "absolute",
    top: 20, // Position from the top of the container
    left: 20, // Position from the left of the container
    backgroundColor: "#303134", // Button background
    width: 44,
    height: 44,
    borderRadius: 22, // Make it circular
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    marginTop: 100,
    fontSize: 45,
    fontWeight: "bold",
    color: "#FFFFFF", // White text
    marginBottom: 30, // Space below the title
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#303134", // Dark grey for input background
    borderRadius: 14,
    paddingHorizontal: 16,
    marginVertical: 10,
    height: 56, // Fixed height for inputs
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    color: "#FFFFFF", // White text color when typing
    fontSize: 16,
  },
  eyeIconContainer: {
    padding: 6, // Makes the touch target larger
  },
  forgotPasswordContainer: {
    alignItems: "flex-end", // Align text to the right
    marginVertical: 10,
  },
  forgotPasswordText: {
    color: "#BDC1C6", // Light grey text
    fontSize: 14,
  },
  loginButton: {
    backgroundColor: "#3C4043", // Medium grey for button
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
    marginVertical: 15,
  },
  loginButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  signupContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginVertical: 10,
  },
  signupText: {
    color: "#BDC1C6", // Light grey text
    fontSize: 14,
  },
  signupLink: {
    color: "#FFFFFF", // White text
    fontSize: 14,
    fontWeight: "bold",
  },
  continueText: {
    color: "#BDC1C6",
    textAlign: "center",
    marginVertical: 30, // More space around this separator
    fontSize: 14,
  },
  socialContainer: {
    flexDirection: "row",
    justifyContent: "space-between", // Space buttons evenly
  },
  socialButton: {
    flex: 1, // Each button takes half the space
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
  },
  googleButton: {
    backgroundColor: "#A5423D", // Muted red
    marginRight: 8, // Space between buttons
  },
  facebookButton: {
    backgroundColor: "#4A6EA9", // Muted blue
    marginLeft: 8, // Space between buttons
  },
  socialButtonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 14,
  },
});

export default LoginPage;
