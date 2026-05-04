export interface Location {
  id: number;
  name: string;
  created_at: string | null;
  updated_at: string | null;
  states: State[];
}
export interface Profession {
  id: number;
  name: string;
  created_at: string | null;
  updated_at: string | null;
}

export interface State {
  id: number;
  name: string;
  country: number;
  created_at: string | null;
  updated_at: string | null;
}

export interface Enums {
  locations: Location[];
  professions: Profession[]
  gender: string[];
  hairtype: string[];
  housing: string[];
  housing_state: string[];
  hijab: string[];
  haircolor: string[];
  eyecolor: string[];
  skincolor: string[];
  income: string[];
}

export enum ApiCode {
  Success = 0,
  Fail = 1,
}

export interface Preferences {
  language: Language;
}
export enum Language {
  arabic = "arabic",
  english = "english",
}

export interface AuthData {
  user_id: String;
  token: String;
  user: User;
}

export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  details?: any;
}
