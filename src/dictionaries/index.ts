import "server-only";

const dictionaries = {
    en: () => import("./en.json").then((module) => module.default),
    ru: () => import("./ru.json").then((module) => module.default),
};

export const getDictionary = async (locale: string) =>
    (dictionaries[locale as keyof typeof dictionaries] || dictionaries.en)();
