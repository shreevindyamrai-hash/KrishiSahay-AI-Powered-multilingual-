import { useState } from "react";
import axios from "axios";
import "../styles/Weather.css";

import { useLanguage } from "../context/LanguageContext";

function Weather() {
    // =====================================================
    // GET WEBSITE LANGUAGE
    // =====================================================

    const { language } = useLanguage();

    // =====================================================
    // TEMPERATURE UNIT
    // =====================================================

    const [temperatureUnit, setTemperatureUnit] = useState(
        localStorage.getItem("temperatureUnit") || "C"
    );

    // =====================================================
    // TRANSLATIONS
    // =====================================================

    const translations = {
        English: {
            title: "Live Weather",
            subtitle:
                "Check current weather conditions for any city or use your current location.",
            cityPlaceholder: "Enter City",
            getWeather: "Get Weather",
            loading: "Loading...",
            useLocation: "Use My Location",
            detectingLocation: "Detecting Location...",
            humidity: "Humidity",
            windSpeed: "Wind Speed",
            locationNotSupported:
                "Location services are not supported by your browser.",
            cityNotFound:
                "Could not determine your city from your location.",
            locationPermission:
                "Location permission was denied. Please allow location access in your browser.",
            locationUnavailable:
                "Your location could not be determined.",
            locationTimeout:
                "Location request timed out. Please try again.",
            locationError:
                "Unable to get your current location.",
            weatherLocationError:
                "Unable to get weather for your current location.",
            weatherError:
                "Unable to fetch weather information.",
            celsius: "Celsius",
            fahrenheit: "Fahrenheit"
        },

        Malayalam: {
            title: "തത്സമയ കാലാവസ്ഥ",
            subtitle:
                "ഏത് നഗരത്തിലെയും നിലവിലെ കാലാവസ്ഥ പരിശോധിക്കാം അല്ലെങ്കിൽ നിങ്ങളുടെ നിലവിലെ സ്ഥലം ഉപയോഗിക്കാം.",
            cityPlaceholder: "നഗരത്തിന്റെ പേര് നൽകുക",
            getWeather: "കാലാവസ്ഥ അറിയുക",
            loading: "ലോഡ് ചെയ്യുന്നു...",
            useLocation: "എന്റെ സ്ഥലം ഉപയോഗിക്കുക",
            detectingLocation: "സ്ഥലം കണ്ടെത്തുന്നു...",
            humidity: "ഈർപ്പം",
            windSpeed: "കാറ്റിന്റെ വേഗത",
            locationNotSupported:
                "നിങ്ങളുടെ ബ്രൗസറിൽ ലൊക്കേഷൻ സേവനം പിന്തുണയ്ക്കുന്നില്ല.",
            cityNotFound:
                "നിങ്ങളുടെ സ്ഥലത്തിൽ നിന്ന് നഗരം കണ്ടെത്താൻ കഴിഞ്ഞില്ല.",
            locationPermission:
                "ലൊക്കേഷൻ അനുമതി നിരസിച്ചു. നിങ്ങളുടെ ബ്രൗസറിൽ ലൊക്കേഷൻ ആക്സസ് അനുവദിക്കുക.",
            locationUnavailable:
                "നിങ്ങളുടെ സ്ഥലം കണ്ടെത്താൻ കഴിഞ്ഞില്ല.",
            locationTimeout:
                "ലൊക്കേഷൻ കണ്ടെത്താനുള്ള സമയം കഴിഞ്ഞു. വീണ്ടും ശ്രമിക്കുക.",
            locationError:
                "നിങ്ങളുടെ നിലവിലെ സ്ഥലം കണ്ടെത്താൻ കഴിഞ്ഞില്ല.",
            weatherLocationError:
                "നിങ്ങളുടെ നിലവിലെ സ്ഥലത്തേക്കുള്ള കാലാവസ്ഥ ലഭ്യമാക്കാൻ കഴിഞ്ഞില്ല.",
            weatherError:
                "കാലാവസ്ഥാ വിവരങ്ങൾ ലഭ്യമാക്കാൻ കഴിഞ്ഞില്ല.",
            celsius: "സെൽഷ്യസ്",
            fahrenheit: "ഫാരൻഹീറ്റ്"
        },

        Hindi: {
            title: "लाइव मौसम",
            subtitle:
                "किसी भी शहर की वर्तमान मौसम स्थिति देखें या अपने वर्तमान स्थान का उपयोग करें।",
            cityPlaceholder: "शहर का नाम दर्ज करें",
            getWeather: "मौसम देखें",
            loading: "लोड हो रहा है...",
            useLocation: "मेरा स्थान उपयोग करें",
            detectingLocation: "स्थान खोजा जा रहा है...",
            humidity: "नमी",
            windSpeed: "हवा की गति",
            locationNotSupported:
                "आपके ब्राउज़र में स्थान सेवा समर्थित नहीं है।",
            cityNotFound:
                "आपके स्थान से शहर का पता नहीं लगाया जा सका।",
            locationPermission:
                "स्थान की अनुमति अस्वीकार कर दी गई। कृपया अपने ब्राउज़र में स्थान की अनुमति दें।",
            locationUnavailable:
                "आपका स्थान निर्धारित नहीं किया जा सका।",
            locationTimeout:
                "स्थान अनुरोध का समय समाप्त हो गया। कृपया पुनः प्रयास करें।",
            locationError:
                "आपका वर्तमान स्थान प्राप्त नहीं किया जा सका।",
            weatherLocationError:
                "आपके वर्तमान स्थान के लिए मौसम प्राप्त नहीं किया जा सका।",
            weatherError:
                "मौसम की जानकारी प्राप्त नहीं की जा सकी।",
            celsius: "सेल्सियस",
            fahrenheit: "फ़ारेनहाइट"
        },

        Kannada: {
            title: "ತಕ್ಷಣದ ಹವಾಮಾನ",
            subtitle:
                "ಯಾವುದೇ ನಗರದ ಪ್ರಸ್ತುತ ಹವಾಮಾನವನ್ನು ಪರಿಶೀಲಿಸಿ ಅಥವಾ ನಿಮ್ಮ ಪ್ರಸ್ತುತ ಸ್ಥಳವನ್ನು ಬಳಸಿ.",
            cityPlaceholder: "ನಗರದ ಹೆಸರನ್ನು ನಮೂದಿಸಿ",
            getWeather: "ಹವಾಮಾನ ಪಡೆಯಿರಿ",
            loading: "ಲೋಡ್ ಆಗುತ್ತಿದೆ...",
            useLocation: "ನನ್ನ ಸ್ಥಳವನ್ನು ಬಳಸಿ",
            detectingLocation: "ಸ್ಥಳವನ್ನು ಪತ್ತೆಹಚ್ಚಲಾಗುತ್ತಿದೆ...",
            humidity: "ತೇವಾಂಶ",
            windSpeed: "ಗಾಳಿಯ ವೇಗ",
            locationNotSupported:
                "ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಸ್ಥಳ ಸೇವೆ ಬೆಂಬಲಿತವಾಗಿಲ್ಲ.",
            cityNotFound:
                "ನಿಮ್ಮ ಸ್ಥಳದಿಂದ ನಗರವನ್ನು ಪತ್ತೆಹಚ್ಚಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.",
            locationPermission:
                "ಸ್ಥಳ ಅನುಮತಿಯನ್ನು ನಿರಾಕರಿಸಲಾಗಿದೆ. ದಯವಿಟ್ಟು ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಸ್ಥಳ ಪ್ರವೇಶವನ್ನು ಅನುಮತಿಸಿ.",
            locationUnavailable:
                "ನಿಮ್ಮ ಸ್ಥಳವನ್ನು ಪತ್ತೆಹಚ್ಚಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.",
            locationTimeout:
                "ಸ್ಥಳ ವಿನಂತಿಯ ಸಮಯ ಮೀರಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
            locationError:
                "ನಿಮ್ಮ ಪ್ರಸ್ತುತ ಸ್ಥಳವನ್ನು ಪಡೆಯಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.",
            weatherLocationError:
                "ನಿಮ್ಮ ಪ್ರಸ್ತುತ ಸ್ಥಳದ ಹವಾಮಾನವನ್ನು ಪಡೆಯಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.",
            weatherError:
                "ಹವಾಮಾನ ಮಾಹಿತಿಯನ್ನು ಪಡೆಯಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.",
            celsius: "ಸೆಲ್ಸಿಯಸ್",
            fahrenheit: "ಫಾರೆನ್‌ಹೀಟ್"
        },

        Tamil: {
            title: "நேரடி வானிலை",
            subtitle:
                "எந்த நகரத்தின் தற்போதைய வானிலையையும் பார்க்கலாம் அல்லது உங்கள் தற்போதைய இருப்பிடத்தைப் பயன்படுத்தலாம்.",
            cityPlaceholder: "நகரத்தின் பெயரை உள்ளிடவும்",
            getWeather: "வானிலையைப் பெறுக",
            loading: "ஏற்றப்படுகிறது...",
            useLocation: "எனது இருப்பிடத்தைப் பயன்படுத்தவும்",
            detectingLocation: "இருப்பிடம் கண்டறியப்படுகிறது...",
            humidity: "ஈரப்பதம்",
            windSpeed: "காற்றின் வேகம்",
            locationNotSupported:
                "உங்கள் உலாவியில் இருப்பிட சேவை ஆதரிக்கப்படவில்லை.",
            cityNotFound:
                "உங்கள் இருப்பிடத்திலிருந்து நகரத்தை கண்டறிய முடியவில்லை.",
            locationPermission:
                "இருப்பிட அனுமதி மறுக்கப்பட்டது. உங்கள் உலாவியில் இருப்பிட அணுகலை அனுமதிக்கவும்.",
            locationUnavailable:
                "உங்கள் இருப்பிடத்தை கண்டறிய முடியவில்லை.",
            locationTimeout:
                "இருப்பிட கோரிக்கைக்கான நேரம் முடிந்துவிட்டது. மீண்டும் முயற்சிக்கவும்.",
            locationError:
                "உங்கள் தற்போதைய இருப்பிடத்தைப் பெற முடியவில்லை.",
            weatherLocationError:
                "உங்கள் தற்போதைய இருப்பிடத்திற்கான வானிலையைப் பெற முடியவில்லை.",
            weatherError:
                "வானிலை தகவலைப் பெற முடியவில்லை.",
            celsius: "செல்சியஸ்",
            fahrenheit: "ஃபாரன்ஹீட்"
        },

        Telugu: {
            title: "ప్రస్తుత వాతావరణం",
            subtitle:
                "ఏదైనా నగరంలోని ప్రస్తుత వాతావరణ పరిస్థితులను చూడండి లేదా మీ ప్రస్తుత స్థానాన్ని ఉపయోగించండి.",
            cityPlaceholder: "నగరాన్ని నమోదు చేయండి",
            getWeather: "వాతావరణాన్ని పొందండి",
            loading: "లోడ్ అవుతోంది...",
            useLocation: "నా స్థానాన్ని ఉపయోగించండి",
            detectingLocation: "స్థానం గుర్తించబడుతోంది...",
            humidity: "తేమ",
            windSpeed: "గాలి వేగం",
            locationNotSupported:
                "మీ బ్రౌజర్‌లో స్థాన సేవలు మద్దతు ఇవ్వబడవు.",
            cityNotFound:
                "మీ స్థానాన్ని బట్టి నగరాన్ని గుర్తించలేకపోయాము.",
            locationPermission:
                "స్థాన అనుమతి నిరాకరించబడింది. దయచేసి మీ బ్రౌజర్‌లో స్థాన ప్రాప్యతను అనుమతించండి.",
            locationUnavailable:
                "మీ స్థానాన్ని గుర్తించలేకపోయాము.",
            locationTimeout:
                "స్థాన అభ్యర్థన సమయం ముగిసింది. దయచేసి మళ్లీ ప్రయత్నించండి.",
            locationError:
                "మీ ప్రస్తుత స్థానాన్ని పొందలేకపోయాము.",
            weatherLocationError:
                "మీ ప్రస్తుత స్థానానికి వాతావరణాన్ని పొందలేకపోయాము.",
            weatherError:
                "వాతావరణ సమాచారాన్ని పొందలేకపోయాము.",
            celsius: "సెల్సియస్",
            fahrenheit: "ఫారెన్‌హీట్"
        },

        Marathi: {
            title: "थेट हवामान",
            subtitle:
                "कोणत्याही शहरातील सध्याची हवामान स्थिती तपासा किंवा आपले वर्तमान स्थान वापरा.",
            cityPlaceholder: "शहराचे नाव प्रविष्ट करा",
            getWeather: "हवामान मिळवा",
            loading: "लोड होत आहे...",
            useLocation: "माझे स्थान वापरा",
            detectingLocation: "स्थान शोधत आहे...",
            humidity: "आर्द्रता",
            windSpeed: "वाऱ्याचा वेग",
            locationNotSupported:
                "तुमच्या ब्राउझरमध्ये स्थान सेवा समर्थित नाही.",
            cityNotFound:
                "तुमच्या स्थानावरून शहर शोधता आले नाही.",
            locationPermission:
                "स्थानाची परवानगी नाकारली गेली. कृपया ब्राउझरमध्ये स्थान प्रवेशाला परवानगी द्या.",
            locationUnavailable:
                "तुमचे स्थान शोधता आले नाही.",
            locationTimeout:
                "स्थान विनंतीची वेळ संपली. कृपया पुन्हा प्रयत्न करा.",
            locationError:
                "तुमचे वर्तमान स्थान मिळवता आले नाही.",
            weatherLocationError:
                "तुमच्या वर्तमान स्थानासाठी हवामान मिळवता आले नाही.",
            weatherError:
                "हवामानाची माहिती मिळवता आली नाही.",
            celsius: "सेल्सिअस",
            fahrenheit: "फॅरेनहाइट"
        },

        Bengali: {
            title: "লাইভ আবহাওয়া",
            subtitle:
                "যেকোনো শহরের বর্তমান আবহাওয়া দেখুন অথবা আপনার বর্তমান অবস্থান ব্যবহার করুন।",
            cityPlaceholder: "শহরের নাম লিখুন",
            getWeather: "আবহাওয়া দেখুন",
            loading: "লোড হচ্ছে...",
            useLocation: "আমার অবস্থান ব্যবহার করুন",
            detectingLocation: "অবস্থান শনাক্ত করা হচ্ছে...",
            humidity: "আর্দ্রতা",
            windSpeed: "বাতাসের গতি",
            locationNotSupported:
                "আপনার ব্রাউজারে অবস্থান পরিষেবা সমর্থিত নয়।",
            cityNotFound:
                "আপনার অবস্থান থেকে শহর শনাক্ত করা যায়নি।",
            locationPermission:
                "অবস্থানের অনুমতি প্রত্যাখ্যান করা হয়েছে। অনুগ্রহ করে ব্রাউজারে অবস্থান অ্যাক্সেস অনুমতি দিন।",
            locationUnavailable:
                "আপনার অবস্থান নির্ধারণ করা যায়নি।",
            locationTimeout:
                "অবস্থান অনুরোধের সময় শেষ হয়ে গেছে। আবার চেষ্টা করুন।",
            locationError:
                "আপনার বর্তমান অবস্থান পাওয়া যায়নি।",
            weatherLocationError:
                "আপনার বর্তমান অবস্থানের আবহাওয়া পাওয়া যায়নি।",
            weatherError:
                "আবহাওয়ার তথ্য পাওয়া যায়নি।",
            celsius: "সেলসিয়াস",
            fahrenheit: "ফারেনহাইট"
        },

        Gujarati: {
            title: "લાઇવ હવામાન",
            subtitle:
                "કોઈપણ શહેરનું વર્તમાન હવામાન તપાસો અથવા તમારું વર્તમાન સ્થાન ઉપયોગ કરો.",
            cityPlaceholder: "શહેરનું નામ દાખલ કરો",
            getWeather: "હવામાન મેળવો",
            loading: "લોડ થઈ રહ્યું છે...",
            useLocation: "મારું સ્થાન વાપરો",
            detectingLocation: "સ્થાન શોધી રહ્યા છીએ...",
            humidity: "ભેજ",
            windSpeed: "પવનની ઝડપ",
            locationNotSupported:
                "તમારા બ્રાઉઝરમાં સ્થાન સેવા સપોર્ટેડ નથી.",
            cityNotFound:
                "તમારા સ્થાન પરથી શહેર શોધી શકાયું નથી.",
            locationPermission:
                "સ્થાનની પરવાનગી નકારી દેવામાં આવી છે. કૃપા કરીને બ્રાઉઝરમાં સ્થાન ઍક્સેસની મંજૂરી આપો.",
            locationUnavailable:
                "તમારું સ્થાન નક્કી કરી શકાયું નથી.",
            locationTimeout:
                "સ્થાન વિનંતીનો સમય સમાપ્ત થયો. ફરી પ્રયાસ કરો.",
            locationError:
                "તમારું વર્તમાન સ્થાન મેળવી શકાયું નથી.",
            weatherLocationError:
                "તમારા વર્તમાન સ્થાન માટે હવામાન મેળવી શકાયું નથી.",
            weatherError:
                "હવામાનની માહિતી મેળવી શકાઈ નથી.",
            celsius: "સેલ્સિયસ",
            fahrenheit: "ફેરનહાઇટ"
        },

        Punjabi: {
            title: "ਲਾਈਵ ਮੌਸਮ",
            subtitle:
                "ਕਿਸੇ ਵੀ ਸ਼ਹਿਰ ਦੀ ਮੌਜੂਦਾ ਮੌਸਮ ਸਥਿਤੀ ਵੇਖੋ ਜਾਂ ਆਪਣਾ ਮੌਜੂਦਾ ਸਥਾਨ ਵਰਤੋ।",
            cityPlaceholder: "ਸ਼ਹਿਰ ਦਾ ਨਾਮ ਦਰਜ ਕਰੋ",
            getWeather: "ਮੌਸਮ ਪ੍ਰਾਪਤ ਕਰੋ",
            loading: "ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ...",
            useLocation: "ਮੇਰਾ ਸਥਾਨ ਵਰਤੋ",
            detectingLocation: "ਸਥਾਨ ਲੱਭਿਆ ਜਾ ਰਿਹਾ ਹੈ...",
            humidity: "ਨਮੀ",
            windSpeed: "ਹਵਾ ਦੀ ਗਤੀ",
            locationNotSupported:
                "ਤੁਹਾਡੇ ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ ਸਥਾਨ ਸੇਵਾ ਸਮਰਥਿਤ ਨਹੀਂ ਹੈ।",
            cityNotFound:
                "ਤੁਹਾਡੇ ਸਥਾਨ ਤੋਂ ਸ਼ਹਿਰ ਦਾ ਪਤਾ ਨਹੀਂ ਲੱਗ ਸਕਿਆ।",
            locationPermission:
                "ਸਥਾਨ ਦੀ ਇਜਾਜ਼ਤ ਰੱਦ ਕਰ ਦਿੱਤੀ ਗਈ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ ਸਥਾਨ ਦੀ ਇਜਾਜ਼ਤ ਦਿਓ।",
            locationUnavailable:
                "ਤੁਹਾਡਾ ਸਥਾਨ ਨਿਰਧਾਰਤ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਿਆ।",
            locationTimeout:
                "ਸਥਾਨ ਬੇਨਤੀ ਦਾ ਸਮਾਂ ਸਮਾਪਤ ਹੋ ਗਿਆ। ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।",
            locationError:
                "ਤੁਹਾਡਾ ਮੌਜੂਦਾ ਸਥਾਨ ਪ੍ਰਾਪਤ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਿਆ।",
            weatherLocationError:
                "ਤੁਹਾਡੇ ਮੌਜੂਦਾ ਸਥਾਨ ਲਈ ਮੌਸਮ ਪ੍ਰਾਪਤ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਿਆ।",
            weatherError:
                "ਮੌਸਮ ਦੀ ਜਾਣਕਾਰੀ ਪ੍ਰਾਪਤ ਨਹੀਂ ਕੀਤੀ ਜਾ ਸਕੀ।",
            celsius: "ਸੈਲਸੀਅਸ",
            fahrenheit: "ਫਾਰਨਹੀਟ"
        },

        Odia: {
            title: "ଲାଇଭ୍ ପାଣିପାଗ",
            subtitle:
                "ଯେକୌଣସି ସହରର ବର୍ତ୍ତମାନ ପାଣିପାଗ ଯାଞ୍ଚ କରନ୍ତୁ କିମ୍ବା ଆପଣଙ୍କର ବର୍ତ୍ତମାନ ସ୍ଥାନ ବ୍ୟବହାର କରନ୍ତୁ।",
            cityPlaceholder: "ସହରର ନାମ ଲେଖନ୍ତୁ",
            getWeather: "ପାଣିପାଗ ପାଆନ୍ତୁ",
            loading: "ଲୋଡ୍ ହେଉଛି...",
            useLocation: "ମୋ ସ୍ଥାନ ବ୍ୟବହାର କରନ୍ତୁ",
            detectingLocation: "ସ୍ଥାନ ଚିହ୍ନଟ କରାଯାଉଛି...",
            humidity: "ଆର୍ଦ୍ରତା",
            windSpeed: "ପବନର ବେଗ",
            locationNotSupported:
                "ଆପଣଙ୍କ ବ୍ରାଉଜରରେ ସ୍ଥାନ ସେବା ସମର୍ଥିତ ନୁହେଁ।",
            cityNotFound:
                "ଆପଣଙ୍କ ସ୍ଥାନରୁ ସହର ଚିହ୍ନଟ କରିହେଲା ନାହିଁ।",
            locationPermission:
                "ସ୍ଥାନ ଅନୁମତି ମନା କରାଯାଇଛି। ଦୟାକରି ବ୍ରାଉଜରରେ ସ୍ଥାନ ଅନୁମତି ଦିଅନ୍ତୁ।",
            locationUnavailable:
                "ଆପଣଙ୍କ ସ୍ଥାନ ନିର୍ଣ୍ଣୟ କରିହେଲା ନାହିଁ।",
            locationTimeout:
                "ସ୍ଥାନ ଅନୁରୋଧର ସମୟ ସମାପ୍ତ ହୋଇଛି। ପୁନର୍ବାର ଚେଷ୍ଟା କରନ୍ତୁ।",
            locationError:
                "ଆପଣଙ୍କ ବର୍ତ୍ତମାନ ସ୍ଥାନ ପାଇବା ସମ୍ଭବ ହେଲା ନାହିଁ।",
            weatherLocationError:
                "ଆପଣଙ୍କ ବର୍ତ୍ତମାନ ସ୍ଥାନ ପାଇଁ ପାଣିପାଗ ପାଇବା ସମ୍ଭବ ହେଲା ନାହିଁ।",
            weatherError:
                "ପାଣିପାଗ ସୂଚନା ପାଇବା ସମ୍ଭବ ହେଲା ନାହିଁ।",
            celsius: "ସେଲସିୟସ",
            fahrenheit: "ଫାରେନହାଇଟ"
        }
    };

    // =====================================================
    // CURRENT LANGUAGE
    // =====================================================

    const text =
        translations[language] || translations.English;

    // =====================================================
    // STATES
    // =====================================================

    const [city, setCity] = useState("");
    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(false);
    const [locationLoading, setLocationLoading] = useState(false);
    const [error, setError] = useState("");

    // =====================================================
    // TEMPERATURE CONVERSION
    // =====================================================

    const getTemperature = (celsius) => {
        const value = Number(celsius);

        if (Number.isNaN(value)) {
            return celsius;
        }

        if (temperatureUnit === "F") {
            return ((value * 9) / 5 + 32).toFixed(1);
        }

        return value.toFixed(1);
    };

    // =====================================================
    // CHANGE TEMPERATURE UNIT
    // =====================================================

    const changeTemperatureUnit = (unit) => {
        setTemperatureUnit(unit);
        localStorage.setItem("temperatureUnit", unit);
    };

    // =====================================================
    // GET WEATHER BY CITY
    // =====================================================

    const getWeather = async () => {
        if (!city.trim()) {
            setError(text.weatherError);
            return;
        }

        setLoading(true);
        setError("");
        setWeather(null);

        try {
            const response = await axios.get(
                `http://127.0.0.1:8000/weather?city=${encodeURIComponent(
                    city.trim()
                )}`
            );

            console.log("Weather response:", response.data);

            setWeather(response.data);
        } catch (err) {
            console.error("Weather error:", err);

            setError(
                err.response?.data?.detail ||
                    text.weatherError
            );
        } finally {
            setLoading(false);
        }
    };

    // =====================================================
    // USE CURRENT LOCATION
    // =====================================================

    const useMyLocation = () => {
        setError("");

        if (!navigator.geolocation) {
            setError(text.locationNotSupported);
            return;
        }

        setLocationLoading(true);
        setWeather(null);

        navigator.geolocation.getCurrentPosition(
            async (position) => {
                const latitude =
                    position.coords.latitude;

                const longitude =
                    position.coords.longitude;

                try {
                    // =================================================
                    // REVERSE GEOCODING
                    // =================================================

                    const locationResponse =
                        await axios.get(
                            "https://nominatim.openstreetmap.org/reverse",
                            {
                                params: {
                                    lat: latitude,
                                    lon: longitude,
                                    format: "json"
                                },
                                headers: {
                                    "Accept-Language": "en"
                                }
                            }
                        );

                    const address =
                        locationResponse.data.address || {};

                    const detectedCity =
                        address.city ||
                        address.town ||
                        address.village ||
                        address.municipality ||
                        address.county;

                    if (!detectedCity) {
                        setError(text.cityNotFound);
                        setLocationLoading(false);
                        return;
                    }

                    setCity(detectedCity);

                    // =================================================
                    // GET WEATHER FOR DETECTED CITY
                    // =================================================

                    const weatherResponse =
                        await axios.get(
                            `http://127.0.0.1:8000/weather?city=${encodeURIComponent(
                                detectedCity
                            )}`
                        );

                    setWeather(weatherResponse.data);
                } catch (err) {
                    console.error(
                        "Location weather error:",
                        err
                    );

                    setError(
                        err.response?.data?.detail ||
                            text.weatherLocationError
                    );
                } finally {
                    setLocationLoading(false);
                }
            },

            // =================================================
            // LOCATION ERROR
            // =================================================

            (locationError) => {
                console.error(
                    "Location error:",
                    locationError
                );

                setLocationLoading(false);

                if (locationError.code === 1) {
                    setError(
                        text.locationPermission
                    );
                } else if (locationError.code === 2) {
                    setError(
                        text.locationUnavailable
                    );
                } else if (locationError.code === 3) {
                    setError(
                        text.locationTimeout
                    );
                } else {
                    setError(text.locationError);
                }
            },

            // =================================================
            // LOCATION OPTIONS
            // =================================================

            {
                enableHighAccuracy: true,
                timeout: 15000,
                maximumAge: 0
            }
        );
    };

    // =====================================================
    // UI
    // =====================================================

    return (
        <div className="weather-container">

            {/* =================================================
                PAGE TITLE
            ================================================= */}

            <h1>
                🌦 {text.title}
            </h1>

            <p className="weather-subtitle">
                {text.subtitle}
            </p>

            {/* =================================================
                CITY SEARCH
            ================================================= */}

            <div className="weather-search">

                <input
                    type="text"
                    placeholder={text.cityPlaceholder}
                    value={city}
                    onChange={(e) => {
                        setCity(e.target.value);
                        setError("");
                    }}
                    onKeyDown={(e) => {
                        if (e.key === "Enter") {
                            getWeather();
                        }
                    }}
                />

                <button
                    onClick={getWeather}
                    disabled={
                        loading ||
                        locationLoading
                    }
                >
                    {loading
                        ? text.loading
                        : text.getWeather}
                </button>

            </div>

            {/* =================================================
                CURRENT LOCATION
            ================================================= */}

            <div className="location-section">

                <button
                    className="location-button"
                    onClick={useMyLocation}
                    disabled={
                        loading ||
                        locationLoading
                    }
                >
                    {locationLoading
                        ? `📍 ${text.detectingLocation}`
                        : `📍 ${text.useLocation}`}
                </button>

            </div>

            {/* =================================================
                TEMPERATURE UNIT
            ================================================= */}

            <div className="temperature-unit-section">

                <button
                    type="button"
                    className={
                        temperatureUnit === "C"
                            ? "unit-button active"
                            : "unit-button"
                    }
                    onClick={() =>
                        changeTemperatureUnit("C")
                    }
                >
                    °C
                </button>

                <button
                    type="button"
                    className={
                        temperatureUnit === "F"
                            ? "unit-button active"
                            : "unit-button"
                    }
                    onClick={() =>
                        changeTemperatureUnit("F")
                    }
                >
                    °F
                </button>

            </div>

            {/* =================================================
                ERROR
            ================================================= */}

            {error && (
                <div className="weather-error">
                    ⚠️ {error}
                </div>
            )}

            {/* =================================================
                WEATHER RESULT
            ================================================= */}

            {weather && (
                <div className="weather-card">

                    {/* =================================================
                        CARD HEADER
                    ================================================= */}

                    <div className="weather-card-header">

                        <h2>
                            📍 {weather.city}
                        </h2>

                    </div>

                    {/* =================================================
                        MAIN WEATHER
                    ================================================= */}

                    <div className="weather-main">

                        {/* TEMPERATURE */}

                        <div className="temperature">

                            🌡️

                            <strong>
                                {getTemperature(
                                    weather.temperature
                                )}
                            </strong>

                            <span>
                                °{temperatureUnit}
                            </span>

                        </div>

                        {/* CONDITION */}

                        <div className="condition">

                            ☁️

                            <span>
                                {weather.condition}
                            </span>

                        </div>

                    </div>

                    {/* =================================================
                        WEATHER DETAILS
                    ================================================= */}

                    <div className="weather-details">

                        {/* HUMIDITY */}

                        <div className="weather-detail">

                            <span>
                                💧
                            </span>

                            <div>

                                <small>
                                    {text.humidity}
                                </small>

                                <strong>
                                    {weather.humidity}%
                                </strong>

                            </div>

                        </div>

                        {/* WIND */}

                        <div className="weather-detail">

                            <span>
                                🌬️
                            </span>

                            <div>

                                <small>
                                    {text.windSpeed}
                                </small>

                                <strong>
                                    {weather.wind_speed} m/s
                                </strong>

                            </div>

                        </div>

                    </div>

                </div>
            )}

        </div>
    );
}

export default Weather;