import i18next from "i18next";
import { Parser } from "@cooklang/cooklang-ts";

import type { CookLangSettings } from "../ui/Settings.js";
import { getI18n } from "../ui/utils.js";

// Uses the `locale` metadata of the recipe or, if enabled, detects the language
export const setRecipeLanguage = (data: string, settings: CookLangSettings) => {
    const { locale } = new Parser().parse(data).metadata;
    if (locale) {
        i18next.changeLanguage(locale.split("_")[0]);
    } else if (settings.autoLanguage) {
        i18next.changeLanguage(getI18n(data));
    }
};
