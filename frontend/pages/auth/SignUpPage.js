import React, { useState, useRef } from "react";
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
import { useSignUp } from "@clerk/clerk-expo";
import OtpInput from "../../components/OtpInput";

// Main component for the Login Screen
const SignUpPage = ({ navigation }) => {
  const { isLoaded, signUp, setActive } = useSignUp();
  const [userDetails, setUserDetails] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [pendingVerification, setPendingVerification] = useState(false);
  const [code, setCode] = useState("");
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const onSignUpPress = async () => {
    if (!isLoaded) return;

    // Start sign-up process using email and password provided
    try {
      await signUp.create({
        emailAddress: userDetails.email,
        password: userDetails.password,
      });

      // Send user an email with verification code
      await signUp.prepareEmailAddressVerification({ strategy: "email_code" });

      // Set 'pendingVerification' to true to display second form
      // and capture OTP code
      setPendingVerification(true);
    } catch (err) {
      console.error(JSON.stringify(err, null, 2));
    }
  };

  const onVerifyPress = async () => {
    if (!isLoaded) return;

    // The 'code' state is already being updated by the OTP handler
    try {
      // Use the code the user provided to attempt verification
      const signUpAttempt = await signUp.attemptEmailAddressVerification({
        code, // Use the combined 'code' string
      });

      // If verification was completed, set the session to active
      // and redirect the user
      if (signUpAttempt.status === "complete") {
        await setActive({ session: signUpAttempt.createdSessionId });
        navigation.navigate("Home"); // Assuming 'router' is available in your context
      } else {
        // If the status is not complete, check why. User may need to
        // complete further steps.
        console.error(JSON.stringify(signUpAttempt, null, 2));
      }
    } catch (err) {
      // See https://clerk.com/docs/custom-flows/error-handling
      // for more info on error handling
      console.error(JSON.stringify(err, null, 2));
    }
  };

  // --- Verification Screen ---
  if (pendingVerification) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="light-content" />
        <View style={styles.container}>
          <Text style={styles.title}>Verify Email</Text>
          <Text style={styles.subtitle}>
            Enter the 6-digit code sent to {userDetails.email}
          </Text>

          {/* Reusable OTP Component */}
          <OtpInput length={6} onChangeCode={setCode} />

          {/* Verify Button */}
          <TouchableOpacity onPress={onVerifyPress} style={styles.loginButton}>
            <Text style={styles.loginButtonText}>Verify & Sign Up</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }
  // --- Sign Up Screen ---
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />
      <View style={styles.container}>
        {/* Back Button */}
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
        </TouchableOpacity>

        {/* Title */}
        <Text style={styles.title}>Sign Up</Text>

        <View style={styles.inputContainer}>
          <MaterialCommunityIcons
            name="account-outline"
            size={22}
            color="#9AA0A6"
            style={styles.inputIcon}
          />
          <TextInput
            onChangeText={(text) =>
              setUserDetails({ ...userDetails, name: text })
            }
            value={userDetails.name}
            style={styles.input}
            placeholder="Enter Your name"
            placeholderTextColor="#9AA0A6"
            keyboardType="default"
            autoCapitalize="words"
          />
        </View>

        {/* Email Input */}
        <View style={styles.inputContainer}>
          <MaterialCommunityIcons
            name="email-outline"
            size={22}
            color="#9AA0A6"
            style={styles.inputIcon}
          />
          <TextInput
            onChangeText={(text) =>
              setUserDetails({ ...userDetails, email: text })
            }
            value={userDetails.email}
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
            onChangeText={(text) =>
              setUserDetails({ ...userDetails, password: text })
            }
            value={userDetails.password}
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

        {/* Forget Password Link - Removed for sign-up, as it's less relevant */}
        {/* <TouchableOpacity style={styles.forgotPasswordContainer}>
          <Text style={styles.forgotPasswordText}>Forget Password?</Text>
        </TouchableOpacity>
        */}

        {/* Sign Up Button */}
        <TouchableOpacity onPress={onSignUpPress} style={styles.loginButton}>
          <Text style={styles.loginButtonText}>Sign Up</Text>
        </TouchableOpacity>

        {/* Sign In Link */}
        <View style={styles.signupContainer}>
          <Text style={styles.signupText}>Already have an Account? </Text>
          <TouchableOpacity onPress={() => navigation.navigate("Login")}>
            <Text style={styles.signupLink}>Login</Text>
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
    justifyContent: "flex-start", // Align content to the top
    paddingTop: 60, // Add padding to avoid status bar overlap without back button
  },
  backButton: {
    position: "absolute",
    top: 50, // Position from the top (adjusted for safe area)
    left: 20, // Position from the left of the container
    backgroundColor: "#303134", // Button background
    width: 44,
    height: 44,
    borderRadius: 22, // Make it circular
    justifyContent: "center",
    alignItems: "center",
    zIndex: 10,
  },
  title: {
    marginTop: 40, // Reduced margin top as container has padding
    fontSize: 45,
    fontWeight: "bold",
    color: "#FFFFFF", // White text
    marginBottom: 30, // Space below the title
  },
  // --- New Styles for Verification Screen ---
  subtitle: {
    fontSize: 16,
    color: "#BDC1C6",
    textAlign: "center",
    marginBottom: 40,
    lineHeight: 24,
  },
  otpContainer: {
    flexDirection: "row",
    justifyContent: "space-around", // Evenly space the 4 inputs
    width: "100%", // Use full width
    marginBottom: 40,
  },
  otpInput: {
    backgroundColor: "#303134",
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    borderRadius: 14,
    width: 64, // Fixed width for each box
    height: 64, // Fixed height for each box
    borderWidth: 1,
    borderColor: "#303134", // Default border color
  },
  // --- End of New Styles ---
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
    marginTop: "auto", // Push to bottom
    marginBottom: 30, // Add some bottom margin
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
  // Removed unused styles
});

export default SignUpPage;
