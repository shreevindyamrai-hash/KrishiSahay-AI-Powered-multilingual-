import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import translations from "../data/translations";

const LanguageContext = createContext(null);


export const languages = [
  {
    value: "English",
    label: "English",
  },
  {
    value: "Hindi",
    label: "हिन्दी",
  },
  {
    value: "Malayalam",
    label: "മലയാളം",
  },
  {
    value: "Tamil",
    label: "தமிழ்",
  },
  {
    value: "Telugu",
    label: "తెలుగు",
  },
  {
    value: "Kannada",
    label: "ಕನ್ನಡ",
  },
  {
    value: "Marathi",
    label: "मराठी",
  },
  {
    value: "Bengali",
    label: "বাংলা",
  },
  {
    value: "Gujarati",
    label: "ગુજરાતી",
  },
];


export function LanguageProvider({ children }) {

  const [language, setLanguage] = useState(() => {

    const savedLanguage =
      localStorage.getItem("krishisahay_language");

    if (
      savedLanguage &&
      translations[savedLanguage]
    ) {
      return savedLanguage;
    }

    return "English";
  });


  useEffect(() => {

    localStorage.setItem(
      "krishisahay_language",
      language
    );

  }, [language]);


  const changeLanguage = (newLanguage) => {

    if (!translations[newLanguage]) {

      console.error(
        "Translation not found:",
        newLanguage
      );

      return;
    }

    console.log(
      "Changing website language to:",
      newLanguage
    );

    setLanguage(newLanguage);
  };


  const t =
    translations[language] ||
    translations.English;


  return (

    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        changeLanguage,
        languages,
        t,
      }}
    >

      {children}

    </LanguageContext.Provider>

  );
}


export function useLanguage() {

  const context =
    useContext(LanguageContext);


  if (!context) {

    throw new Error(
      "useLanguage must be used inside LanguageProvider"
    );

  }


  return context;

}