import { useNavigation } from "@react-navigation/native";
import React, { useState } from "react";
import { Text } from "react-native";
import BaseScreen from "./AbstractScreens/BaseScreen";
import { HomeScreenNavigationProp } from "../App";
import Loading from "./Components/Loading";
import Message from "./Components/Message";

export default function HomeScreen() {
  const navigation = useNavigation<HomeScreenNavigationProp>();
  const [loading, setLoading] = useState<string | null>(null);

  const [message, setMessage] = useState<string | null>(null);
  return (
    <BaseScreen
      Loading={loading ? <Loading message={loading} /> : null}
      Message={
        message ? (
          <Message message={message} onClose={() => setMessage(null)} />
        ) : null
      }
    >
      <Text>Home</Text>
    </BaseScreen>
  );
}
