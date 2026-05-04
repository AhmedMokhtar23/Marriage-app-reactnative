import React, { useEffect, useState } from "react";
import {
  Dimensions,
  I18nManager,
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { AppColors, StylesTemplates } from "../../models/Styles";
import Lang from "../../Languages/languages";

export default function Select2(props: Select2Props) {
  const [show, setShow] = useState<boolean>(false);

  const [search,setSearch] = useState<string>('');
  return (
    <View>
      <Pressable onPress={() => setShow(true)}>
        <Text style={style.select}>{props.selected}</Text>
        <Image
          source={require("../../assets/images/down.png")}
          style={style.arrow}
        />
      </Pressable>
      <Modal transparent={true} visible={show} animationType="none">
        <Pressable
          style={style.close}
          onPress={() => setShow(false)}
        ></Pressable>
        <View style={style.dialoge}>
          <TextInput style={style.input} placeholder={Lang("search")} value={search} onChangeText={(text : string) => setSearch(text)} />
          <ScrollView>
            <View style={style.options}>
              {props.options.filter((option) => option.label.toLowerCase().includes(search.toLowerCase())).map((op) => (
                <Pressable
                  onPress={() => {
                    setShow(false);
                    props.onSelect(op.value);
                  }}
                >
                  <Text style={op.selected ? [style.option, style.selected] : style.option}>{op.label}</Text>
                </Pressable>
              ))}
            </View>
          </ScrollView>
        </View>
      </Modal>
    </View>
  );
}

const style = StyleSheet.create({
  select: {
    ...StylesTemplates.Text,
    borderWidth: 1,
    borderRadius: 5,
    borderColor:AppColors.Light,
    padding: 5,
    backgroundColor: "white",
  },
  dialoge: {
    position: "absolute",
    bottom: 0,
    maxHeight: "50%",
    width: Dimensions.get("window").width - 20,
    flexDirection: "column",
    backgroundColor: "white",
    padding: 10,
    borderRadius: 10,
    margin: 10,
  },
  options: {
    flexDirection: "column",
    gap: 0,
  },
  scroll: {
    flex: 1,
  },
  option: {
    ...StylesTemplates.Text,
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: AppColors.Light,
  },
  selected: {
    backgroundColor: AppColors.Secondary,
    color: "white",
  },
  input: {
    ...StylesTemplates.Text,
    ...StylesTemplates.forms.input,
  },
  close: {
    position: "absolute",
    top: 0,
    height: "100%",
    width: "100%",
    backgroundColor: "#00000081",
  },
  arrow: {
    width: 15,
    height: '100%',
    position: "absolute",
    objectFit: "contain",
    ...(I18nManager.isRTL ? { left: 5 } : { right: 5 }),
  },
});

export interface Select2Props {
  options: Option[];
  onSelect: (option: any) => void;
  selected: string;
}

export interface Option {
  value: any;
  label: string;
  selected: boolean
}
