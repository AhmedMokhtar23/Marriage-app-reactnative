import React from "react";
import { useState } from "react";
import { StyleSheet, TextInput, View, Text, Pressable } from "react-native";
import { StylesTemplates } from "../../models/Styles";
import Lang from "../../Languages/languages";
import { CommonActions, useNavigation } from "@react-navigation/native";
import { HomeScreenNavigationProp } from "../../App";
import BaseScreen from "../AbstractScreens/BaseScreen";
import Loading from "../Components/Loading";
import Message from "../Components/Message";
import { Login } from "../../controllers/Auth";
import { Globals } from "../../models/Globals";

export default function LoginScreen() {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const navigation = useNavigation<HomeScreenNavigationProp>();

  const [loading, setLoading] = useState<string | null>(null);

  const [message, setMessage] = useState<string | null>(null);

  const login = () => {
    if (email && password) {
      setLoading(Lang("loging"));
      Login(
        email,
        password,
        () => {
          setLoading(null);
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
        (message) => {
          setLoading(null);
          setMessage(Lang(message));
        }
      );
    }
  };
  return (
    <BaseScreen
      style={styles.screen}
      Loading={loading ? <Loading message={loading} /> : null}
      Message={
        message ? (
          <Message message={message} onClose={() => setMessage(null)} />
        ) : null
      }
    >
      <View style={styles.form}>
        <View style={styles.container}>
          <Text style={styles.label}>{Lang("email")}</Text>
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
          />
        </View>
        <View style={styles.container}>
          <Text style={styles.label}>{Lang("password")}</Text>
          <TextInput
            style={styles.input}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
        </View>
        <View style={styles.actions}>
          <Pressable onPress={login}>
            <Text style={styles.login}>{Lang("login")}</Text>
          </Pressable>
          <Pressable onPress={() => navigation.navigate("Register")}>
            <Text style={styles.register}>{Lang("register")}</Text>
          </Pressable>
        </View>
      </View>
    </BaseScreen>
  );
}

const styles = StyleSheet.create({
  screen: {
    alignItems: "center",
    justifyContent: "center",
  },
  form: {
    ...StylesTemplates.forms.form,
    width: "80%",
  },
  container: {
    ...StylesTemplates.forms.container,
  },
  label: {
    ...StylesTemplates.Text,
    ...StylesTemplates.forms.label,
  },
  input: {
    ...StylesTemplates.Text,
    ...StylesTemplates.forms.input,
  },
  actions: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
  login: {
    ...StylesTemplates.Btn.Base,
    ...StylesTemplates.Btn.Primary,
  },
  register: {
    ...StylesTemplates.Btn.Base,
    ...StylesTemplates.Btn.Secondary,
  },
});
