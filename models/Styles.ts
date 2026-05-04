import { Globals } from "./Globals";
import { Language } from "./Types";

export const AppColors: ColorDefaults = {
  Primary: "#026789",
  Secondary: "#12AEC0",
  Error: "#8b0000ff",
  Text: "#034A72",
  Light: "#BBEED2",
  Dialoge: "#00000079",
};

export interface ColorDefaults {
  Primary: string;
  Secondary: string;
  Text: string;
  Error: string;
  Light: string;
  Dialoge: string;
}

export const StylesTemplates = {
  Text: {
    fontFamily: "Messiri",
    Color: AppColors.Text,
  },
  Btn: {
    Base: {
      paddingLeft: 30,
      paddingRight: 30,
      paddingBottom: 5,
      paddingTop: 5,
      borderRadius: 5,
    },
    Primary: {
      backgroundColor: AppColors.Primary,
      color: "white",
    },
    Secondary: {
      backgroundColor: AppColors.Secondary,
      color: "white",
    },
    Danger: {
      backgroundColor: AppColors.Error,
      color: "white",
    },
    Light: {
      backgroundColor: AppColors.Light,
      color: AppColors.Text,
      borderColor: AppColors.Primary,
      borderWidth: 1,
    },
  },
  forms: {
    form: {
      padding: 10,
      display: "flex",
      flexDirection: "column",
      rowGap: 10,
    },
    container: {
      rowGap: 3,
      width: "100%",
    },
    label: {
      fontWeight: 600,
    },
    input: {
      padding: 5,
      borderWidth: 1,
      borderColor: AppColors.Light,
      borderRadius: 5,
      width: "100%",
      backgroundColor:'white'
    },
  },
} as const;
