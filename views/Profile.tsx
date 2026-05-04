// Navigation and Core Imports
import { useNavigation } from "@react-navigation/native";
import BaseScreen from "./AbstractScreens/BaseScreen";
import { HomeScreenNavigationProp } from "../App";
import React, { useState } from "react";

// React Native UI Components
import {
  Dimensions,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

// Custom Components
import Message from "./Components/Message";
import Loading from "./Components/Loading";
import Select2, { Option } from "./Components/Select2";

// Localization and Styling
import Lang, { trans } from "../Languages/languages";
import { AppColors, StylesTemplates } from "../models/Styles";

// Data Models and Utilities
import { Globals } from "../models/Globals";
import { Location, Profession, State } from "../models/Types";
import { FormateEnum } from "../models/Helpers";
import Slider from "@react-native-community/slider";
import { API, ApiPost } from "../models/Api";
import { SubmitProfile } from "../controllers/Profile";

/**
 * ProfileScreen Component
 * Displays and manages user profile information including:
 * - Location, Nationality, and State selection
 * - Personal attributes (gender, hair type, housing, etc.)
 * - Physical characteristics (height, weight, eye color, etc.)
 * - User and partner descriptions
 */
export default function ProfileScreen() {
  // Navigation setup
  const navigation = useNavigation<HomeScreenNavigationProp>();

  // UI State Management
  const [loading, setLoading] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  // Location and Nationality State
  const [country, setCountry] = useState<Location | null>(
    Globals.AuthData?.user.details?.location ?? null,
  );
  const [nationality, setNationality] = useState<Location | null>(
    Globals.AuthData?.user.details?.nationality ?? null,
  );
  const [state, setState] = useState<State | null>(
    Globals.AuthData?.user.details?.state ?? null,
  );

  const [income, setIncome] = useState<string | null>(
    Globals.AuthData?.user.details?.income ?? null,
  );

  // Personal Attributes State
  const [gender, setGender] = useState<string | null>(
    Globals.AuthData?.user.details?.gender ?? null,
  );
  const [hairtype, setHairtype] = useState<string | null>(
    Globals.AuthData?.user.details?.hairtype ?? null,
  );
  const [housing, setHousing] = useState<string | null>(
    Globals.AuthData?.user.details?.housing ?? null,
  );
  const [housing_state, setHousing_state] = useState<string | null>(
    Globals.AuthData?.user.details?.housing_state ?? null,
  );
  const [hijab, setHijab] = useState<string | null>(
    Globals.AuthData?.user.details?.hijab ?? null,
  );

  // Physical Characteristics State
  const [eyecolor, setEyecolor] = useState<string | null>(
    Globals.AuthData?.user.details?.eyecolor ?? null,
  );
  const [skincolor, setSkincolor] = useState<string | null>(
    Globals.AuthData?.user.details?.skincolor ?? null,
  );
  const [haircolor, setHaircolor] = useState<string | null>(
    Globals.AuthData?.user.details?.haircolor ?? null,
  );

  // Physical Measurements State
  const [height, setHeight] = useState<number>(
    Globals.AuthData?.user.details?.height ?? 60,
  );
  const [weight, setWeight] = useState<number>(
    Globals.AuthData?.user.details?.weight ?? 40,
  );

  const [age, setAge] = useState<number>(
    Globals.AuthData?.user.details?.age ?? 25,
  );

  // Professional and Personal Descriptions State
  const [profession, setProfession] = useState<Profession | null>(
    Globals.AuthData?.user.details?.weight ?? null,
  );
  const [description, setDescription] = useState<string>(
    Globals.AuthData?.user.details?.description ?? "",
  );
  const [partner_description, setPartnet_description] = useState<string>(
    Globals.AuthData?.user.details?.weight ?? "",
  );

  /**
   * Submits the profile form
   * Validates all required fields before submission
   */
  const Submit = () => {
    if (Validate()) {
      setLoading(Lang("submiting_profile"));
      SubmitProfile(
        {
          country: country?.id ?? null,
          state: state?.id ?? null,
          nationality: nationality?.id ?? null,
          profession: profession?.id ?? null,
          income: income,
          age: age,
          height: height,
          weight: weight,
          gender: gender,
          hair_type: hairtype,
          housing: housing,
          housing_state: housing_state,
          hijab: hijab,
          eye_colour: eyecolor,
          skin_colour: skincolor,
          hair_colour: haircolor,
          self_description: description,
          partner_description: partner_description,
        },
        () => {
          setLoading(null);
          navigation.navigate("Home");
        },
        (code: string) => {
          setLoading(null);
          setMessage(Lang(code));
        },
      );
    }
  };

  /**
   * Validates all required profile fields
   * Returns false and sets error message if any field is invalid
   * @returns {boolean} True if all fields are valid, false otherwise
   */
  const Validate = () => {
    // Validate country selection
    if (!country) {
      setMessage(Lang("country_required"));
      return false;
    }
    // Validate state selection
    if (!state) {
      setMessage(Lang("state_required"));
      return false;
    }
    // Validate nationality selection
    if (!nationality) {
      setMessage(Lang("nationality_required"));
      return false;
    }
    // Validate profession selection
    if (!profession) {
      setMessage(Lang("profession_required"));
      return false;
    }
    // Validate income selection
    if (!income) {
      setMessage(Lang("income_required"));
      return false;
    }
    // Validate gender selection
    if (!gender) {
      setMessage(Lang("gender_required"));
      return false;
    }
    // Validate age selection
    if (!age || age < 18) {
      setMessage(Lang("age_required"));
      return false;
    }
    // Validate hair type selection
    if (!hairtype) {
      setMessage(Lang("hairtype_required"));
      return false;
    }
    // Validate housing selection
    if (!housing) {
      setMessage(Lang("housing_required"));
      return false;
    }
    // Validate housing state selection
    if (!housing_state) {
      setMessage(Lang("housing_state_required"));
      return false;
    }
    // Validate eye color selection
    if (!eyecolor) {
      setMessage(Lang("eyecolor_required"));
      return false;
    }
    // Validate skin color selection
    if (!skincolor) {
      setMessage(Lang("skincolor_required"));
      return false;
    }
    // Validate hair color selection
    if (!haircolor) {
      setMessage(Lang("haircolor_required"));
      return false;
    }
    // Validate user description
    if (!description || description.trim() === "") {
      setMessage(Lang("description_required"));
      return false;
    }
    // Validate partner description
    if (!partner_description || partner_description.trim() === "") {
      setMessage(Lang("partner_description_required"));
      return false;
    }
    return true;
  };

  return (
    <BaseScreen
      dim={true}
      title={Lang("profile")}
      Loading={loading ? <Loading message={loading} /> : null}
      Message={
        message ? (
          <Message message={message} onClose={() => setMessage(null)} />
        ) : null
      }
    >
      {/* Scrollable form container */}
      <ScrollView>
        <View style={style.form}>
          {/* Country Selection */}
          <View style={style.group}>
            <Text style={style.label}>{Lang("country")}</Text>
            <Select2
              onSelect={(option: Location) => {
                setCountry(option);
                setState(null); // Reset state when country changes
              }}
              selected={
                country ? trans("country_" + country.id, country.name) : ""
              }
              options={
                Globals.Enums?.locations.map((country_option) => {
                  return {
                    value: country_option,
                    label: trans(
                      "country_" + country_option.id,
                      country_option.name,
                    ),
                    selected:
                      country && country_option.id == country.id ? true : false,
                  };
                }) ?? []
              }
            />
          </View>

          {/* State/Region Selection */}
          <View style={style.group}>
            <Text style={style.label}>{Lang("state")}</Text>
            <Select2
              onSelect={(option: State) => setState(option)}
              selected={state ? trans("state_" + state.id, state.name) : ""}
              options={
                country
                  ? country.states.map((state_option) => {
                      return {
                        value: state_option,
                        label: trans(
                          "state_" + state_option.id,
                          state_option.name,
                        ),
                        selected:
                          state && state_option.id == state.id ? true : false,
                      };
                    })
                  : []
              }
            />
          </View>

          {/* Nationality Selection */}
          <View style={style.group}>
            <Text style={style.label}>{Lang("nationality")}</Text>
            <Select2
              onSelect={(option: Location) => {
                setNationality(option);
              }}
              selected={
                nationality
                  ? trans("country_" + nationality.id, nationality.name)
                  : ""
              }
              options={
                Globals.Enums?.locations.map((country_option) => {
                  return {
                    value: country_option,
                    label: trans(
                      "country_" + country_option.id,
                      country_option.name,
                    ),
                    selected:
                      nationality && country_option.id == nationality.id
                        ? true
                        : false,
                  };
                }) ?? []
              }
            />
          </View>

          {/* Profession Selection */}
          <View style={style.group}>
            <Text style={style.label}>{Lang("profession")}</Text>
            <Select2
              onSelect={(option: Profession) => {
                setProfession(option);
              }}
              selected={
                profession
                  ? trans("profession_" + profession.id, profession.name)
                  : ""
              }
              options={
                Globals.Enums?.professions.map((profession_option) => {
                  return {
                    value: profession_option,
                    label: trans(
                      "profession_" + profession_option.id,
                      profession_option.name,
                    ),
                    selected:
                      profession && profession_option.id == profession.id
                        ? true
                        : false,
                  };
                }) ?? []
              }
            />
          </View>

          {/* Income Selection */}
          <View style={style.group}>
            <Text style={style.label}>{Lang("income")}</Text>
            <Select2
              onSelect={(option: string) => setIncome(option)}
              selected={
                income
                  ? trans("enum_income_" + income, FormateEnum(income))
                  : ""
              }
              options={
                Globals.Enums?.income.map((income_option) => {
                  return {
                    value: income_option,
                    label: trans(
                      "enum_income_" + income_option,
                      FormateEnum(income_option),
                    ),
                    selected: income == income_option ? true : false,
                  };
                }) ?? []
              }
            />
          </View>

          {/* Height Slider */}
          <View style={style.grouprow}>
            <Text style={style.label}>
              {Lang("height")} : {height} {Lang("cm")}
            </Text>
            <Slider
              minimumValue={60}
              maximumValue={250}
              step={1}
              minimumTrackTintColor={AppColors.Secondary}
              maximumTrackTintColor={AppColors.Primary}
              value={height}
              onValueChange={(value) => setHeight(value)}
              style={style.slider}
            />
          </View>

          {/* Weight Slider */}
          <View style={style.grouprow}>
            <Text style={style.label}>
              {Lang("weight")} : {weight} {Lang("kg")}
            </Text>
            <Slider
              minimumValue={40}
              maximumValue={150}
              step={1}
              minimumTrackTintColor={AppColors.Secondary}
              maximumTrackTintColor={AppColors.Primary}
              value={weight}
              onValueChange={(value) => setWeight(value)}
              style={style.slider}
            />
          </View>
          {/* Age Slider */}
          <View style={style.grouprow}>
            <Text style={style.label}>
              {Lang("age")} : {age} {Lang("years")}
            </Text>
            <Slider
              minimumValue={18}
              maximumValue={100}
              step={1}
              minimumTrackTintColor={AppColors.Secondary}
              maximumTrackTintColor={AppColors.Primary}
              value={age}
              onValueChange={(value) => setAge(value)}
              style={style.slider}
            />
          </View>

          {/* Gender Selection */}
          <View style={style.group}>
            <Text style={style.label}>{Lang("gender")}</Text>
            <Select2
              onSelect={(option: string) => setGender(option)}
              selected={
                gender
                  ? trans("enum_gender_" + gender, FormateEnum(gender))
                  : ""
              }
              options={
                Globals.Enums?.gender.map((gender_option) => {
                  return {
                    value: gender_option,
                    label: trans(
                      "enum_gender_" + gender_option,
                      FormateEnum(gender_option),
                    ),
                    selected: gender == gender_option ? true : false,
                  };
                }) ?? []
              }
            />
          </View>

          {/* Hair Type Selection */}
          <View style={style.group}>
            <Text style={style.label}>{Lang("hairtype")}</Text>
            <Select2
              onSelect={(option: string) => setHairtype(option)}
              selected={
                hairtype
                  ? trans("enum_hairtype_" + hairtype, FormateEnum(hairtype))
                  : ""
              }
              options={
                Globals.Enums?.hairtype.map((hairtype_option) => {
                  return {
                    value: hairtype_option,
                    label: trans(
                      "enum_hairtype_" + hairtype_option,
                      FormateEnum(hairtype_option),
                    ),
                    selected: hairtype == hairtype_option ? true : false,
                  };
                }) ?? []
              }
            />
          </View>

          {/* Housing Type Selection */}
          <View style={style.group}>
            <Text style={style.label}>{Lang("housing")}</Text>
            <Select2
              onSelect={(option: string) => setHousing(option)}
              selected={
                housing
                  ? trans("enum_housing_" + housing, FormateEnum(housing))
                  : ""
              }
              options={
                Globals.Enums?.housing.map((housing_option) => {
                  return {
                    value: housing_option,
                    label: trans(
                      "enum_housing_" + housing_option,
                      FormateEnum(housing_option),
                    ),
                    selected: housing == housing_option ? true : false,
                  };
                }) ?? []
              }
            />
          </View>

          {/* Housing State Selection */}
          <View style={style.group}>
            <Text style={style.label}>{Lang("housing_state")}</Text>
            <Select2
              onSelect={(option: string) => setHousing_state(option)}
              selected={
                housing_state
                  ? trans(
                      "enum_housingstate_" + housing_state,
                      FormateEnum(housing_state),
                    )
                  : ""
              }
              options={
                Globals.Enums?.housing_state.map((housing_state_option) => {
                  return {
                    value: housing_state_option,
                    label: trans(
                      "enum_housingstate_" + housing_state_option,
                      FormateEnum(housing_state_option),
                    ),
                    selected:
                      housing_state == housing_state_option ? true : false,
                  };
                }) ?? []
              }
            />
          </View>

          {/* Hijab Preference Selection */}
          <View style={style.group}>
            <Text style={style.label}>{Lang("hijab")}</Text>
            <Select2
              onSelect={(option: string) => setHijab(option)}
              selected={
                hijab ? trans("enum_hijab_" + hijab, FormateEnum(hijab)) : ""
              }
              options={
                Globals.Enums?.hijab.map((hijab_option) => {
                  return {
                    value: hijab_option,
                    label: trans(
                      "enum_hijab_" + hijab_option,
                      FormateEnum(hijab_option),
                    ),
                    selected: hijab == hijab_option ? true : false,
                  };
                }) ?? []
              }
            />
          </View>

          {/* Eye Color Selection */}
          <View style={style.group}>
            <Text style={style.label}>{Lang("eyecolor")}</Text>
            <Select2
              onSelect={(option: string) => setEyecolor(option)}
              selected={
                eyecolor
                  ? trans("enum_eyecolor_" + eyecolor, FormateEnum(eyecolor))
                  : ""
              }
              options={
                Globals.Enums?.eyecolor.map((eyecolor_option) => {
                  return {
                    value: eyecolor_option,
                    label: trans(
                      "enum_eyecolor_" + eyecolor_option,
                      FormateEnum(eyecolor_option),
                    ),
                    selected: eyecolor == eyecolor_option ? true : false,
                  };
                }) ?? []
              }
            />
          </View>

          {/* Skin Color Selection */}
          <View style={style.group}>
            <Text style={style.label}>{Lang("skincolor")}</Text>
            <Select2
              onSelect={(option: string) => setSkincolor(option)}
              selected={
                skincolor
                  ? trans("enum_skincolor_" + skincolor, FormateEnum(skincolor))
                  : ""
              }
              options={
                Globals.Enums?.skincolor.map((skincolor_option) => {
                  return {
                    value: skincolor_option,
                    label: trans(
                      "enum_skincolor_" + skincolor_option,
                      FormateEnum(skincolor_option),
                    ),
                    selected: skincolor == skincolor_option ? true : false,
                  };
                }) ?? []
              }
            />
          </View>

          {/* Hair Color Selection */}
          <View style={style.group}>
            <Text style={style.label}>{Lang("haircolor")}</Text>
            <Select2
              onSelect={(option: string) => setHaircolor(option)}
              selected={
                haircolor
                  ? trans("enum_haircolor_" + haircolor, FormateEnum(haircolor))
                  : ""
              }
              options={
                Globals.Enums?.haircolor.map((haircolor_option) => {
                  return {
                    value: haircolor_option,
                    label: trans(
                      "enum_haircolor_" + haircolor_option,
                      FormateEnum(haircolor_option),
                    ),
                    selected: haircolor == haircolor_option ? true : false,
                  };
                }) ?? []
              }
            />
          </View>

          {/* User Description Input */}
          <View style={style.grouprow}>
            <Text style={style.label}>{Lang("description")}</Text>
            <TextInput
              multiline
              style={style.textarea}
              textAlignVertical="top"
              value={description}
              onChangeText={(text) => setDescription(text)}
            />
          </View>

          {/* Partner Description Input */}
          <View style={style.grouprow}>
            <Text style={style.label}>{Lang("partner_description")}</Text>
            <TextInput
              multiline
              style={style.textarea}
              textAlignVertical="top"
              value={partner_description}
              onChangeText={(text) => setPartnet_description(text)}
            />
          </View>

          {/* Submit Button */}
          <Pressable onPress={Submit}>
            <Text style={style.submit}>{Lang("submit_profile")}</Text>
          </Pressable>
        </View>
      </ScrollView>
    </BaseScreen>
  );
}

/**
 * StyleSheet for Profile Component
 * Contains all styling for form inputs, containers, and text elements
 */
const style = StyleSheet.create({
  form: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 15,
    paddingLeft: 10,
    paddingRight: 10,
    paddingBottom: 100,
    paddingTop: 20,
  },
  group: {
    flexDirection: "column",
    rowGap: 5,
    width: Dimensions.get("window").width * 0.5 - 20,
  },
  grouprow: {
    flexDirection: "column",
    rowGap: 5,
    width: "100%",
  },
  label: {
    ...StylesTemplates.Text,
    ...StylesTemplates.forms.label,
  },
  slider: {
    padding: 5,
    backgroundColor: "white",
    borderRadius: 5,
    borderWidth: 1,
    borderColor: AppColors.Light,
  },
  textarea: {
    ...StylesTemplates.Text,
    ...StylesTemplates.forms.input,
    height: 100,
  },
  submit: {
    ...StylesTemplates.Btn.Base,
    ...StylesTemplates.Btn.Primary,
    width: "100%",
    minWidth: "100%",
    textAlign: "center",
    paddingTop: 10,
    paddingBottom: 10,
    marginTop: 20,
  },
});
