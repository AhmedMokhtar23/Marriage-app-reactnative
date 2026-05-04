import { API, ApiPost } from "../models/Api";
import { Globals } from "../models/Globals";
import * as SecureStore from "expo-secure-store";
import { Language } from "../models/Types";
import axios, { AxiosResponse } from "axios";
import { I18nManager } from "react-native";

export function LoadPreferences(
  on_success: () => void,
  on_fail: (message: string) => void
) {
  const preferences = SecureStore.getItem("preferences");
  if (preferences) {
    Globals.Preferences = JSON.parse(preferences);
  } else {
    Globals.Preferences = {
      language: Language.arabic,
    };
  }
  if (Globals.Preferences?.language == Language.arabic) {
    I18nManager.forceRTL(true);
  }
  on_success();
}

export function LoadEnums(
  on_success: () => void,
  on_fail: (message: string) => void
) {
  axios
    .get(API.init.enums, { timeout: 5000 })
    .then((response: AxiosResponse) => {
      Globals.Enums = response.data.data;
      on_success();
    })
    .catch((error: Error) => {
      on_fail("network_error");
    });
}

export function LoadTranslations(
  on_success: () => void,
  on_fail: (message: string) => void
) {
  const language = Globals.Preferences
    ? Globals.Preferences.language
    : Language.arabic;
  if (language == Language.english) {
    on_success();
  } else {
    axios
      .get(API.init.translations + "/" + Globals.Preferences?.language, {
        timeout: 5000,
      })
      .then((response: AxiosResponse) => {
        Globals.Translations = response.data.data;
        on_success();
      })
      .catch((error: Error) => {
        on_fail("network_error");
      });
  }
}

export function VerifyAuth(on_success: () => void, on_fail: () => void) {
  const auth = SecureStore.getItem("auth");
  if (auth) {
    Globals.AuthData = JSON.parse(auth);
    ApiPost(API.auth.verify, null, on_success, (message: string) => {
      SecureStore.deleteItemAsync("auth");
      on_fail();
    });
  } else {
    Globals.AuthData = null;
    on_fail();
  }
}
