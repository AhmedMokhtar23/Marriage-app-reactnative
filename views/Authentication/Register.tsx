import React from "react";
import { useState } from "react";
import { StyleSheet, TextInput, View, Text, Pressable } from "react-native";
import { StylesTemplates } from "../../models/Styles";
import Lang from "../../Languages/languages";
import { CommonActions, useNavigation } from "@react-navigation/native";
import { HomeScreenNavigationProp } from "../../App";
import BaseScreen from "../AbstractScreens/BaseScreen";
import Loading from "../Components/Loading";
import { Register } from "../../controllers/Auth";
import Message from "../Components/Message";
import { Globals } from "../../models/Globals";

export default function RegisterScreen() {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [repeatpassword, setRepeatPassword] = useState<string>("");

  const navigation = useNavigation<HomeScreenNavigationProp>();

  const [loading, setLoading] = useState<string | null>(null);

  const [message, setMessage] = useState<string | null>(null);

  const register = () => {
    if (!email) {
      setMessage("email_required");
      return;
    }
    if (!password) {
      setMessage("password_required");
      return;
    }
    if (password != repeatpassword) {
      setMessage("password_mismatch");
      return;
    }
    setLoading(Lang("registering"));
    Register(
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
      (message: string) => {
        setLoading(null);
        setMessage(Lang(message));
      }
    );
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
        <View style={styles.container}>
          <Text style={styles.label}>{Lang("repeatpassword")}</Text>
          <TextInput
            style={styles.input}
            value={repeatpassword}
            onChangeText={setRepeatPassword}
            secureTextEntry
          />
        </View>
        <View style={styles.actions}>
          <Pressable onPress={register}>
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
    columnGap: 10,
  },
  login: {
    ...StylesTemplates.Btn.Base,
    ...StylesTemplates.Btn.Primary,
  },
  register: {
    ...StylesTemplates.Btn.Base,
    ...StylesTemplates.Btn.Secondary,
    marginTop: 30,
  },
});
