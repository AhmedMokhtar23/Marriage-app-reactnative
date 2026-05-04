import axios, { AxiosResponse } from "axios";
import { Globals } from "./Globals";
import { ApiCode } from "./Types";

const base = "http://192.168.1.13/api/";

export const API = {
  init: {
    enums: base + "init/enums",
    translations: base + "init/translations",
  },
  auth: {
    verify: base + "auth/verify",
    register: base + "auth/register",
    login: base + "auth/login",
  },
  profile: base + "profile/save_profile",
};

export function ApiPost(
  url: string,
  body: any | null,
  on_success: (data: any) => void,
  on_fail: (code: string) => void,
) {
  axios
    .post(url, body ? JSON.stringify(body) : "", {
      headers: {
        "Content-Type": "application/json",
        Authorization:
          Globals.AuthData?.user_id + "|" + Globals.AuthData?.token,
      },
    })
    .then((response: AxiosResponse) => {
      if (response.data.code == ApiCode.Success) {
        on_success(response.data.data);
      } else {
        console.log(response.data);
        console.log(body);
        on_fail(response.data.code);
      }
    })
    .catch((error: Error) => {
      on_fail("netword_error");
      console.log("API POST ERROR: ", error);
    });
}

export function ApiGet(
  url: string,
  query: Record<string, string>,
  on_success: (data: any) => void,
  on_fail: (code: string) => void,
) {
  const Url = new URL(url);
  Object.keys(query).forEach((param) =>
    Url.searchParams.append(param, query[param]),
  );
  axios
    .get(Url.href, {
      headers: {
        "Content-Type": "application/json",
        Authorization:
          Globals.AuthData?.user_id + "|" + Globals.AuthData?.token,
      },
    })
    .then((response: AxiosResponse) => {
      if (response.data.code == ApiCode.Success) {
        on_success(response.data.data);
      } else {
        on_fail(response.data.code);
      }
    })
    .catch((error: Error) => {
      on_fail("network_error");
    });
}
