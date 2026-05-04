import { API, ApiPost } from "../models/Api";
import { Globals } from "../models/Globals";
import { ApiCode } from "../models/Types";

export function SubmitProfile(
  data: any,
  on_success: () => void,
  on_fail: (code: string) => void,
) {
  console.log(API.profile);  
  ApiPost(
    API.profile,
    data,
    (data) => {
      if (data.code == ApiCode.Success) {
        if (Globals.AuthData) Globals.AuthData.user.details = data;
        on_success();
      } else {
        on_fail(data.code);
      }
    },
    on_fail,
  );
}
