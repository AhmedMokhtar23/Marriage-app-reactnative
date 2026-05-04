import { createStaticNavigation } from "@react-navigation/native";
import { createNativeStackNavigator, NativeStackNavigationProp } from "@react-navigation/native-stack";
import HomeScreen from "./views/Home";
import SplashScreen from "./views/Splash";
import React from "react";
import LoginScreen from "./views/Authentication/Login";
import RegisterScreen from "./views/Authentication/Register";
import ProfileScreen from "./views/Profile";

const RootStack = createNativeStackNavigator({
  initialRouteName: "Splash",
  screenOptions: {
    headerShown: false,
  },
  screens: {
    Splash: SplashScreen,
    Home: HomeScreen,
    Login: LoginScreen,
    Register:RegisterScreen,
    Profile:ProfileScreen,
  },
});

type RootStackParamList = {
  Splash: undefined;
  Home: undefined;
  Login: undefined;
  Profile:undefined;
};

// Define navigation prop type for HomeScreen
export type HomeScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "Home"
>;

const Navigation = createStaticNavigation(RootStack);

export default function App() {
  return <Navigation />;
}
