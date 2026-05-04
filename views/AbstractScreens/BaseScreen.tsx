import React, { useEffect, useState } from "react";
import { ReactNode } from "react";
import {
  StyleSheet,
  View,
  Image,
  StyleProp,
  Dimensions,
  Text,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
} from "react-native";
import { AppColors, StylesTemplates } from "../../models/Styles";

export default function BaseScreen(props: BaseScreenProps) {
  const [keyboardVisible, setKeyboardVisible] = useState(false);

  useEffect(() => {
    const show = Keyboard.addListener("keyboardDidShow", () =>
      setKeyboardVisible(true)
    );
    const hide = Keyboard.addListener("keyboardDidHide", () =>
      setKeyboardVisible(false)
    );

    return () => {
      show.remove();
      hide.remove();
    };
  }, []);
  return (
    <KeyboardAvoidingView
      style={keyboardVisible ? {} : { minHeight: "100%" }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 60 : 0}
    >
      <View style={style.frame}>
        <View style={style.head_space}></View>
        {props.title ? (
          <View style={style.page_title}>
            <Text style={style.page_title_text}>{props.title}</Text>
          </View>
        ) : null}
        <View style={StyleSheet.flatten([style.screen, props.style])}>
          <Image
            source={require("../../assets/images/app_bg.png")}
            style={style.bg}
          />
          {props.dim ? <View style={style.dim}></View> : null}
          {props.children}
        </View>
        {props.Loading}
        {props.Message}
      </View>
    </KeyboardAvoidingView>
  );
}

const style = StyleSheet.create({
  frame: {
    flexDirection: "column",
    alignItems: "stretch",
    height: "100%",
    width: "100%",
  },
  head_space: {
    height: 40,
  },
  page_title: {
    width: "100%",
    height: 50,
    backgroundColor: AppColors.Primary,
    alignItems: "center",
    justifyContent: "center",
  },
  page_title_text: {
    color: AppColors.Light,
    fontWeight: 600,
    fontSize: 20,
    ...StylesTemplates.Text,
  },
  screen: {
    flex: 1,
    width: "100%",
    display: "flex",
    flexDirection: "column",
    alignItems: "stretch",
    justifyContent: "flex-start",
    rowGap: 20,
  },
  bg: {
    width: "100%",
    height: "100%",
    objectFit: "fill",
    position: "absolute",
  },
  dim: {
    position: "absolute",
    width: "100%",
    height: "100%",
    backgroundColor: "#ffffffc2",
  },
});

export interface BaseScreenProps {
  children?: ReactNode;
  style?: StyleProp<any>;
  title?: String;
  Loading?: ReactNode | null;
  Message?: ReactNode | null;
  dim?: boolean;
}
