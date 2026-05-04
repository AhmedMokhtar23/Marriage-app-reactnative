import { BackHandler, Image, StyleSheet, Text } from "react-native";
import BaseScreen from "./AbstractScreens/BaseScreen";
import { useFonts } from "expo-font";
import React, { useEffect, useState } from "react";
import LottieView from "lottie-react-native";
import {
  VerifyAuth,
  LoadEnums,
  LoadPreferences,
  LoadTranslations,
} from "../controllers/splash";
import { CommonActions, useNavigation } from "@react-navigation/native";
import { StylesTemplates } from "../models/Styles";
import Lang from "../Languages/languages";
import { HomeScreenNavigationProp } from "../App";
import Message from "./Components/Message";
import { Globals } from "../models/Globals";

export default function SplashScreen() {
  const [fontsLoaded] = useFonts({
    Messiri: require("../assets/fonts/messiri.ttf"),
  });

  const navigation = useNavigation<HomeScreenNavigationProp>();

  const [message, setMessage] = useState<string | null>(null);

  const LoadData = () => {
    LoadPreferences(
      () => {
        LoadEnums(
          () => {
            LoadTranslations(
              () => {
                VerifyAuth(
                  () => {
                    console.log(Globals.AuthData);
                    if (Globals.AuthData?.user.details) {
                      navigation.dispatch(
                        CommonActions.reset({
                          index: 0,
                          routes: [{ name: "Home" }],
                        })
                      );
                    } else {
                      navigation.dispatch(
                        CommonActions.reset({
                          index: 0,
                          routes: [{ name: "Profile" }],
                        })
                      );
                    }
                  },
                  () => {
                    navigation.replace("Login");
                  }
                );
              },
              (message) => {
                setMessage(message);
              }
            );
          },
          (message) => {
            setMessage(message);
          }
        );
      },
      (message) => {
        setMessage(message);
      }
    );
  };

  useEffect(LoadData, []);

  return (
    <BaseScreen
      style={style.splash}
      Message={
        message ? (
          <Message message={message} onClose={() => setMessage(null)} />
        ) : null
      }
    >
      <Image source={require("../assets/images/logo.png")} style={style.logo} />
      <Text style={style.app_name}>وداد</Text>
      <Text style={style.slogan}>{Lang("slogan")}</Text>
      <LottieView
        source={require("../assets/animations/loader.json")}
        autoPlay
        loop
        style={style.lottie}
      />
    </BaseScreen>
  );
}

const style = StyleSheet.create({
  splash: {
    alignItems: "center",
    justifyContent: "center",
  },
  logo: {
    width: 200,
    height: 200,
    objectFit: "contain",
  },
  app_name: {
    ...StylesTemplates.Text,
    fontSize: 50,
    width: "100%",
    textAlign: "center",
  },
  slogan: {
    ...StylesTemplates.Text,
    fontSize: 20,
  },
  lottie: {
    width: 300,
    height: 100,
    position: "relative",
  },
});
