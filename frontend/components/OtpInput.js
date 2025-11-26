// OtpInput.js
import React, { useState, useRef, useEffect } from "react";
import { View, TextInput, StyleSheet } from "react-native";

const OtpInput = ({ length = 6, onChangeCode }) => {
  const [otp, setOtp] = useState(Array(length).fill(""));
  const refs = Array.from({ length }, () => useRef(null));

  const handleOtpChange = (text, index) => {
    const newDigit = text.replace(/[^0-9]/g, "");

    // Handle paste (if user pastes a full code)
    if (newDigit.length > 1) {
      const pastedCode = newDigit.slice(0, length);
      const newOtp = pastedCode.split("");
      while (newOtp.length < length) newOtp.push("");
      setOtp(newOtp);
      onChangeCode(newOtp.join(""));
      if (pastedCode.length === length) {
        refs[length - 1].current.focus();
      } else {
        refs[pastedCode.length].current.focus();
      }
      return;
    }

    const newOtp = [...otp];
    newOtp[index] = newDigit;
    setOtp(newOtp);
    onChangeCode(newOtp.join(""));

    // Move focus forward
    if (newDigit && index < length - 1) {
      refs[index + 1].current.focus();
    }
  };

  const handleOtpKeyPress = (e, index) => {
    if (e.nativeEvent.key === "Backspace") {
      if (otp[index] === "") {
        if (index > 0) refs[index - 1].current.focus();
      } else {
        const newOtp = [...otp];
        newOtp[index] = "";
        setOtp(newOtp);
        onChangeCode(newOtp.join(""));
      }
    }
  };

  // Expose code updates
  useEffect(() => {
    onChangeCode(otp.join(""));
  }, [otp]);

  return (
    <View style={styles.otpContainer}>
      {otp.map((digit, index) => (
        <TextInput
          key={index}
          ref={refs[index]}
          style={styles.otpInput}
          keyboardType="number-pad"
          maxLength={1}
          onChangeText={(text) => handleOtpChange(text, index)}
          onKeyPress={(e) => handleOtpKeyPress(e, index)}
          value={digit}
          autoFocus={index === 0}
          selectTextOnFocus
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  otpContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "100%",
    marginBottom: 40,
  },
  otpInput: {
    backgroundColor: "#303134",
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    borderRadius: 14,
    width: 54,
    height: 64,
    borderWidth: 1,
    borderColor: "#303134",
  },
});

export default OtpInput;
