import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import {
  FaUser,
  FaPhone,
  FaMapMarkerAlt,
  FaGlobe,
  FaLock,
  FaSignOutAlt,
  FaEdit,
  FaSave,
  FaTimes,
} from "react-icons/fa";

import "../styles/Profile.css";

// =====================================================
// TRANSLATIONS
// =====================================================

const translations = {
  English: {
    profileTitle: "Farmer Profile",
    profileSubtitle: "Manage your KrishiSahay account information",
    personalInfo: "Personal Information",
    farmerAccount: "🌾 Farmer Account",

    fullName: "Full Name",
    phoneNumber: "Phone Number",
    state: "State",
    preferredLanguage: "Preferred Language",
    accountStatus: "Account Status",
    active: "● Active",

    notAvailable: "Not available",
    english: "English",

    editProfile: "Edit Profile",
    logout: "Logout",

    selectState: "Select State",
    selectLanguage: "Select Language",

    enterName: "Enter your name",
    enterPhone: "Enter phone number",

    saveChanges: "Save Changes",
    saving: "Saving...",
    cancel: "Cancel",

    loadingProfile: "Loading Profile...",
    pleaseWait: "Please wait.",

    profileUnavailable: "Profile information not available",
    loginAgain: "Please log in again to load your profile.",
    goToLogin: "Go to Login",

    sessionExpired: "Session expired. Please login again.",
    unableLoad: "Unable to load profile.",
    backendError:
      "Cannot connect to the backend. Please make sure FastAPI is running.",

    fillFields: "Please fill in all fields.",
    updateSuccess: "Profile updated successfully.",
    updateFailed: "Unable to update profile. Please try again.",
    noFarmerData:
      "Updated farmer information was not returned by backend.",
  },

  Hindi: {
    profileTitle: "किसान प्रोफ़ाइल",
    profileSubtitle: "अपने KrishiSahay खाते की जानकारी प्रबंधित करें",
    personalInfo: "व्यक्तिगत जानकारी",
    farmerAccount: "🌾 किसान खाता",

    fullName: "पूरा नाम",
    phoneNumber: "फ़ोन नंबर",
    state: "राज्य",
    preferredLanguage: "पसंदीदा भाषा",
    accountStatus: "खाता स्थिति",
    active: "● सक्रिय",

    notAvailable: "उपलब्ध नहीं",
    english: "अंग्रेज़ी",

    editProfile: "प्रोफ़ाइल संपादित करें",
    logout: "लॉग आउट",

    selectState: "राज्य चुनें",
    selectLanguage: "भाषा चुनें",

    enterName: "अपना नाम दर्ज करें",
    enterPhone: "फ़ोन नंबर दर्ज करें",

    saveChanges: "परिवर्तन सहेजें",
    saving: "सहेजा जा रहा है...",
    cancel: "रद्द करें",

    loadingProfile: "प्रोफ़ाइल लोड हो रही है...",
    pleaseWait: "कृपया प्रतीक्षा करें।",

    profileUnavailable: "प्रोफ़ाइल जानकारी उपलब्ध नहीं है",
    loginAgain: "अपनी प्रोफ़ाइल लोड करने के लिए फिर से लॉग इन करें।",
    goToLogin: "लॉगिन पर जाएँ",

    sessionExpired: "सत्र समाप्त हो गया। कृपया फिर से लॉगिन करें।",
    unableLoad: "प्रोफ़ाइल लोड करने में असमर्थ।",
    backendError:
      "बैकएंड से कनेक्ट नहीं हो सका। कृपया सुनिश्चित करें कि FastAPI चल रहा है।",

    fillFields: "कृपया सभी फ़ील्ड भरें।",
    updateSuccess: "प्रोफ़ाइल सफलतापूर्वक अपडेट हो गई।",
    updateFailed: "प्रोफ़ाइल अपडेट करने में असमर्थ। कृपया पुनः प्रयास करें।",
    noFarmerData:
      "बैकएंड से अपडेट की गई किसान जानकारी प्राप्त नहीं हुई।",
  },

  Kannada: {
    profileTitle: "ರೈತರ ಪ್ರೊಫೈಲ್",
    profileSubtitle: "ನಿಮ್ಮ KrishiSahay ಖಾತೆಯ ಮಾಹಿತಿಯನ್ನು ನಿರ್ವಹಿಸಿ",
    personalInfo: "ವೈಯಕ್ತಿಕ ಮಾಹಿತಿ",
    farmerAccount: "🌾 ರೈತರ ಖಾತೆ",

    fullName: "ಪೂರ್ಣ ಹೆಸರು",
    phoneNumber: "ಫೋನ್ ಸಂಖ್ಯೆ",
    state: "ರಾಜ್ಯ",
    preferredLanguage: "ಆದ್ಯತೆಯ ಭಾಷೆ",
    accountStatus: "ಖಾತೆಯ ಸ್ಥಿತಿ",
    active: "● ಸಕ್ರಿಯ",

    notAvailable: "ಲಭ್ಯವಿಲ್ಲ",
    english: "ಇಂಗ್ಲಿಷ್",

    editProfile: "ಪ್ರೊಫೈಲ್ ಸಂಪಾದಿಸಿ",
    logout: "ಲಾಗ್ ಔಟ್",

    selectState: "ರಾಜ್ಯವನ್ನು ಆಯ್ಕೆಮಾಡಿ",
    selectLanguage: "ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",

    enterName: "ನಿಮ್ಮ ಹೆಸರನ್ನು ನಮೂದಿಸಿ",
    enterPhone: "ಫೋನ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ",

    saveChanges: "ಬದಲಾವಣೆಗಳನ್ನು ಉಳಿಸಿ",
    saving: "ಉಳಿಸಲಾಗುತ್ತಿದೆ...",
    cancel: "ರದ್ದುಮಾಡಿ",

    loadingProfile: "ಪ್ರೊಫೈಲ್ ಲೋಡ್ ಆಗುತ್ತಿದೆ...",
    pleaseWait: "ದಯವಿಟ್ಟು ಕಾಯಿರಿ.",

    profileUnavailable: "ಪ್ರೊಫೈಲ್ ಮಾಹಿತಿ ಲಭ್ಯವಿಲ್ಲ",
    loginAgain: "ನಿಮ್ಮ ಪ್ರೊಫೈಲ್ ಲೋಡ್ ಮಾಡಲು ಮತ್ತೆ ಲಾಗಿನ್ ಮಾಡಿ.",
    goToLogin: "ಲಾಗಿನ್‌ಗೆ ಹೋಗಿ",

    sessionExpired: "ಸೆಷನ್ ಮುಗಿದಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಲಾಗಿನ್ ಮಾಡಿ.",
    unableLoad: "ಪ್ರೊಫೈಲ್ ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.",
    backendError:
      "ಬ್ಯಾಕೆಂಡ್‌ಗೆ ಸಂಪರ್ಕಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. FastAPI ಚಾಲನೆಯಲ್ಲಿದೆ ಎಂದು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.",

    fillFields: "ದಯವಿಟ್ಟು ಎಲ್ಲಾ ಕ್ಷೇತ್ರಗಳನ್ನು ಭರ್ತಿ ಮಾಡಿ.",
    updateSuccess: "ಪ್ರೊಫೈಲ್ ಯಶಸ್ವಿಯಾಗಿ ನವೀಕರಿಸಲಾಗಿದೆ.",
    updateFailed: "ಪ್ರೊಫೈಲ್ ನವೀಕರಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    noFarmerData:
      "ಬ್ಯಾಕೆಂಡ್‌ನಿಂದ ನವೀಕರಿಸಿದ ರೈತರ ಮಾಹಿತಿ ದೊರಕಲಿಲ್ಲ.",
  },

  Malayalam: {
    profileTitle: "കർഷക പ്രൊഫൈൽ",
    profileSubtitle: "നിങ്ങളുടെ KrishiSahay അക്കൗണ്ട് വിവരങ്ങൾ നിയന്ത്രിക്കുക",
    personalInfo: "വ്യക്തിഗത വിവരങ്ങൾ",
    farmerAccount: "🌾 കർഷക അക്കൗണ്ട്",

    fullName: "പൂർണ്ണ പേര്",
    phoneNumber: "ഫോൺ നമ്പർ",
    state: "സംസ്ഥാനം",
    preferredLanguage: "ഇഷ്ടപ്പെട്ട ഭാഷ",
    accountStatus: "അക്കൗണ്ട് നില",
    active: "● സജീവം",

    notAvailable: "ലഭ്യമല്ല",
    english: "ഇംഗ്ലീഷ്",

    editProfile: "പ്രൊഫൈൽ എഡിറ്റ് ചെയ്യുക",
    logout: "ലോഗ് ഔട്ട്",

    selectState: "സംസ്ഥാനം തിരഞ്ഞെടുക്കുക",
    selectLanguage: "ഭാഷ തിരഞ്ഞെടുക്കുക",

    enterName: "നിങ്ങളുടെ പേര് നൽകുക",
    enterPhone: "ഫോൺ നമ്പർ നൽകുക",

    saveChanges: "മാറ്റങ്ങൾ സംരക്ഷിക്കുക",
    saving: "സംരക്ഷിക്കുന്നു...",
    cancel: "റദ്ദാക്കുക",

    loadingProfile: "പ്രൊഫൈൽ ലോഡ് ചെയ്യുന്നു...",
    pleaseWait: "ദയവായി കാത്തിരിക്കുക.",

    profileUnavailable: "പ്രൊഫൈൽ വിവരങ്ങൾ ലഭ്യമല്ല",
    loginAgain: "നിങ്ങളുടെ പ്രൊഫൈൽ ലോഡ് ചെയ്യാൻ വീണ്ടും ലോഗിൻ ചെയ്യുക.",
    goToLogin: "ലോഗിനിലേക്ക് പോകുക",

    sessionExpired: "സെഷൻ കാലഹരണപ്പെട്ടു. വീണ്ടും ലോഗിൻ ചെയ്യുക.",
    unableLoad: "പ്രൊഫൈൽ ലോഡ് ചെയ്യാൻ കഴിഞ്ഞില്ല.",
    backendError:
      "ബാക്കെൻഡുമായി ബന്ധിപ്പിക്കാൻ കഴിയില്ല. FastAPI പ്രവർത്തിക്കുന്നുണ്ടെന്ന് ഉറപ്പാക്കുക.",

    fillFields: "ദയവായി എല്ലാ ഫീൽഡുകളും പൂരിപ്പിക്കുക.",
    updateSuccess: "പ്രൊഫൈൽ വിജയകരമായി അപ്ഡേറ്റ് ചെയ്തു.",
    updateFailed: "പ്രൊഫൈൽ അപ്ഡേറ്റ് ചെയ്യാൻ കഴിഞ്ഞില്ല. വീണ്ടും ശ്രമിക്കുക.",
    noFarmerData:
      "ബാക്കെൻഡിൽ നിന്ന് അപ്ഡേറ്റ് ചെയ്ത കർഷക വിവരങ്ങൾ ലഭിച്ചില്ല.",
  },

  Tamil: {
    profileTitle: "விவசாயி சுயவிவரம்",
    profileSubtitle: "உங்கள் KrishiSahay கணக்கு தகவல்களை நிர்வகிக்கவும்",
    personalInfo: "தனிப்பட்ட தகவல்",
    farmerAccount: "🌾 விவசாயி கணக்கு",

    fullName: "முழு பெயர்",
    phoneNumber: "தொலைபேசி எண்",
    state: "மாநிலம்",
    preferredLanguage: "விருப்பமான மொழி",
    accountStatus: "கணக்கு நிலை",
    active: "● செயலில்",

    notAvailable: "கிடைக்கவில்லை",
    english: "ஆங்கிலம்",

    editProfile: "சுயவிவரத்தை திருத்து",
    logout: "வெளியேறு",

    selectState: "மாநிலத்தைத் தேர்ந்தெடுக்கவும்",
    selectLanguage: "மொழியைத் தேர்ந்தெடுக்கவும்",

    enterName: "உங்கள் பெயரை உள்ளிடவும்",
    enterPhone: "தொலைபேசி எண்ணை உள்ளிடவும்",

    saveChanges: "மாற்றங்களைச் சேமிக்கவும்",
    saving: "சேமிக்கப்படுகிறது...",
    cancel: "ரத்து செய்",

    loadingProfile: "சுயவிவரம் ஏற்றப்படுகிறது...",
    pleaseWait: "தயவுசெய்து காத்திருக்கவும்.",

    profileUnavailable: "சுயவிவர தகவல் கிடைக்கவில்லை",
    loginAgain: "உங்கள் சுயவிவரத்தை ஏற்ற மீண்டும் உள்நுழையவும்.",
    goToLogin: "உள்நுழைவுக்குச் செல்லவும்",

    sessionExpired: "அமர்வு காலாவதியானது. மீண்டும் உள்நுழையவும்.",
    unableLoad: "சுயவிவரத்தை ஏற்ற முடியவில்லை.",
    backendError:
      "பின்தளத்துடன் இணைக்க முடியவில்லை. FastAPI இயங்குகிறதா என்பதை உறுதிப்படுத்தவும்.",

    fillFields: "தயவுசெய்து அனைத்து புலங்களையும் நிரப்பவும்.",
    updateSuccess: "சுயவிவரம் வெற்றிகரமாக புதுப்பிக்கப்பட்டது.",
    updateFailed: "சுயவிவரத்தை புதுப்பிக்க முடியவில்லை. மீண்டும் முயற்சிக்கவும்.",
    noFarmerData:
      "புதுப்பிக்கப்பட்ட விவசாயி தகவல் பின்தளத்திலிருந்து பெறப்படவில்லை.",
  },

  Telugu: {
    profileTitle: "రైతు ప్రొఫైల్",
    profileSubtitle: "మీ KrishiSahay ఖాతా సమాచారాన్ని నిర్వహించండి",
    personalInfo: "వ్యక్తిగత సమాచారం",
    farmerAccount: "🌾 రైతు ఖాతా",

    fullName: "పూర్తి పేరు",
    phoneNumber: "ఫోన్ నంబర్",
    state: "రాష్ట్రం",
    preferredLanguage: "ఇష్టమైన భాష",
    accountStatus: "ఖాతా స్థితి",
    active: "● యాక్టివ్",

    notAvailable: "అందుబాటులో లేదు",
    english: "ఇంగ్లీష్",

    editProfile: "ప్రొఫైల్ సవరించండి",
    logout: "లాగ్ అవుట్",

    selectState: "రాష్ట్రాన్ని ఎంచుకోండి",
    selectLanguage: "భాషను ఎంచుకోండి",

    enterName: "మీ పేరు నమోదు చేయండి",
    enterPhone: "ఫోన్ నంబర్ నమోదు చేయండి",

    saveChanges: "మార్పులను సేవ్ చేయండి",
    saving: "సేవ్ చేస్తోంది...",
    cancel: "రద్దు చేయండి",

    loadingProfile: "ప్రొఫైల్ లోడ్ అవుతోంది...",
    pleaseWait: "దయచేసి వేచి ఉండండి.",

    profileUnavailable: "ప్రొఫైల్ సమాచారం అందుబాటులో లేదు",
    loginAgain: "మీ ప్రొఫైల్‌ను లోడ్ చేయడానికి మళ్లీ లాగిన్ చేయండి.",
    goToLogin: "లాగిన్‌కు వెళ్లండి",

    sessionExpired: "సెషన్ ముగిసింది. దయచేసి మళ్లీ లాగిన్ చేయండి.",
    unableLoad: "ప్రొఫైల్‌ను లోడ్ చేయడం సాధ్యం కాలేదు.",
    backendError:
      "బ్యాకెండ్‌కు కనెక్ట్ కాలేకపోయాము. FastAPI నడుస్తుందో లేదో నిర్ధారించండి.",

    fillFields: "దయచేసి అన్ని ఫీల్డ్‌లను పూరించండి.",
    updateSuccess: "ప్రొఫైల్ విజయవంతంగా నవీకరించబడింది.",
    updateFailed: "ప్రొఫైల్‌ను నవీకరించలేకపోయాము. మళ్లీ ప్రయత్నించండి.",
    noFarmerData:
      "నవీకరించిన రైతు సమాచారం బ్యాకెండ్ నుండి అందలేదు.",
  },

  Marathi: {
    profileTitle: "शेतकरी प्रोफाइल",
    profileSubtitle: "तुमच्या KrishiSahay खात्याची माहिती व्यवस्थापित करा",
    personalInfo: "वैयक्तिक माहिती",
    farmerAccount: "🌾 शेतकरी खाते",

    fullName: "पूर्ण नाव",
    phoneNumber: "फोन नंबर",
    state: "राज्य",
    preferredLanguage: "पसंतीची भाषा",
    accountStatus: "खाते स्थिती",
    active: "● सक्रिय",

    notAvailable: "उपलब्ध नाही",
    english: "इंग्रजी",

    editProfile: "प्रोफाइल संपादित करा",
    logout: "लॉग आउट",

    selectState: "राज्य निवडा",
    selectLanguage: "भाषा निवडा",

    enterName: "तुमचे नाव प्रविष्ट करा",
    enterPhone: "फोन नंबर प्रविष्ट करा",

    saveChanges: "बदल जतन करा",
    saving: "जतन करत आहे...",
    cancel: "रद्द करा",

    loadingProfile: "प्रोफाइल लोड होत आहे...",
    pleaseWait: "कृपया प्रतीक्षा करा.",

    profileUnavailable: "प्रोफाइल माहिती उपलब्ध नाही",
    loginAgain: "तुमचे प्रोफाइल लोड करण्यासाठी पुन्हा लॉगिन करा.",
    goToLogin: "लॉगिनवर जा",

    sessionExpired: "सत्र समाप्त झाले. कृपया पुन्हा लॉगिन करा.",
    unableLoad: "प्रोफाइल लोड करता आले नाही.",
    backendError:
      "बॅकएंडशी कनेक्ट करता आले नाही. FastAPI चालू आहे याची खात्री करा.",

    fillFields: "कृपया सर्व फील्ड भरा.",
    updateSuccess: "प्रोफाइल यशस्वीरित्या अपडेट केले.",
    updateFailed: "प्रोफाइल अपडेट करता आले नाही. पुन्हा प्रयत्न करा.",
    noFarmerData:
      "अपडेट केलेली शेतकरी माहिती बॅकएंडकडून मिळाली नाही.",
  },

  Bengali: {
    profileTitle: "কৃষক প্রোফাইল",
    profileSubtitle: "আপনার KrishiSahay অ্যাকাউন্টের তথ্য পরিচালনা করুন",
    personalInfo: "ব্যক্তিগত তথ্য",
    farmerAccount: "🌾 কৃষক অ্যাকাউন্ট",

    fullName: "পূর্ণ নাম",
    phoneNumber: "ফোন নম্বর",
    state: "রাজ্য",
    preferredLanguage: "পছন্দের ভাষা",
    accountStatus: "অ্যাকাউন্টের অবস্থা",
    active: "● সক্রিয়",

    notAvailable: "উপলব্ধ নয়",
    english: "ইংরেজি",

    editProfile: "প্রোফাইল সম্পাদনা করুন",
    logout: "লগ আউট",

    selectState: "রাজ্য নির্বাচন করুন",
    selectLanguage: "ভাষা নির্বাচন করুন",

    enterName: "আপনার নাম লিখুন",
    enterPhone: "ফোন নম্বর লিখুন",

    saveChanges: "পরিবর্তন সংরক্ষণ করুন",
    saving: "সংরক্ষণ করা হচ্ছে...",
    cancel: "বাতিল করুন",

    loadingProfile: "প্রোফাইল লোড হচ্ছে...",
    pleaseWait: "অনুগ্রহ করে অপেক্ষা করুন।",

    profileUnavailable: "প্রোফাইল তথ্য পাওয়া যায়নি",
    loginAgain: "আপনার প্রোফাইল লোড করতে আবার লগইন করুন।",
    goToLogin: "লগইনে যান",

    sessionExpired: "সেশন শেষ হয়েছে। আবার লগইন করুন।",
    unableLoad: "প্রোফাইল লোড করা যায়নি।",
    backendError:
      "ব্যাকএন্ডের সাথে সংযোগ করা যাচ্ছে না। FastAPI চলছে কিনা নিশ্চিত করুন।",

    fillFields: "অনুগ্রহ করে সব ক্ষেত্র পূরণ করুন।",
    updateSuccess: "প্রোফাইল সফলভাবে আপডেট হয়েছে।",
    updateFailed: "প্রোফাইল আপডেট করা যায়নি। আবার চেষ্টা করুন।",
    noFarmerData:
      "ব্যাকএন্ড থেকে আপডেট করা কৃষকের তথ্য পাওয়া যায়নি।",
  },

  Gujarati: {
    profileTitle: "ખેડૂત પ્રોફાઇલ",
    profileSubtitle: "તમારા KrishiSahay એકાઉન્ટની માહિતી મેનેજ કરો",
    personalInfo: "વ્યક્તિગત માહિતી",
    farmerAccount: "🌾 ખેડૂત એકાઉન્ટ",

    fullName: "પૂરું નામ",
    phoneNumber: "ફોન નંબર",
    state: "રાજ્ય",
    preferredLanguage: "પસંદગીની ભાષા",
    accountStatus: "એકાઉન્ટ સ્થિતિ",
    active: "● સક્રિય",

    notAvailable: "ઉપલબ્ધ નથી",
    english: "અંગ્રેજી",

    editProfile: "પ્રોફાઇલ સંપાદિત કરો",
    logout: "લૉગ આઉટ",

    selectState: "રાજ્ય પસંદ કરો",
    selectLanguage: "ભાષા પસંદ કરો",

    enterName: "તમારું નામ દાખલ કરો",
    enterPhone: "ફોન નંબર દાખલ કરો",

    saveChanges: "ફેરફારો સાચવો",
    saving: "સાચવી રહ્યા છીએ...",
    cancel: "રદ કરો",

    loadingProfile: "પ્રોફાઇલ લોડ થઈ રહી છે...",
    pleaseWait: "કૃપા કરીને રાહ જુઓ.",

    profileUnavailable: "પ્રોફાઇલ માહિતી ઉપલબ્ધ નથી",
    loginAgain: "તમારી પ્રોફાઇલ લોડ કરવા માટે ફરીથી લોગિન કરો.",
    goToLogin: "લોગિન પર જાઓ",

    sessionExpired: "સેશન સમાપ્ત થયું. કૃપા કરીને ફરીથી લોગિન કરો.",
    unableLoad: "પ્રોફાઇલ લોડ કરી શકાતી નથી.",
    backendError:
      "બેકએન્ડ સાથે કનેક્ટ થઈ શક્યું નથી. FastAPI ચાલી રહ્યું છે તેની ખાતરી કરો.",

    fillFields: "કૃપા કરીને બધા ફીલ્ડ ભરો.",
    updateSuccess: "પ્રોફાઇલ સફળતાપૂર્વક અપડેટ થઈ.",
    updateFailed: "પ્રોફાઇલ અપડેટ કરી શકાતી નથી. ફરી પ્રયાસ કરો.",
    noFarmerData:
      "બેકએન્ડમાંથી અપડેટ કરેલી ખેડૂત માહિતી મળી નથી.",
  },

  Punjabi: {
    profileTitle: "ਕਿਸਾਨ ਪ੍ਰੋਫਾਈਲ",
    profileSubtitle: "ਆਪਣੇ KrishiSahay ਖਾਤੇ ਦੀ ਜਾਣਕਾਰੀ ਪ੍ਰਬੰਧਿਤ ਕਰੋ",
    personalInfo: "ਨਿੱਜੀ ਜਾਣਕਾਰੀ",
    farmerAccount: "🌾 ਕਿਸਾਨ ਖਾਤਾ",

    fullName: "ਪੂਰਾ ਨਾਮ",
    phoneNumber: "ਫ਼ੋਨ ਨੰਬਰ",
    state: "ਰਾਜ",
    preferredLanguage: "ਪਸੰਦੀਦਾ ਭਾਸ਼ਾ",
    accountStatus: "ਖਾਤੇ ਦੀ ਸਥਿਤੀ",
    active: "● ਸਰਗਰਮ",

    notAvailable: "ਉਪਲਬਧ ਨਹੀਂ",
    english: "ਅੰਗਰੇਜ਼ੀ",

    editProfile: "ਪ੍ਰੋਫਾਈਲ ਸੋਧੋ",
    logout: "ਲੌਗ ਆਊਟ",

    selectState: "ਰਾਜ ਚੁਣੋ",
    selectLanguage: "ਭਾਸ਼ਾ ਚੁਣੋ",

    enterName: "ਆਪਣਾ ਨਾਮ ਦਰਜ ਕਰੋ",
    enterPhone: "ਫ਼ੋਨ ਨੰਬਰ ਦਰਜ ਕਰੋ",

    saveChanges: "ਬਦਲਾਅ ਸੇਵ ਕਰੋ",
    saving: "ਸੇਵ ਕੀਤਾ ਜਾ ਰਿਹਾ ਹੈ...",
    cancel: "ਰੱਦ ਕਰੋ",

    loadingProfile: "ਪ੍ਰੋਫਾਈਲ ਲੋਡ ਹੋ ਰਹੀ ਹੈ...",
    pleaseWait: "ਕਿਰਪਾ ਕਰਕੇ ਉਡੀਕ ਕਰੋ।",

    profileUnavailable: "ਪ੍ਰੋਫਾਈਲ ਜਾਣਕਾਰੀ ਉਪਲਬਧ ਨਹੀਂ",
    loginAgain: "ਆਪਣੀ ਪ੍ਰੋਫਾਈਲ ਲੋਡ ਕਰਨ ਲਈ ਦੁਬਾਰਾ ਲੌਗਇਨ ਕਰੋ।",
    goToLogin: "ਲੌਗਇਨ ਤੇ ਜਾਓ",

    sessionExpired: "ਸੈਸ਼ਨ ਖਤਮ ਹੋ ਗਿਆ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਦੁਬਾਰਾ ਲੌਗਇਨ ਕਰੋ।",
    unableLoad: "ਪ੍ਰੋਫਾਈਲ ਲੋਡ ਨਹੀਂ ਹੋ ਸਕੀ।",
    backendError:
      "ਬੈਕਐਂਡ ਨਾਲ ਕਨੈਕਟ ਨਹੀਂ ਹੋ ਸਕਿਆ। ਯਕੀਨੀ ਬਣਾਓ ਕਿ FastAPI ਚੱਲ ਰਿਹਾ ਹੈ।",

    fillFields: "ਕਿਰਪਾ ਕਰਕੇ ਸਾਰੇ ਖੇਤਰ ਭਰੋ।",
    updateSuccess: "ਪ੍ਰੋਫਾਈਲ ਸਫਲਤਾਪੂਰਵਕ ਅੱਪਡੇਟ ਹੋ ਗਈ।",
    updateFailed: "ਪ੍ਰੋਫਾਈਲ ਅੱਪਡੇਟ ਨਹੀਂ ਹੋ ਸਕੀ। ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।",
    noFarmerData:
      "ਬੈਕਐਂਡ ਤੋਂ ਅੱਪਡੇਟ ਕੀਤੀ ਕਿਸਾਨ ਜਾਣਕਾਰੀ ਪ੍ਰਾਪਤ ਨਹੀਂ ਹੋਈ।",
  },

  Odia: {
    profileTitle: "କୃଷକ ପ୍ରୋଫାଇଲ୍",
    profileSubtitle: "ଆପଣଙ୍କ KrishiSahay ଆକାଉଣ୍ଟ ସୂଚନା ପରିଚାଳନା କରନ୍ତୁ",
    personalInfo: "ବ୍ୟକ୍ତିଗତ ସୂଚନା",
    farmerAccount: "🌾 କୃଷକ ଆକାଉଣ୍ଟ",

    fullName: "ପୂର୍ଣ୍ଣ ନାମ",
    phoneNumber: "ଫୋନ୍ ନମ୍ବର",
    state: "ରାଜ୍ୟ",
    preferredLanguage: "ପସନ୍ଦର ଭାଷା",
    accountStatus: "ଆକାଉଣ୍ଟ ସ୍ଥିତି",
    active: "● ସକ୍ରିୟ",

    notAvailable: "ଉପଲବ୍ଧ ନାହିଁ",
    english: "ଇଂରାଜୀ",

    editProfile: "ପ୍ରୋଫାଇଲ୍ ସମ୍ପାଦନ କରନ୍ତୁ",
    logout: "ଲଗ୍ ଆଉଟ୍",

    selectState: "ରାଜ୍ୟ ବାଛନ୍ତୁ",
    selectLanguage: "ଭାଷା ବାଛନ୍ତୁ",

    enterName: "ଆପଣଙ୍କ ନାମ ଲେଖନ୍ତୁ",
    enterPhone: "ଫୋନ୍ ନମ୍ବର ଲେଖନ୍ତୁ",

    saveChanges: "ପରିବର୍ତ୍ତନ ସଞ୍ଚୟ କରନ୍ତୁ",
    saving: "ସଞ୍ଚୟ ହେଉଛି...",
    cancel: "ବାତିଲ୍ କରନ୍ତୁ",

    loadingProfile: "ପ୍ରୋଫାଇଲ୍ ଲୋଡ୍ ହେଉଛି...",
    pleaseWait: "ଦୟାକରି ଅପେକ୍ଷା କରନ୍ତୁ।",

    profileUnavailable: "ପ୍ରୋଫାଇଲ୍ ସୂଚନା ଉପଲବ୍ଧ ନାହିଁ",
    loginAgain: "ଆପଣଙ୍କ ପ୍ରୋଫାଇଲ୍ ଲୋଡ୍ କରିବାକୁ ପୁନର୍ବାର ଲଗ୍ ଇନ୍ କରନ୍ତୁ।",
    goToLogin: "ଲଗ୍ ଇନ୍ କୁ ଯାଆନ୍ତୁ",

    sessionExpired: "ସେସନ୍ ସମାପ୍ତ ହୋଇଛି। ପୁନର୍ବାର ଲଗ୍ ଇନ୍ କରନ୍ତୁ।",
    unableLoad: "ପ୍ରୋଫାଇଲ୍ ଲୋଡ୍ କରିହେଲା ନାହିଁ।",
    backendError:
      "ବ୍ୟାକେଣ୍ଡ ସହିତ ସଂଯୋଗ ହୋଇପାରିଲା ନାହିଁ। FastAPI ଚାଲୁଛି କି ନିଶ୍ଚିତ କରନ୍ତୁ।",

    fillFields: "ଦୟାକରି ସମସ୍ତ ଫିଲ୍ଡ ପୂରଣ କରନ୍ତୁ।",
    updateSuccess: "ପ୍ରୋଫାଇଲ୍ ସଫଳତାର ସହିତ ଅପଡେଟ୍ ହୋଇଛି।",
    updateFailed: "ପ୍ରୋଫାଇଲ୍ ଅପଡେଟ୍ କରିହେଲା ନାହିଁ। ପୁନର୍ବାର ଚେଷ୍ଟା କରନ୍ତୁ।",
    noFarmerData:
      "ବ୍ୟାକେଣ୍ଡରୁ ଅପଡେଟ୍ ହୋଇଥିବା କୃଷକ ସୂଚନା ମିଳିଲା ନାହିଁ।",
  },
};

// =====================================================
// PROFILE COMPONENT
// =====================================================

function Profile() {
  const navigate = useNavigate();

  const [farmer, setFarmer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    state: "",
    language: "",
  });

  // =====================================================
  // CURRENT LANGUAGE
  // =====================================================

  const [language, setLanguage] = useState(
    localStorage.getItem("farmerLanguage") || "English"
  );

  const t = translations[language] || translations.English;

  // =====================================================
  // LOAD PROFILE
  // =====================================================

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    const fetchProfile = async () => {
      try {
        setLoading(true);

        const response = await axios.get(
          "http://127.0.0.1:8000/profile",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const profile = response.data;

        console.log("Profile loaded:", profile);

        setFarmer(profile);

        setFormData({
          name: profile.name || "",
          phone: profile.phone || "",
          state: profile.state || "",
          language: profile.language || "English",
        });

        if (profile.language) {
          setLanguage(profile.language);
        }

        // Save farmer information
        localStorage.setItem(
          "farmer",
          JSON.stringify(profile)
        );

        localStorage.setItem(
          "farmerId",
          String(profile.id)
        );

        localStorage.setItem(
          "farmerName",
          profile.name || ""
        );

        localStorage.setItem(
          "farmerPhone",
          profile.phone || ""
        );

        localStorage.setItem(
          "farmerState",
          profile.state || ""
        );

        localStorage.setItem(
          "farmerLanguage",
          profile.language || "English"
        );
      } catch (error) {
        console.error("Profile loading error:", error);

        if (error.response) {
          if (error.response.status === 401) {
            localStorage.removeItem("token");
            localStorage.removeItem("farmer");

            alert(t.sessionExpired);

            navigate("/login");
          } else {
            alert(
              error.response.data?.detail ||
                t.unableLoad
            );
          }
        } else {
          alert(t.backendError);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [navigate]);

  // =====================================================
  // HANDLE INPUT CHANGE
  // =====================================================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    if (name === "language") {
      setLanguage(value);
    }
  };

  // =====================================================
  // START EDITING
  // =====================================================

  const startEditing = () => {
    setFormData({
      name: farmer.name || "",
      phone: farmer.phone || "",
      state: farmer.state || "",
      language: farmer.language || "English",
    });

    setLanguage(farmer.language || "English");

    setEditing(true);
  };

  // =====================================================
  // CANCEL EDITING
  // =====================================================

  const cancelEditing = () => {
    setFormData({
      name: farmer.name || "",
      phone: farmer.phone || "",
      state: farmer.state || "",
      language: farmer.language || "English",
    });

    setLanguage(farmer.language || "English");

    setEditing(false);
  };

  // =====================================================
  // SAVE PROFILE
  // =====================================================

  const saveProfile = async (e) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.phone.trim() ||
      !formData.state ||
      !formData.language
    ) {
      alert(t.fillFields);
      return;
    }

    const token = localStorage.getItem("token");

    if (!token) {
      alert(t.sessionExpired);
      navigate("/login");
      return;
    }

    setSaving(true);

    try {
      const response = await axios.put(
        "http://127.0.0.1:8000/profile",
        {
          name: formData.name.trim(),
          phone: formData.phone.trim(),
          state: formData.state,
          language: formData.language,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      console.log(
        "Profile update response:",
        response.data
      );

      const updatedFarmer =
        response.data.farmer;

      if (!updatedFarmer) {
        throw new Error(t.noFarmerData);
      }

      // Update React state
      setFarmer(updatedFarmer);

      setFormData({
        name: updatedFarmer.name || "",
        phone: updatedFarmer.phone || "",
        state: updatedFarmer.state || "",
        language:
          updatedFarmer.language || "English",
      });

      setLanguage(
        updatedFarmer.language || "English"
      );

      // Update localStorage
      localStorage.setItem(
        "farmer",
        JSON.stringify(updatedFarmer)
      );

      localStorage.setItem(
        "farmerId",
        String(updatedFarmer.id)
      );

      localStorage.setItem(
        "farmerName",
        updatedFarmer.name || ""
      );

      localStorage.setItem(
        "farmerPhone",
        updatedFarmer.phone || ""
      );

      localStorage.setItem(
        "farmerState",
        updatedFarmer.state || ""
      );

      localStorage.setItem(
        "farmerLanguage",
        updatedFarmer.language || "English"
      );

      setEditing(false);

      alert(
        translations[
          updatedFarmer.language
        ]?.updateSuccess ||
          translations.English.updateSuccess
      );
    } catch (error) {
      console.error(
        "Profile update error:",
        error
      );

      if (error.response) {
        const detail =
          error.response.data?.detail;

        if (Array.isArray(detail)) {
          alert(
            detail
              .map(
                (item) =>
                  item.msg || String(item)
              )
              .join("\n")
          );
        } else if (detail) {
          alert(String(detail));
        } else {
          alert(t.updateFailed);
        }
      } else {
        alert(t.backendError);
      }
    } finally {
      setSaving(false);
    }
  };

  // =====================================================
  // LOGOUT
  // =====================================================

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("farmer");

    localStorage.removeItem("farmerId");
    localStorage.removeItem("farmerName");
    localStorage.removeItem("farmerPhone");
    localStorage.removeItem("farmerState");
    localStorage.removeItem("farmerLanguage");

    navigate("/login");

    window.location.reload();
  };

  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {
    return (
      <div className="profile-page">
        <div className="profile-loading">
          <h2>{t.loadingProfile}</h2>
          <p>{t.pleaseWait}</p>
        </div>
      </div>
    );
  }

  // =====================================================
  // PROFILE NOT FOUND
  // =====================================================

  if (!farmer) {
    return (
      <div className="profile-page">
        <div className="profile-card">
          <div className="profile-empty">
            <FaUser />

            <h3>{t.profileUnavailable}</h3>

            <p>{t.loginAgain}</p>

            <button
              onClick={() => navigate("/login")}
            >
              {t.goToLogin}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // =====================================================
  // MAIN PROFILE
  // =====================================================

  return (
    <div className="profile-page">

      {/* HEADER */}

      <div className="profile-header">

        <div className="profile-avatar">
          <FaUser />
        </div>

        <div>
          <h1>{t.profileTitle}</h1>

          <p>{t.profileSubtitle}</p>
        </div>

      </div>

      {/* PROFILE CARD */}

      <div className="profile-card">

        <div className="profile-card-title">

          <h2>{t.personalInfo}</h2>

          <span>{t.farmerAccount}</span>

        </div>

        {/* =================================================
            VIEW MODE
        ================================================= */}

        {!editing ? (

          <div className="profile-details">

            {/* NAME */}

            <div className="profile-item">

              <div className="profile-icon">
                <FaUser />
              </div>

              <div>
                <small>{t.fullName}</small>

                <strong>
                  {farmer.name ||
                    t.notAvailable}
                </strong>
              </div>

            </div>

            {/* PHONE */}

            <div className="profile-item">

              <div className="profile-icon">
                <FaPhone />
              </div>

              <div>
                <small>{t.phoneNumber}</small>

                <strong>
                  {farmer.phone ||
                    t.notAvailable}
                </strong>
              </div>

            </div>

            {/* STATE */}

            <div className="profile-item">

              <div className="profile-icon">
                <FaMapMarkerAlt />
              </div>

              <div>
                <small>{t.state}</small>

                <strong>
                  {farmer.state ||
                    t.notAvailable}
                </strong>
              </div>

            </div>

            {/* LANGUAGE */}

            <div className="profile-item">

              <div className="profile-icon">
                <FaGlobe />
              </div>

              <div>
                <small>
                  {t.preferredLanguage}
                </small>

                <strong>
                  {farmer.language ||
                    t.english}
                </strong>
              </div>

            </div>

            {/* STATUS */}

            <div className="profile-item">

              <div className="profile-icon">
                <FaLock />
              </div>

              <div>
                <small>
                  {t.accountStatus}
                </small>

                <strong className="status-active">
                  {t.active}
                </strong>
              </div>

            </div>

          </div>

        ) : (

          /* =================================================
             EDIT MODE
          ================================================= */

          <form
            className="profile-edit-form"
            onSubmit={saveProfile}
          >

            {/* NAME */}

            <div className="profile-input">

              <label>{t.fullName}</label>

              <div className="profile-input-box">

                <FaUser />

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder={t.enterName}
                  required
                />

              </div>

            </div>

            {/* PHONE */}

            <div className="profile-input">

              <label>{t.phoneNumber}</label>

              <div className="profile-input-box">

                <FaPhone />

                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder={t.enterPhone}
                  required
                />

              </div>

            </div>

            {/* STATE */}

            <div className="profile-input">

              <label>{t.state}</label>

              <div className="profile-input-box">

                <FaMapMarkerAlt />

                <select
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  required
                >

                  <option value="">
                    {t.selectState}
                  </option>

                  <option value="Karnataka">
                    Karnataka
                  </option>

                  <option value="Kerala">
                    Kerala
                  </option>

                  <option value="Tamil Nadu">
                    Tamil Nadu
                  </option>

                  <option value="Andhra Pradesh">
                    Andhra Pradesh
                  </option>

                  <option value="Telangana">
                    Telangana
                  </option>

                  <option value="Maharashtra">
                    Maharashtra
                  </option>

                  <option value="West Bengal">
                    West Bengal
                  </option>

                  <option value="Gujarat">
                    Gujarat
                  </option>

                  <option value="Punjab">
                    Punjab
                  </option>

                  <option value="Haryana">
                    Haryana
                  </option>

                  <option value="Uttar Pradesh">
                    Uttar Pradesh
                  </option>

                  <option value="Madhya Pradesh">
                    Madhya Pradesh
                  </option>

                  <option value="Rajasthan">
                    Rajasthan
                  </option>

                  <option value="Bihar">
                    Bihar
                  </option>

                  <option value="Odisha">
                    Odisha
                  </option>

                  <option value="Other">
                    Other
                  </option>

                </select>

              </div>

            </div>

            {/* LANGUAGE */}

            <div className="profile-input">

              <label>
                {t.preferredLanguage}
              </label>

              <div className="profile-input-box">

                <FaGlobe />

                <select
                  name="language"
                  value={formData.language}
                  onChange={handleChange}
                  required
                >

                  <option value="">
                    {t.selectLanguage}
                  </option>

                  <option value="English">
                    English
                  </option>

                  <option value="Hindi">
                    Hindi
                  </option>

                  <option value="Kannada">
                    Kannada
                  </option>

                  <option value="Malayalam">
                    Malayalam
                  </option>

                  <option value="Tamil">
                    Tamil
                  </option>

                  <option value="Telugu">
                    Telugu
                  </option>

                  <option value="Marathi">
                    Marathi
                  </option>

                  <option value="Bengali">
                    Bengali
                  </option>

                  <option value="Gujarati">
                    Gujarati
                  </option>

                  <option value="Punjabi">
                    Punjabi
                  </option>

                  <option value="Odia">
                    Odia
                  </option>

                </select>

              </div>

            </div>

            {/* EDIT BUTTONS */}

            <div className="profile-edit-actions">

              <button
                type="submit"
                className="profile-save"
                disabled={saving}
              >

                <FaSave />

                {saving
                  ? t.saving
                  : t.saveChanges}

              </button>

              <button
                type="button"
                className="profile-cancel"
                onClick={cancelEditing}
                disabled={saving}
              >

                <FaTimes />

                {t.cancel}

              </button>

            </div>

          </form>

        )}

        {/* =================================================
            VIEW ACTIONS
        ================================================= */}

        {!editing && (

          <div className="profile-actions">

            <button
              className="profile-edit"
              onClick={startEditing}
            >

              <FaEdit />

              {t.editProfile}

            </button>

            <button
              className="profile-logout"
              onClick={handleLogout}
            >

              <FaSignOutAlt />

              {t.logout}

            </button>

          </div>

        )}

      </div>

    </div>
  );
}

export default Profile;