import React from "react";
import {
  ActivityIndicator,
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  ViewStyle,
} from "react-native";

type AuthButtonProps = {
  title: string;
  isLoading?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  onPress: () => void;
};

const AuthButton: React.FC<AuthButtonProps> = ({
  title,
  isLoading = false,
  containerStyle,
  textStyle,
  onPress,
}) => {
  //example of a fragment container, less elements in our tree
  return (
    <>
      {isLoading ? (
        <ActivityIndicator style={{ marginTop: "10%" }} size={"large"} />
      ) : (
        <TouchableOpacity
          onPress={onPress}
          style={[styles.button, containerStyle]}
        >
          <Text style={[styles.buttonText, textStyle]}>{title}</Text>
        </TouchableOpacity>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  button: {
    marginTop: 16,
    alignItems: "center",
    borderWidth: 1,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 5,
    alignSelf: "center",
  },
  buttonText: {
    fontSize: 16,
  },
});

export default AuthButton;
