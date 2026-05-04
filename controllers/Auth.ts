import axios, { AxiosResponse } from "axios";
import { API } from "../models/Api";
import { Globals } from "../models/Globals";
import * as SecureStore from "expo-secure-store";

export function Register(
  email: string,
  password: string,
  on_success: () => void,
  on_fail: (message: string) => void
) {
  axios
    .post(
      API.auth.register,
      {
        email: email,
        password: password,
      },
      { timeout: 5000 }
    )
    .then((response: AxiosResponse) => {
      if (response.data.code == "success") {
        Globals.AuthData = response.data.data;
        SecureStore.setItem("auth", JSON.stringify(Globals.AuthData));
        on_success();
      } else {
        on_fail(response.data.code);
      }
    })
    .catch((error) => {
      on_fail("network_error");
    });
}

export function Login(
  email: string,
  password: string,
  on_success: () => void,
  on_fail: (message: string) => void
) {
  axios
    .post(
      API.auth.login,
      {
        email: email,
        password: password,
      },
      { timeout: 5000 }
    )
    .then((response: AxiosResponse) => {
      if (response.data.code == "success") {
        Globals.AuthData = response.data.data;
        SecureStore.setItem("auth", JSON.stringify(Globals.AuthData));
        on_success();
      } else {
        on_fail(response.data.code);
      }
    })
    .catch((error) => {
      on_fail("network_error");
    });
}
