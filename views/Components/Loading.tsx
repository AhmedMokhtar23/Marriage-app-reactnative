import React from "react";
import { StyleSheet, View, Text, Button, Pressable } from "react-native";
import { AppColors, StylesTemplates } from "../../models/Styles";
import Lang from "../../Languages/languages";
import LottieView from "lottie-react-native";

export default function Loading(props: LoadingProp) {
  return (
    <View style={style.dialoge}>
      <View style={style.window}>
        <Text>{props.message}</Text>
        <LottieView
          source={require("../../assets/animations/loader.json")}
          autoPlay
          loop
          style={style.lottie}
        />
      </View>
    </View>
  );
}

const style = StyleSheet.create({
  dialoge: {
    position: "absolute",
    width: "100%",
    height: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: AppColors.Dialoge,
  },
  window: {
    backgroundColor: "white",
    borderRadius: 5,
    padding: 10,
    width: "70%",
    display: "flex",
    flexDirection: "row",
    columnGap: 15,
    alignItems: "center",
    justifyContent:'center'
  },
  message: {
    ...StylesTemplates.Text,
  },
  lottie: {
    width: 100,
    height: 50,
    position: "relative",
  },
});

export interface LoadingProp {
  message: String;
}
