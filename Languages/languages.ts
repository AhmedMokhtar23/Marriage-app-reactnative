import { Globals } from "../models/Globals";
import { arabic_texts } from "./arabic";
import { english_texts } from "./english";

export default function Lang(key: string): string {
  if (!Globals.Preferences) {
    return key;
  }
  const trans = languages[Globals.Preferences.language][key];
  if (!trans) {
    console.log(key);
    return key;
  } else {
    return trans;
  }
}

export function trans(key: string, org: string): string {
  const trans = Globals.Translations
    ? Globals.Translations[key]
    : org;
  return trans ?? org;
}

const languages: Record<string, any> = {
  arabic: arabic_texts,
  english: english_texts,
};
