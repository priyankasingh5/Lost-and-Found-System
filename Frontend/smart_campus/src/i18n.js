import i18n from "i18next";
import { initReactI18next } from "react-i18next";

i18n.use(initReactI18next).init({
 resources: {
  en: {
    translation: {
      dashboard: "Dashboard",
      profile: "Profile",
      logout: "Logout",
      myItems: "My Items",
      claims: "Claims",
      lostItems: "Lost Items",
      foundItems: "Found Items",
    },
  },
  hi: {
    translation: {
      dashboard: "डैशबोर्ड",
      profile: "प्रोफ़ाइल",
      logout: "लॉगआउट",
      myItems: "मेरे आइटम",
      claims: "क्लेम्स",
      lostItems: "खोई हुई चीजें",
      foundItems: "मिली हुई चीजें",
    },
  },
},
  lng: "en",
  fallbackLng: "en",
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;