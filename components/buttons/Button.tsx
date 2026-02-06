import React from "react";
import { Pressable, StyleSheet, Text, TextStyle, ViewStyle } from "react-native";
import { colors, defaultFormBase } from "../styles/styles";

interface ButtonComponentProps {
    label: string;
    textStyle?: TextStyle;
    style?: ViewStyle;
    press: () => void;

}
const ButtonComponent = ({ press, label = '', textStyle = {}, style = {} }: ButtonComponentProps) => {
    return (
        <Pressable style={[styles.defaultButton, style, style]} onPress={press}>
            <Text style={[styles.defaultButtonText, textStyle]}>{label}</Text>
        </Pressable>
    )
}

export const Button = React.memo(ButtonComponent);

const styles = StyleSheet.create({
    defaultButton: {
        ...defaultFormBase,
        backgroundColor: colors.blue,
    },
    defaultButtonText: {
        ...defaultFormBase,
        textAlign: 'center',
        color: 'white',
        fontWeight: 'bold'
    }
});