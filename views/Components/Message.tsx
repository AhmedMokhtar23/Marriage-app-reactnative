import React from "react";
import { StyleSheet, View, Text, Button, Pressable } from "react-native";
import { AppColors, StylesTemplates } from "../../models/Styles";
import Lang from "../../Languages/languages";

export default function Message(props: MessageInterface) {
  return (
    <View style={style.dialoge}>
      <View style={style.window}>
        <Text>{props.message}</Text>
        <View style={style.Actions}>
          {props.onYes ? (
            <Pressable onPress={props.onYes}>
              <Text style={style.BtnYes}>{Lang("yes")}</Text>
            </Pressable>
          ) : null}
          {props.onNo ? (
            <Pressable onPress={props.onNo}>
              <Text style={style.BtnNo}>{Lang("no")}</Text>
            </Pressable>
          ) : null}
          {props.onClose ? (
            <Pressable onPress={props.onClose}>
              <Text style={style.BtnClose}>{Lang("close")}</Text>
            </Pressable>
          ) : null}
          {props.onRetry ? (
            <Pressable onPress={props.onRetry}>
              <Text style={style.BtnRetry}>{Lang("retry")}</Text>
            </Pressable>
          ) : null}
          {props.onExit ? (
            <Pressable onPress={props.onExit}>
              <Text style={style.BtnExit}>{Lang("exit")}</Text>
            </Pressable>
          ) : null}
        </View>
      </View>
    </View>
  );
}

const style = StyleSheet.create({
  dialoge: {
    position: "absolute",
    width: "100%",
    height: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: AppColors.Dialoge,
  },
  window: {
    backgroundColor: "white",
    borderRadius: 5,
    padding: 10,
    width: "70%",
    display: "flex",
    flexDirection: "column",
    rowGap: 15,
    alignItems: "center",
  },
  message: {
    ...StylesTemplates.Text,
  },
  Actions: {
    width: "100%",
    display: "flex",
    flexDirection: "row",
    justifyContent: "flex-end",
    columnGap: 10,
    borderTopWidth: 1,
    paddingTop: 10,
    borderTopColor: AppColors.Light,
  },
  BtnYes: {
    ...StylesTemplates.Btn.Base,
    ...StylesTemplates.Btn.Primary,
  },
  BtnNo: {
    ...StylesTemplates.Btn.Base,
    ...StylesTemplates.Btn.Secondary,
  },
  BtnClose: {
    ...StylesTemplates.Btn.Base,
    ...StylesTemplates.Btn.Secondary,
  },
  BtnExit: {
    ...StylesTemplates.Btn.Base,
    ...StylesTemplates.Btn.Danger,
  },
  BtnRetry: {
    ...StylesTemplates.Btn.Base,
    ...StylesTemplates.Btn.Secondary,
  },
});

export interface MessageInterface {
  message: String;
  onYes?: () => void;
  onNo?: () => void;
  onClose?: () => void;
  onExit?: () => void;
  onRetry?: () => void;
}
