import { useEffect, useMemo, useState } from "react";
import axios from "axios";

import "../styles/Schemes.css";
import { useLanguage } from "../context/LanguageContext";

function Schemes() {
  const { language } = useLanguage();

  // =====================================================
  // TRANSLATIONS
  // =====================================================

  const translations = {
    English: {
      title: "Government Schemes",
      headerDescription:
        "Discover government schemes and benefits available for farmers.",
      loading: "Fetching the latest schemes for you...",
      searchPlaceholder: "Search schemes by name or keyword...",
      allStates: "All States",
      allCrops: "All Crops",
      clear: "✕ Clear",
      showing: "Showing",
      of: "of",
      schemes: "schemes",
      governmentScheme: "Government Scheme",
      eligibility: "Eligibility",
      benefits: "Benefits",
      readMore: "Read more ▼",
      showLess: "Show less ▲",
      viewApply: "View / Apply →",
      noSchemes: "No government schemes are available right now.",
      noMatch: "No schemes match your filters.",
      clearFilters: "Clear filters",
      tryAgain: "Try Again",
      backendError: "Backend server is not responding.",
      loadError: "Unable to load government schemes.",
      unexpected:
        "Unexpected response received from server.",
      discoverBenefits:
        "Discover benefits available for farmers.",
    },

    Malayalam: {
      title: "സർക്കാർ പദ്ധതികൾ",
      headerDescription:
        "കർഷകർക്ക് ലഭ്യമായ സർക്കാർ പദ്ധതികളും ആനുകൂല്യങ്ങളും കണ്ടെത്തുക.",
      loading: "ഏറ്റവും പുതിയ പദ്ധതികൾ ലഭ്യമാക്കുന്നു...",
      searchPlaceholder:
        "പദ്ധതിയുടെ പേര് അല്ലെങ്കിൽ കീവേഡ് തിരയുക...",
      allStates: "എല്ലാ സംസ്ഥാനങ്ങളും",
      allCrops: "എല്ലാ വിളകളും",
      clear: "✕ മായ്ക്കുക",
      showing: "കാണിക്കുന്നത്",
      of: "ൽ",
      schemes: "പദ്ധതികൾ",
      governmentScheme: "സർക്കാർ പദ്ധതി",
      eligibility: "അർഹത",
      benefits: "ആനുകൂല്യങ്ങൾ",
      readMore: "കൂടുതൽ വായിക്കുക ▼",
      showLess: "ചുരുക്കുക ▲",
      viewApply: "കാണുക / അപേക്ഷിക്കുക →",
      noSchemes:
        "നിലവിൽ സർക്കാർ പദ്ധതികളൊന്നും ലഭ്യമല്ല.",
      noMatch:
        "നിങ്ങളുടെ ഫിൽട്ടറുകളുമായി പൊരുത്തപ്പെടുന്ന പദ്ധതികളില്ല.",
      clearFilters: "ഫിൽട്ടറുകൾ മായ്ക്കുക",
      tryAgain: "വീണ്ടും ശ്രമിക്കുക",
      backendError:
        "ബാക്കെൻഡ് സെർവർ പ്രതികരിക്കുന്നില്ല.",
      loadError:
        "സർക്കാർ പദ്ധതികൾ ലോഡ് ചെയ്യാൻ കഴിഞ്ഞില്ല.",
      unexpected:
        "സെർവറിൽ നിന്ന് പ്രതീക്ഷിക്കാത്ത പ്രതികരണം ലഭിച്ചു.",
      discoverBenefits:
        "കർഷകർക്ക് ലഭ്യമായ ആനുകൂല്യങ്ങൾ കണ്ടെത്തുക.",
    },

    Hindi: {
      title: "सरकारी योजनाएं",
      headerDescription:
        "किसानों के लिए उपलब्ध सरकारी योजनाओं और लाभों की जानकारी प्राप्त करें।",
      loading: "नवीनतम योजनाएं प्राप्त की जा रही हैं...",
      searchPlaceholder:
        "योजना का नाम या कीवर्ड खोजें...",
      allStates: "सभी राज्य",
      allCrops: "सभी फसलें",
      clear: "✕ साफ़ करें",
      showing: "दिखाया जा रहा है",
      of: "में से",
      schemes: "योजनाएं",
      governmentScheme: "सरकारी योजना",
      eligibility: "पात्रता",
      benefits: "लाभ",
      readMore: "और पढ़ें ▼",
      showLess: "कम दिखाएं ▲",
      viewApply: "देखें / आवेदन करें →",
      noSchemes:
        "अभी कोई सरकारी योजना उपलब्ध नहीं है।",
      noMatch:
        "आपके फ़िल्टर से कोई योजना मेल नहीं खाती।",
      clearFilters: "फ़िल्टर साफ़ करें",
      tryAgain: "पुनः प्रयास करें",
      backendError:
        "बैकएंड सर्वर प्रतिक्रिया नहीं दे रहा है।",
      loadError:
        "सरकारी योजनाएं लोड नहीं की जा सकीं।",
      unexpected:
        "सर्वर से अप्रत्याशित प्रतिक्रिया प्राप्त हुई।",
      discoverBenefits:
        "किसानों के लिए उपलब्ध लाभों की जानकारी प्राप्त करें।",
    },

    Kannada: {
      title: "ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು",
      headerDescription:
        "ರೈತರಿಗೆ ಲಭ್ಯವಿರುವ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು ಮತ್ತು ಪ್ರಯೋಜನಗಳನ್ನು ಅನ್ವೇಷಿಸಿ.",
      loading:
        "ಇತ್ತೀಚಿನ ಯೋಜನೆಗಳನ್ನು ಪಡೆಯಲಾಗುತ್ತಿದೆ...",
      searchPlaceholder:
        "ಯೋಜನೆಯ ಹೆಸರು ಅಥವಾ ಕೀವರ್ಡ್ ಹುಡುಕಿ...",
      allStates: "ಎಲ್ಲಾ ರಾಜ್ಯಗಳು",
      allCrops: "ಎಲ್ಲಾ ಬೆಳೆಗಳು",
      clear: "✕ ತೆರವುಗೊಳಿಸಿ",
      showing: "ತೋರಿಸಲಾಗುತ್ತಿದೆ",
      of: "ರಲ್ಲಿ",
      schemes: "ಯೋಜನೆಗಳು",
      governmentScheme: "ಸರ್ಕಾರಿ ಯೋಜನೆ",
      eligibility: "ಅರ್ಹತೆ",
      benefits: "ಪ್ರಯೋಜನಗಳು",
      readMore: "ಇನ್ನಷ್ಟು ಓದಿ ▼",
      showLess: "ಕಡಿಮೆ ತೋರಿಸಿ ▲",
      viewApply: "ವೀಕ್ಷಿಸಿ / ಅರ್ಜಿ ಸಲ್ಲಿಸಿ →",
      noSchemes:
        "ಈಗ ಯಾವುದೇ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು ಲಭ್ಯವಿಲ್ಲ.",
      noMatch:
        "ನಿಮ್ಮ ಫಿಲ್ಟರ್‌ಗಳಿಗೆ ಹೊಂದಿಕೆಯಾಗುವ ಯೋಜನೆಗಳಿಲ್ಲ.",
      clearFilters: "ಫಿಲ್ಟರ್‌ಗಳನ್ನು ತೆರವುಗೊಳಿಸಿ",
      tryAgain: "ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ",
      backendError:
        "ಬ್ಯಾಕೆಂಡ್ ಸರ್ವರ್ ಪ್ರತಿಕ್ರಿಯಿಸುತ್ತಿಲ್ಲ.",
      loadError:
        "ಸರ್ಕಾರಿ ಯೋಜನೆಗಳನ್ನು ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.",
      unexpected:
        "ಸರ್ವರ್‌ನಿಂದ ನಿರೀಕ್ಷಿಸದ ಪ್ರತಿಕ್ರಿಯೆ ಬಂದಿದೆ.",
      discoverBenefits:
        "ರೈತರಿಗೆ ಲಭ್ಯವಿರುವ ಪ್ರಯೋಜನಗಳನ್ನು ಅನ್ವೇಷಿಸಿ.",
    },

    Tamil: {
      title: "அரசு திட்டங்கள்",
      headerDescription:
        "விவசாயிகளுக்குக் கிடைக்கும் அரசு திட்டங்கள் மற்றும் நன்மைகளை அறிந்து கொள்ளுங்கள்.",
      loading:
        "சமீபத்திய திட்டங்கள் பெறப்படுகின்றன...",
      searchPlaceholder:
        "திட்டத்தின் பெயர் அல்லது முக்கிய சொல்லைத் தேடுங்கள்...",
      allStates: "அனைத்து மாநிலங்களும்",
      allCrops: "அனைத்து பயிர்களும்",
      clear: "✕ அழிக்கவும்",
      showing: "காண்பிக்கப்படுகிறது",
      of: "இல்",
      schemes: "திட்டங்கள்",
      governmentScheme: "அரசு திட்டம்",
      eligibility: "தகுதி",
      benefits: "நன்மைகள்",
      readMore: "மேலும் படிக்க ▼",
      showLess: "குறைவாகக் காட்டு ▲",
      viewApply: "பார்க்க / விண்ணப்பிக்க →",
      noSchemes:
        "தற்போது அரசு திட்டங்கள் எதுவும் கிடைக்கவில்லை.",
      noMatch:
        "உங்கள் வடிகட்டிகளுடன் பொருந்தும் திட்டங்கள் இல்லை.",
      clearFilters: "வடிகட்டிகளை அழிக்கவும்",
      tryAgain: "மீண்டும் முயற்சிக்கவும்",
      backendError:
        "பின்தள சேவையகம் பதிலளிக்கவில்லை.",
      loadError:
        "அரசு திட்டங்களை ஏற்ற முடியவில்லை.",
      unexpected:
        "சேவையகத்திலிருந்து எதிர்பாராத பதில் கிடைத்தது.",
      discoverBenefits:
        "விவசாயிகளுக்குக் கிடைக்கும் நன்மைகளை அறிந்து கொள்ளுங்கள்.",
    },

    Telugu: {
      title: "ప్రభుత్వ పథకాలు",
      headerDescription:
        "రైతులకు అందుబాటులో ఉన్న ప్రభుత్వ పథకాలు మరియు ప్రయోజనాలను తెలుసుకోండి.",
      loading:
        "తాజా పథకాలను పొందుతోంది...",
      searchPlaceholder:
        "పథకం పేరు లేదా కీవర్డ్‌ను శోధించండి...",
      allStates: "అన్ని రాష్ట్రాలు",
      allCrops: "అన్ని పంటలు",
      clear: "✕ క్లియర్",
      showing: "చూపిస్తోంది",
      of: "లో",
      schemes: "పథకాలు",
      governmentScheme: "ప్రభుత్వ పథకం",
      eligibility: "అర్హత",
      benefits: "ప్రయోజనాలు",
      readMore: "మరింత చదవండి ▼",
      showLess: "తక్కువ చూపించు ▲",
      viewApply: "చూడండి / దరఖాస్తు చేయండి →",
      noSchemes:
        "ప్రస్తుతం ప్రభుత్వ పథకాలు అందుబాటులో లేవు.",
      noMatch:
        "మీ ఫిల్టర్‌లకు సరిపోలే పథకాలు లేవు.",
      clearFilters: "ఫిల్టర్‌లను క్లియర్ చేయండి",
      tryAgain: "మళ్లీ ప్రయత్నించండి",
      backendError:
        "బ్యాకెండ్ సర్వర్ స్పందించడం లేదు.",
      loadError:
        "ప్రభుత్వ పథకాలను లోడ్ చేయడం సాధ్యం కాలేదు.",
      unexpected:
        "సర్వర్ నుండి ఊహించని ప్రతిస్పందన వచ్చింది.",
      discoverBenefits:
        "రైతులకు అందుబాటులో ఉన్న ప్రయోజనాలను తెలుసుకోండి.",
    },

    Marathi: {
      title: "सरकारी योजना",
      headerDescription:
        "शेतकऱ्यांसाठी उपलब्ध सरकारी योजना आणि लाभांची माहिती मिळवा.",
      loading:
        "नवीनतम योजना मिळवत आहे...",
      searchPlaceholder:
        "योजनेचे नाव किंवा कीवर्ड शोधा...",
      allStates: "सर्व राज्ये",
      allCrops: "सर्व पिके",
      clear: "✕ साफ करा",
      showing: "दाखवत आहे",
      of: "पैकी",
      schemes: "योजना",
      governmentScheme: "सरकारी योजना",
      eligibility: "पात्रता",
      benefits: "लाभ",
      readMore: "अधिक वाचा ▼",
      showLess: "कमी दाखवा ▲",
      viewApply: "पहा / अर्ज करा →",
      noSchemes:
        "सध्या कोणतीही सरकारी योजना उपलब्ध नाही.",
      noMatch:
        "तुमच्या फिल्टरशी जुळणारी कोणतीही योजना नाही.",
      clearFilters: "फिल्टर साफ करा",
      tryAgain: "पुन्हा प्रयत्न करा",
      backendError:
        "बॅकएंड सर्व्हर प्रतिसाद देत नाही.",
      loadError:
        "सरकारी योजना लोड करता आल्या नाहीत.",
      unexpected:
        "सर्व्हरकडून अनपेक्षित प्रतिसाद मिळाला.",
      discoverBenefits:
        "शेतकऱ्यांसाठी उपलब्ध लाभांची माहिती मिळवा.",
    },

    Bengali: {
      title: "সরকারি প্রকল্প",
      headerDescription:
        "কৃষকদের জন্য উপলব্ধ সরকারি প্রকল্প ও সুবিধাগুলি আবিষ্কার করুন।",
      loading:
        "সর্বশেষ প্রকল্পগুলি সংগ্রহ করা হচ্ছে...",
      searchPlaceholder:
        "প্রকল্পের নাম বা কীওয়ার্ড অনুসন্ধান করুন...",
      allStates: "সমস্ত রাজ্য",
      allCrops: "সমস্ত ফসল",
      clear: "✕ পরিষ্কার করুন",
      showing: "দেখানো হচ্ছে",
      of: "এর মধ্যে",
      schemes: "প্রকল্প",
      governmentScheme: "সরকারি প্রকল্প",
      eligibility: "যোগ্যতা",
      benefits: "সুবিধা",
      readMore: "আরও পড়ুন ▼",
      showLess: "কম দেখান ▲",
      viewApply: "দেখুন / আবেদন করুন →",
      noSchemes:
        "এই মুহূর্তে কোনো সরকারি প্রকল্প উপলব্ধ নেই।",
      noMatch:
        "আপনার ফিল্টারের সাথে কোনো প্রকল্প মেলেনি।",
      clearFilters: "ফিল্টার পরিষ্কার করুন",
      tryAgain: "আবার চেষ্টা করুন",
      backendError:
        "ব্যাকএন্ড সার্ভার সাড়া দিচ্ছে না।",
      loadError:
        "সরকারি প্রকল্প লোড করা যায়নি।",
      unexpected:
        "সার্ভার থেকে অপ্রত্যাশিত প্রতিক্রিয়া পাওয়া গেছে।",
      discoverBenefits:
        "কৃষকদের জন্য উপলব্ধ সুবিধাগুলি আবিষ্কার করুন।",
    },

    Gujarati: {
      title: "સરકારી યોજનાઓ",
      headerDescription:
        "ખેડૂતો માટે ઉપલબ્ધ સરકારી યોજનાઓ અને લાભો વિશે જાણો.",
      loading:
        "નવીનતમ યોજનાઓ મેળવી રહ્યા છીએ...",
      searchPlaceholder:
        "યોજનાનું નામ અથવા કીવર્ડ શોધો...",
      allStates: "બધા રાજ્યો",
      allCrops: "બધા પાક",
      clear: "✕ સાફ કરો",
      showing: "બતાવી રહ્યા છીએ",
      of: "માંથી",
      schemes: "યોજનાઓ",
      governmentScheme: "સરકારી યોજના",
      eligibility: "પાત્રતા",
      benefits: "લાભો",
      readMore: "વધુ વાંચો ▼",
      showLess: "ઓછું બતાવો ▲",
      viewApply: "જુઓ / અરજી કરો →",
      noSchemes:
        "હાલમાં કોઈ સરકારી યોજના ઉપલબ્ધ નથી.",
      noMatch:
        "તમારા ફિલ્ટર સાથે મેળ ખાતી કોઈ યોજના નથી.",
      clearFilters: "ફિલ્ટર સાફ કરો",
      tryAgain: "ફરી પ્રયાસ કરો",
      backendError:
        "બેકએન્ડ સર્વર પ્રતિસાદ આપી રહ્યું નથી.",
      loadError:
        "સરકારી યોજનાઓ લોડ કરી શકાઈ નથી.",
      unexpected:
        "સર્વર તરફથી અનપેક્ષિત પ્રતિસાદ મળ્યો.",
      discoverBenefits:
        "ખેડૂતો માટે ઉપલબ્ધ લાભો વિશે જાણો.",
    },

    Punjabi: {
      title: "ਸਰਕਾਰੀ ਯੋਜਨਾਵਾਂ",
      headerDescription:
        "ਕਿਸਾਨਾਂ ਲਈ ਉਪਲਬਧ ਸਰਕਾਰੀ ਯੋਜਨਾਵਾਂ ਅਤੇ ਲਾਭਾਂ ਬਾਰੇ ਜਾਣੋ।",
      loading:
        "ਨਵੀਨਤਮ ਯੋਜਨਾਵਾਂ ਪ੍ਰਾਪਤ ਕੀਤੀਆਂ ਜਾ ਰਹੀਆਂ ਹਨ...",
      searchPlaceholder:
        "ਯੋਜਨਾ ਦਾ ਨਾਮ ਜਾਂ ਕੀਵਰਡ ਖੋਜੋ...",
      allStates: "ਸਾਰੇ ਰਾਜ",
      allCrops: "ਸਾਰੀਆਂ ਫਸਲਾਂ",
      clear: "✕ ਸਾਫ਼ ਕਰੋ",
      showing: "ਦਿਖਾਇਆ ਜਾ ਰਿਹਾ ਹੈ",
      of: "ਵਿੱਚੋਂ",
      schemes: "ਯੋਜਨਾਵਾਂ",
      governmentScheme: "ਸਰਕਾਰੀ ਯੋਜਨਾ",
      eligibility: "ਯੋਗਤਾ",
      benefits: "ਲਾਭ",
      readMore: "ਹੋਰ ਪੜ੍ਹੋ ▼",
      showLess: "ਘੱਟ ਦਿਖਾਓ ▲",
      viewApply: "ਵੇਖੋ / ਅਰਜ਼ੀ ਦਿਓ →",
      noSchemes:
        "ਇਸ ਸਮੇਂ ਕੋਈ ਸਰਕਾਰੀ ਯੋਜਨਾ ਉਪਲਬਧ ਨਹੀਂ ਹੈ।",
      noMatch:
        "ਤੁਹਾਡੇ ਫਿਲਟਰਾਂ ਨਾਲ ਮੇਲ ਖਾਂਦੀ ਕੋਈ ਯੋਜਨਾ ਨਹੀਂ ਹੈ।",
      clearFilters: "ਫਿਲਟਰ ਸਾਫ਼ ਕਰੋ",
      tryAgain: "ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ",
      backendError:
        "ਬੈਕਐਂਡ ਸਰਵਰ ਜਵਾਬ ਨਹੀਂ ਦੇ ਰਿਹਾ।",
      loadError:
        "ਸਰਕਾਰੀ ਯੋਜਨਾਵਾਂ ਲੋਡ ਨਹੀਂ ਕੀਤੀਆਂ ਜਾ ਸਕੀਆਂ।",
      unexpected:
        "ਸਰਵਰ ਤੋਂ ਅਚਾਨਕ ਜਵਾਬ ਪ੍ਰਾਪਤ ਹੋਇਆ।",
      discoverBenefits:
        "ਕਿਸਾਨਾਂ ਲਈ ਉਪਲਬਧ ਲਾਭਾਂ ਬਾਰੇ ਜਾਣੋ।",
    },

    Odia: {
      title: "ସରକାରୀ ଯୋଜନା",
      headerDescription:
        "କୃଷକମାନଙ୍କ ପାଇଁ ଉପଲବ୍ଧ ସରକାରୀ ଯୋଜନା ଏବଂ ସୁବିଧା ବିଷୟରେ ଜାଣନ୍ତୁ।",
      loading:
        "ନୂତନତମ ଯୋଜନାଗୁଡ଼ିକ ଆଣୁଛୁ...",
      searchPlaceholder:
        "ଯୋଜନାର ନାମ କିମ୍ବା କୀୱାର୍ଡ ଖୋଜନ୍ତୁ...",
      allStates: "ସମସ୍ତ ରାଜ୍ୟ",
      allCrops: "ସମସ୍ତ ଫସଲ",
      clear: "✕ ସଫା କରନ୍ତୁ",
      showing: "ଦେଖାଯାଉଛି",
      of: "ମଧ୍ୟରୁ",
      schemes: "ଯୋଜନା",
      governmentScheme: "ସରକାରୀ ଯୋଜନା",
      eligibility: "ଯୋଗ୍ୟତା",
      benefits: "ଲାଭ",
      readMore: "ଅଧିକ ପଢନ୍ତୁ ▼",
      showLess: "କମ୍ ଦେଖାନ୍ତୁ ▲",
      viewApply: "ଦେଖନ୍ତୁ / ଆବେଦନ କରନ୍ତୁ →",
      noSchemes:
        "ବର୍ତ୍ତମାନ କୌଣସି ସରକାରୀ ଯୋଜନା ଉପଲବ୍ଧ ନାହିଁ।",
      noMatch:
        "ଆପଣଙ୍କ ଫିଲ୍ଟର ସହିତ କୌଣସି ଯୋଜନା ମେଳ ଖାଉନାହିଁ।",
      clearFilters: "ଫିଲ୍ଟର ସଫା କରନ୍ତୁ",
      tryAgain: "ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ",
      backendError:
        "ବ୍ୟାକଏଣ୍ଡ ସର୍ଭର ପ୍ରତିକ୍ରିୟା ଦେଉନାହିଁ।",
      loadError:
        "ସରକାରୀ ଯୋଜନା ଲୋଡ୍ କରିବା ସମ୍ଭବ ହୋଇନାହିଁ।",
      unexpected:
        "ସର୍ଭରରୁ ଅପ୍ରତ୍ୟାଶିତ ପ୍ରତିକ୍ରିୟା ମିଳିଛି।",
      discoverBenefits:
        "କୃଷକମାନଙ୍କ ପାଇଁ ଉପଲବ୍ଧ ସୁବିଧା ବିଷୟରେ ଜାଣନ୍ତୁ।",
    },
  };

  const text =
    translations[language] || translations.English;

  // =====================================================
  // STATES
  // =====================================================

  const [schemes, setSchemes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [stateFilter, setStateFilter] = useState("All");
  const [cropFilter, setCropFilter] = useState("All");
  const [expandedId, setExpandedId] = useState(null);

  // =====================================================
  // LOAD SCHEMES
  // =====================================================

  useEffect(() => {
    loadSchemes();
  }, []);

  const loadSchemes = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(
        "http://127.0.0.1:8000/schemes/"
      );

      console.log(
        "Schemes response:",
        response.data
      );

      if (Array.isArray(response.data)) {
        setSchemes(response.data);
      } else {
        setSchemes([]);
        setError(text.unexpected);
      }
    } catch (err) {
      console.error(
        "Scheme loading error:",
        err
      );

      if (err.response) {
        console.error(
          "Backend response:",
          err.response.data
        );

        setError(
          err.response.data?.detail ||
            `Server error: ${err.response.status}`
        );
      } else if (err.request) {
        setError(text.backendError);
      } else {
        setError(text.loadError);
      }
    } finally {
      setLoading(false);
    }
  };

  // =====================================================
  // FILTER OPTIONS
  // =====================================================

  const stateOptions = useMemo(() => {
    const unique = new Set(
      schemes
        .map((s) => s.state)
        .filter(Boolean)
    );

    return [
      "All",
      ...Array.from(unique),
    ];
  }, [schemes]);

  const cropOptions = useMemo(() => {
    const unique = new Set(
      schemes
        .map((s) => s.crop)
        .filter(Boolean)
    );

    return [
      "All",
      ...Array.from(unique),
    ];
  }, [schemes]);

  // =====================================================
  // FILTERED LIST
  // =====================================================

  const filteredSchemes = useMemo(() => {
    const query =
      search.trim().toLowerCase();

    return schemes.filter((scheme) => {
      const matchesSearch =
        !query ||
        scheme.name
          ?.toLowerCase()
          .includes(query) ||
        scheme.description
          ?.toLowerCase()
          .includes(query);

      const matchesState =
        stateFilter === "All" ||
        scheme.state === stateFilter;

      const matchesCrop =
        cropFilter === "All" ||
        scheme.crop === cropFilter;

      return (
        matchesSearch &&
        matchesState &&
        matchesCrop
      );
    });
  }, [
    schemes,
    search,
    stateFilter,
    cropFilter,
  ]);

  const hasActiveFilters =
    search.trim() !== "" ||
    stateFilter !== "All" ||
    cropFilter !== "All";

  const clearFilters = () => {
    setSearch("");
    setStateFilter("All");
    setCropFilter("All");
  };

  const toggleExpanded = (id) => {
    setExpandedId((current) =>
      current === id ? null : id
    );
  };

  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {
    return (
      <div className="schemes-container">
        <div className="schemes-header">
          <div className="schemes-header-icon">
            🏛️
          </div>

          <div>
            <h1>{text.title}</h1>

            <p>{text.loading}</p>
          </div>
        </div>

        <div className="schemes-grid">
          {Array.from({ length: 6 }).map(
            (_, index) => (
              <div
                className="scheme-card skeleton-card"
                key={index}
              >
                <div className="skeleton-line short" />
                <div className="skeleton-line title" />
                <div className="skeleton-line" />
                <div className="skeleton-line" />
                <div className="skeleton-line short" />
              </div>
            )
          )}
        </div>
      </div>
    );
  }

  // =====================================================
  // ERROR
  // =====================================================

  if (error) {
    return (
      <div className="schemes-container">
        <div className="schemes-header">
          <div className="schemes-header-icon">
            🏛️
          </div>

          <div>
            <h1>{text.title}</h1>

            <p>
              {text.discoverBenefits}
            </p>
          </div>
        </div>

        <div className="scheme-error">
          <span className="scheme-error-icon">
            ⚠️
          </span>

          <p>{error}</p>

          <button onClick={loadSchemes}>
            {text.tryAgain}
          </button>
        </div>
      </div>
    );
  }

  // =====================================================
  // PAGE
  // =====================================================

  return (
    <div className="schemes-container">

      {/* HEADER */}

      <div className="schemes-header">
        <div className="schemes-header-icon">
          🏛️
        </div>

        <div>
          <h1>{text.title}</h1>

          <p>
            {text.headerDescription}
          </p>
        </div>
      </div>

      {/* FILTER BAR */}

      <div className="schemes-toolbar">

        <div className="schemes-search">
          <span className="search-icon">
            🔍
          </span>

          <input
            type="text"
            placeholder={
              text.searchPlaceholder
            }
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />
        </div>

        <select
          value={stateFilter}
          onChange={(e) =>
            setStateFilter(e.target.value)
          }
        >
          {stateOptions.map((option) => (
            <option
              key={option}
              value={option}
            >
              {option === "All"
                ? text.allStates
                : option}
            </option>
          ))}
        </select>

        <select
          value={cropFilter}
          onChange={(e) =>
            setCropFilter(e.target.value)
          }
        >
          {cropOptions.map((option) => (
            <option
              key={option}
              value={option}
            >
              {option === "All"
                ? text.allCrops
                : option}
            </option>
          ))}
        </select>

        {hasActiveFilters && (
          <button
            type="button"
            className="clear-filters"
            onClick={clearFilters}
          >
            {text.clear}
          </button>
        )}
      </div>

      {/* COUNT */}

      <div className="schemes-count">
        {text.showing}{" "}
        {filteredSchemes.length}{" "}
        {text.of}{" "}
        {schemes.length}{" "}
        {text.schemes}
      </div>

      {/* EMPTY / RESULTS */}

      {schemes.length === 0 ? (

        <div className="scheme-error">
          <p>{text.noSchemes}</p>
        </div>

      ) : filteredSchemes.length === 0 ? (

        <div className="scheme-empty">

          <span className="scheme-empty-icon">
            🔎
          </span>

          <p>{text.noMatch}</p>

          <button
            type="button"
            onClick={clearFilters}
          >
            {text.clearFilters}
          </button>

        </div>

      ) : (

        <div className="schemes-grid">

          {filteredSchemes.map((scheme) => {

            const isExpanded =
              expandedId === scheme.id;

            return (

              <div
                className={`scheme-card ${
                  isExpanded
                    ? "expanded"
                    : ""
                }`}
                key={scheme.id}
              >

                <div className="scheme-card-top">

                  <span className="scheme-badge">
                    {text.governmentScheme}
                  </span>

                </div>

                <h2>
                  {scheme.name}
                </h2>

                <p
                  className={`scheme-description ${
                    isExpanded
                      ? ""
                      : "clamped"
                  }`}
                >
                  {scheme.description}
                </p>

                {scheme.description &&
                  scheme.description.length >
                    110 && (

                    <button
                      type="button"
                      className="scheme-toggle"
                      onClick={() =>
                        toggleExpanded(
                          scheme.id
                        )
                      }
                    >
                      {isExpanded
                        ? text.showLess
                        : text.readMore}
                    </button>
                  )}

                <div className="scheme-section">

                  <h4>
                    {text.eligibility}
                  </h4>

                  <p>
                    {scheme.eligibility}
                  </p>

                </div>

                <div className="scheme-section">

                  <h4>
                    {text.benefits}
                  </h4>

                  <p>
                    {scheme.benefits}
                  </p>

                </div>

                <div className="scheme-tags">

                  <span>
                    📍 {scheme.state}
                  </span>

                  <span>
                    🌾 {scheme.crop}
                  </span>

                </div>

                {scheme.application_url && (

                  <a
                    href={
                      scheme.application_url
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="scheme-button"
                  >
                    {text.viewApply}
                  </a>

                )}

              </div>

            );
          })}

        </div>

      )}

    </div>
  );
}

export default Schemes;