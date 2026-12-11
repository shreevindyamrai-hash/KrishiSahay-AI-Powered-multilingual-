import { useState } from "react";
import axios from "axios";

import {
    FaChartLine,
    FaSearch,
    FaMapMarkerAlt,
    FaRupeeSign,
    FaExternalLinkAlt
} from "react-icons/fa";

import "../styles/Market.css";

import { useLanguage } from "../context/LanguageContext";


function Market() {

    // =====================================================
    // WEBSITE LANGUAGE
    // =====================================================

    const { language } = useLanguage();


    // =====================================================
    // TRANSLATIONS
    // =====================================================

    const translations = {

        // =================================================
        // ENGLISH
        // =================================================

        English: {

            label:
                "KRISHISAHAY • MARKET",

            title:
                "Mandi",

            titleStrong:
                "Prices",

            subtitle:
                "Check agricultural market prices before deciding where and when to sell your crop.",

            placeholder:
                "Enter crop name e.g. Tomato, Rice, Onion",

            checkPrice:
                "Check Price",

            searching:
                "Searching...",

            checking:
                "Checking available market prices...",

            availablePrices:
                "Available Mandi Prices",

            market:
                "Market",

            minimum:
                "Minimum",

            maximum:
                "Maximum",

            quintal:
                "/ quintal",

            priceDate:
                "Price date:",

            availableDate:
                "Available date",

            governmentSource:
                "GOVERNMENT SOURCE",

            officialTitle:
                "Latest Official Mandi Prices",

            officialDescription:
                "For the latest available agricultural market prices, visit the official Government of India market portal.",

            officialButton:
                "View Official Market Prices",

            searchCrop:
                "Search for a crop",

            searchDescription:
                "Enter a crop name above to view available mandi prices.",

            emptyCrop:
                "Please enter a crop name.",

            noPrice:
                "No market price found for this crop.",

            unexpected:
                "Unexpected response received from server.",

            backend:
                "Backend server is not responding. Please make sure FastAPI is running.",

            unable:
                "Unable to fetch market prices."

        },


        // =================================================
        // MALAYALAM
        // =================================================

        Malayalam: {

            label:
                "KRISHISAHAY • മാർക്കറ്റ്",

            title:
                "മണ്ടി",

            titleStrong:
                "വിലകൾ",

            subtitle:
                "നിങ്ങളുടെ വിള എപ്പോൾ, എവിടെ വിൽക്കണമെന്ന് തീരുമാനിക്കുന്നതിന് മുമ്പ് കാർഷിക വിപണി വിലകൾ പരിശോധിക്കുക.",

            placeholder:
                "വിളയുടെ പേര് നൽകുക ഉദാ: തക്കാളി, അരി, ഉള്ളി",

            checkPrice:
                "വില പരിശോധിക്കുക",

            searching:
                "തിരയുന്നു...",

            checking:
                "ലഭ്യമായ വിപണി വിലകൾ പരിശോധിക്കുന്നു...",

            availablePrices:
                "ലഭ്യമായ മണ്ടി വിലകൾ",

            market:
                "വിപണി",

            minimum:
                "കുറഞ്ഞ വില",

            maximum:
                "പരമാവധി വില",

            quintal:
                "/ ക്വിന്റൽ",

            priceDate:
                "വില തീയതി:",

            availableDate:
                "ലഭ്യമായ തീയതി",

            governmentSource:
                "സർക്കാർ ഉറവിടം",

            officialTitle:
                "ഏറ്റവും പുതിയ ഔദ്യോഗിക മണ്ടി വിലകൾ",

            officialDescription:
                "ഏറ്റവും പുതിയ കാർഷിക വിപണി വിലകൾക്കായി ഇന്ത്യാ സർക്കാരിന്റെ ഔദ്യോഗിക മാർക്കറ്റ് പോർട്ടൽ സന്ദർശിക്കുക.",

            officialButton:
                "ഔദ്യോഗിക വിപണി വിലകൾ കാണുക",

            searchCrop:
                "ഒരു വിള തിരയുക",

            searchDescription:
                "ലഭ്യമായ മണ്ടി വിലകൾ കാണുന്നതിന് മുകളിൽ വിളയുടെ പേര് നൽകുക.",

            emptyCrop:
                "ദയവായി വിളയുടെ പേര് നൽകുക.",

            noPrice:
                "ഈ വിളയ്ക്ക് വിപണി വില കണ്ടെത്താനായില്ല.",

            unexpected:
                "സെർവറിൽ നിന്ന് പ്രതീക്ഷിക്കാത്ത പ്രതികരണം ലഭിച്ചു.",

            backend:
                "ബാക്കെൻഡ് സെർവർ പ്രതികരിക്കുന്നില്ല. FastAPI പ്രവർത്തിക്കുന്നുണ്ടെന്ന് ഉറപ്പാക്കുക.",

            unable:
                "വിപണി വില ലഭ്യമാക്കാൻ കഴിഞ്ഞില്ല."

        },


        // =================================================
        // HINDI
        // =================================================

        Hindi: {

            label:
                "KRISHISAHAY • बाज़ार",

            title:
                "मंडी",

            titleStrong:
                "कीमतें",

            subtitle:
                "अपनी फसल को कब और कहाँ बेचना है, यह तय करने से पहले कृषि बाजार की कीमतें देखें।",

            placeholder:
                "फसल का नाम दर्ज करें जैसे टमाटर, चावल, प्याज",

            checkPrice:
                "कीमत देखें",

            searching:
                "खोजा जा रहा है...",

            checking:
                "उपलब्ध बाजार कीमतें जांची जा रही हैं...",

            availablePrices:
                "उपलब्ध मंडी कीमतें",

            market:
                "बाजार",

            minimum:
                "न्यूनतम",

            maximum:
                "अधिकतम",

            quintal:
                "/ क्विंटल",

            priceDate:
                "कीमत की तारीख:",

            availableDate:
                "उपलब्ध तारीख",

            governmentSource:
                "सरकारी स्रोत",

            officialTitle:
                "नवीनतम आधिकारिक मंडी कीमतें",

            officialDescription:
                "नवीनतम उपलब्ध कृषि बाजार कीमतों के लिए भारत सरकार के आधिकारिक बाजार पोर्टल पर जाएं।",

            officialButton:
                "आधिकारिक बाजार कीमतें देखें",

            searchCrop:
                "फसल खोजें",

            searchDescription:
                "उपलब्ध मंडी कीमतें देखने के लिए ऊपर फसल का नाम दर्ज करें।",

            emptyCrop:
                "कृपया फसल का नाम दर्ज करें।",

            noPrice:
                "इस फसल के लिए बाजार कीमत नहीं मिली।",

            unexpected:
                "सर्वर से अप्रत्याशित प्रतिक्रिया प्राप्त हुई।",

            backend:
                "बैकएंड सर्वर प्रतिक्रिया नहीं दे रहा है। कृपया सुनिश्चित करें कि FastAPI चल रहा है।",

            unable:
                "बाजार कीमत प्राप्त नहीं की जा सकी।"

        },


        // =================================================
        // KANNADA
        // =================================================

        Kannada: {

            label:
                "KRISHISAHAY • ಮಾರುಕಟ್ಟೆ",

            title:
                "ಮಂಡಿ",

            titleStrong:
                "ಬೆಲೆಗಳು",

            subtitle:
                "ನಿಮ್ಮ ಬೆಳೆಯನ್ನು ಯಾವಾಗ ಮತ್ತು ಎಲ್ಲಿ ಮಾರಾಟ ಮಾಡಬೇಕು ಎಂದು ನಿರ್ಧರಿಸುವ ಮೊದಲು ಕೃಷಿ ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.",

            placeholder:
                "ಬೆಳೆಯ ಹೆಸರನ್ನು ನಮೂದಿಸಿ ಉದಾ: ಟೊಮೇಟೊ, ಅಕ್ಕಿ, ಈರುಳ್ಳಿ",

            checkPrice:
                "ಬೆಲೆ ಪರಿಶೀಲಿಸಿ",

            searching:
                "ಹುಡುಕಲಾಗುತ್ತಿದೆ...",

            checking:
                "ಲಭ್ಯವಿರುವ ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳನ್ನು ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ...",

            availablePrices:
                "ಲಭ್ಯವಿರುವ ಮಂಡಿ ಬೆಲೆಗಳು",

            market:
                "ಮಾರುಕಟ್ಟೆ",

            minimum:
                "ಕನಿಷ್ಠ",

            maximum:
                "ಗರಿಷ್ಠ",

            quintal:
                "/ ಕ್ವಿಂಟಲ್",

            priceDate:
                "ಬೆಲೆ ದಿನಾಂಕ:",

            availableDate:
                "ಲಭ್ಯವಿರುವ ದಿನಾಂಕ",

            governmentSource:
                "ಸರ್ಕಾರಿ ಮೂಲ",

            officialTitle:
                "ಇತ್ತೀಚಿನ ಅಧಿಕೃತ ಮಂಡಿ ಬೆಲೆಗಳು",

            officialDescription:
                "ಇತ್ತೀಚಿನ ಕೃಷಿ ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳಿಗಾಗಿ ಭಾರತ ಸರ್ಕಾರದ ಅಧಿಕೃತ ಮಾರುಕಟ್ಟೆ ಪೋರ್ಟಲ್‌ಗೆ ಭೇಟಿ ನೀಡಿ.",

            officialButton:
                "ಅಧಿಕೃತ ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳನ್ನು ನೋಡಿ",

            searchCrop:
                "ಬೆಳೆಯನ್ನು ಹುಡುಕಿ",

            searchDescription:
                "ಲಭ್ಯವಿರುವ ಮಂಡಿ ಬೆಲೆಗಳನ್ನು ನೋಡಲು ಮೇಲಿನ ಭಾಗದಲ್ಲಿ ಬೆಳೆಯ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.",

            emptyCrop:
                "ದಯವಿಟ್ಟು ಬೆಳೆಯ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.",

            noPrice:
                "ಈ ಬೆಳೆಗೆ ಮಾರುಕಟ್ಟೆ ಬೆಲೆ ಕಂಡುಬಂದಿಲ್ಲ.",

            unexpected:
                "ಸರ್ವರ್‌ನಿಂದ ನಿರೀಕ್ಷಿಸದ ಪ್ರತಿಕ್ರಿಯೆ ಬಂದಿದೆ.",

            backend:
                "ಬ್ಯಾಕೆಂಡ್ ಸರ್ವರ್ ಪ್ರತಿಕ್ರಿಯಿಸುತ್ತಿಲ್ಲ. FastAPI ಚಾಲನೆಯಲ್ಲಿದೆ ಎಂದು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.",

            unable:
                "ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳನ್ನು ಪಡೆಯಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ."

        },


        // =================================================
        // TAMIL
        // =================================================

        Tamil: {

            label:
                "KRISHISAHAY • சந்தை",

            title:
                "மண்டி",

            titleStrong:
                "விலைகள்",

            subtitle:
                "உங்கள் பயிரை எப்போது, எங்கு விற்க வேண்டும் என்பதை தீர்மானிக்கும் முன் விவசாய சந்தை விலைகளைப் பார்க்கவும்.",

            placeholder:
                "பயிரின் பெயரை உள்ளிடவும் எ.கா: தக்காளி, அரிசி, வெங்காயம்",

            checkPrice:
                "விலையைப் பார்க்கவும்",

            searching:
                "தேடுகிறது...",

            checking:
                "கிடைக்கக்கூடிய சந்தை விலைகள் சரிபார்க்கப்படுகின்றன...",

            availablePrices:
                "கிடைக்கக்கூடிய மண்டி விலைகள்",

            market:
                "சந்தை",

            minimum:
                "குறைந்தபட்சம்",

            maximum:
                "அதிகபட்சம்",

            quintal:
                "/ குவிண்டால்",

            priceDate:
                "விலை தேதி:",

            availableDate:
                "கிடைக்கக்கூடிய தேதி",

            governmentSource:
                "அரசாங்க ஆதாரம்",

            officialTitle:
                "சமீபத்திய அதிகாரப்பூர்வ மண்டி விலைகள்",

            officialDescription:
                "சமீபத்திய விவசாய சந்தை விலைகளுக்கு இந்திய அரசின் அதிகாரப்பூர்வ சந்தை இணையதளத்தைப் பார்வையிடவும்.",

            officialButton:
                "அதிகாரப்பூர்வ சந்தை விலைகளைப் பார்க்கவும்",

            searchCrop:
                "பயிரைத் தேடுங்கள்",

            searchDescription:
                "கிடைக்கக்கூடிய மண்டி விலைகளைப் பார்க்க மேலே பயிரின் பெயரை உள்ளிடவும்.",

            emptyCrop:
                "தயவுசெய்து பயிரின் பெயரை உள்ளிடவும்.",

            noPrice:
                "இந்தப் பயிருக்கான சந்தை விலை கிடைக்கவில்லை.",

            unexpected:
                "சேவையகத்திலிருந்து எதிர்பாராத பதில் கிடைத்தது.",

            backend:
                "பின்தள சேவையகம் பதிலளிக்கவில்லை. FastAPI இயங்குகிறது என்பதை உறுதிப்படுத்தவும்.",

            unable:
                "சந்தை விலைகளைப் பெற முடியவில்லை."

        },


        // =================================================
        // TELUGU
        // =================================================

        Telugu: {

            label:
                "KRISHISAHAY • మార్కెట్",

            title:
                "మండి",

            titleStrong:
                "ధరలు",

            subtitle:
                "మీ పంటను ఎప్పుడు మరియు ఎక్కడ విక్రయించాలో నిర్ణయించే ముందు వ్యవసాయ మార్కెట్ ధరలను తనిఖీ చేయండి.",

            placeholder:
                "పంట పేరు నమోదు చేయండి ఉదా: టమోటా, బియ్యం, ఉల్లిపాయ",

            checkPrice:
                "ధరను తనిఖీ చేయండి",

            searching:
                "వెతుకుతోంది...",

            checking:
                "అందుబాటులో ఉన్న మార్కెట్ ధరలను తనిఖీ చేస్తోంది...",

            availablePrices:
                "అందుబాటులో ఉన్న మండి ధరలు",

            market:
                "మార్కెట్",

            minimum:
                "కనిష్ట",

            maximum:
                "గరిష్ట",

            quintal:
                "/ క్వింటాల్",

            priceDate:
                "ధర తేదీ:",

            availableDate:
                "అందుబాటులో ఉన్న తేదీ",

            governmentSource:
                "ప్రభుత్వ మూలం",

            officialTitle:
                "తాజా అధికారిక మండి ధరలు",

            officialDescription:
                "తాజా వ్యవసాయ మార్కెట్ ధరల కోసం భారత ప్రభుత్వ అధికారిక మార్కెట్ పోర్టల్‌ను సందర్శించండి.",

            officialButton:
                "అధికారిక మార్కెట్ ధరలను చూడండి",

            searchCrop:
                "పంటను శోధించండి",

            searchDescription:
                "అందుబాటులో ఉన్న మండి ధరలను చూడటానికి పైన పంట పేరు నమోదు చేయండి.",

            emptyCrop:
                "దయచేసి పంట పేరు నమోదు చేయండి.",

            noPrice:
                "ఈ పంటకు మార్కెట్ ధర కనుగొనబడలేదు.",

            unexpected:
                "సర్వర్ నుండి ఊహించని ప్రతిస్పందన వచ్చింది.",

            backend:
                "బ్యాకెండ్ సర్వర్ స్పందించడం లేదు. FastAPI నడుస్తోందని నిర్ధారించుకోండి.",

            unable:
                "మార్కెట్ ధరలను పొందడం సాధ్యం కాలేదు."

        },


        // =================================================
        // MARATHI
        // =================================================

        Marathi: {

            label:
                "KRISHISAHAY • बाजार",

            title:
                "मंडी",

            titleStrong:
                "भाव",

            subtitle:
                "आपले पीक कधी आणि कुठे विकायचे हे ठरवण्यापूर्वी कृषी बाजारातील भाव तपासा.",

            placeholder:
                "पिकाचे नाव प्रविष्ट करा उदा. टोमॅटो, तांदूळ, कांदा",

            checkPrice:
                "भाव तपासा",

            searching:
                "शोधत आहे...",

            checking:
                "उपलब्ध बाजारभाव तपासत आहे...",

            availablePrices:
                "उपलब्ध मंडी भाव",

            market:
                "बाजार",

            minimum:
                "किमान",

            maximum:
                "कमाल",

            quintal:
                "/ क्विंटल",

            priceDate:
                "भावाची तारीख:",

            availableDate:
                "उपलब्ध तारीख",

            governmentSource:
                "सरकारी स्रोत",

            officialTitle:
                "नवीनतम अधिकृत मंडी भाव",

            officialDescription:
                "नवीनतम कृषी बाजारभावांसाठी भारत सरकारच्या अधिकृत बाजार पोर्टलला भेट द्या.",

            officialButton:
                "अधिकृत बाजारभाव पहा",

            searchCrop:
                "पीक शोधा",

            searchDescription:
                "उपलब्ध मंडी भाव पाहण्यासाठी वर पिकाचे नाव प्रविष्ट करा.",

            emptyCrop:
                "कृपया पिकाचे नाव प्रविष्ट करा.",

            noPrice:
                "या पिकासाठी बाजारभाव सापडला नाही.",

            unexpected:
                "सर्व्हरकडून अनपेक्षित प्रतिसाद मिळाला.",

            backend:
                "बॅकएंड सर्व्हर प्रतिसाद देत नाही. FastAPI चालू आहे याची खात्री करा.",

            unable:
                "बाजारभाव मिळवता आला नाही."

        },


        // =================================================
        // BENGALI
        // =================================================

        Bengali: {

            label:
                "KRISHISAHAY • বাজার",

            title:
                "মাণ্ডি",

            titleStrong:
                "দাম",

            subtitle:
                "আপনার ফসল কখন এবং কোথায় বিক্রি করবেন তা সিদ্ধান্ত নেওয়ার আগে কৃষি বাজারের দাম পরীক্ষা করুন।",

            placeholder:
                "ফসলের নাম লিখুন যেমন টমেটো, চাল, পেঁয়াজ",

            checkPrice:
                "দাম দেখুন",

            searching:
                "খোঁজা হচ্ছে...",

            checking:
                "উপলব্ধ বাজারের দাম পরীক্ষা করা হচ্ছে...",

            availablePrices:
                "উপলব্ধ মাণ্ডি দাম",

            market:
                "বাজার",

            minimum:
                "সর্বনিম্ন",

            maximum:
                "সর্বোচ্চ",

            quintal:
                "/ কুইন্টাল",

            priceDate:
                "দামের তারিখ:",

            availableDate:
                "উপলব্ধ তারিখ",

            governmentSource:
                "সরকারি উৎস",

            officialTitle:
                "সর্বশেষ সরকারি মাণ্ডি দাম",

            officialDescription:
                "সর্বশেষ কৃষি বাজারের দামের জন্য ভারত সরকারের সরকারি বাজার পোর্টাল দেখুন।",

            officialButton:
                "সরকারি বাজারের দাম দেখুন",

            searchCrop:
                "একটি ফসল খুঁজুন",

            searchDescription:
                "উপলব্ধ মাণ্ডি দাম দেখতে উপরে ফসলের নাম লিখুন।",

            emptyCrop:
                "অনুগ্রহ করে ফসলের নাম লিখুন।",

            noPrice:
                "এই ফসলের জন্য কোনো বাজার মূল্য পাওয়া যায়নি।",

            unexpected:
                "সার্ভার থেকে অপ্রত্যাশিত প্রতিক্রিয়া পাওয়া গেছে।",

            backend:
                "ব্যাকএন্ড সার্ভার সাড়া দিচ্ছে না। FastAPI চলছে কিনা নিশ্চিত করুন।",

            unable:
                "বাজারের দাম পাওয়া যায়নি।"

        },


        // =================================================
        // GUJARATI
        // =================================================

        Gujarati: {

            label:
                "KRISHISAHAY • બજાર",

            title:
                "મંડી",

            titleStrong:
                "ભાવ",

            subtitle:
                "તમારા પાકને ક્યારે અને ક્યાં વેચવો તે નક્કી કરતા પહેલા કૃષિ બજારના ભાવ તપાસો.",

            placeholder:
                "પાકનું નામ દાખલ કરો જેમ કે ટામેટા, ચોખા, ડુંગળી",

            checkPrice:
                "ભાવ તપાસો",

            searching:
                "શોધી રહ્યા છીએ...",

            checking:
                "ઉપલબ્ધ બજાર ભાવ તપાસી રહ્યા છીએ...",

            availablePrices:
                "ઉપલબ્ધ મંડી ભાવ",

            market:
                "બજાર",

            minimum:
                "ન્યૂનતમ",

            maximum:
                "મહત્તમ",

            quintal:
                "/ ક્વિન્ટલ",

            priceDate:
                "ભાવ તારીખ:",

            availableDate:
                "ઉપલબ્ધ તારીખ",

            governmentSource:
                "સરકારી સ્ત્રોત",

            officialTitle:
                "નવીનતમ સત્તાવાર મંડી ભાવ",

            officialDescription:
                "નવીનતમ કૃષિ બજાર ભાવ માટે ભારત સરકારના સત્તાવાર બજાર પોર્ટલની મુલાકાત લો.",

            officialButton:
                "સત્તાવાર બજાર ભાવ જુઓ",

            searchCrop:
                "પાક શોધો",

            searchDescription:
                "ઉપલબ્ધ મંડી ભાવ જોવા માટે ઉપર પાકનું નામ દાખલ કરો.",

            emptyCrop:
                "કૃપા કરીને પાકનું નામ દાખલ કરો.",

            noPrice:
                "આ પાક માટે બજાર ભાવ મળ્યો નથી.",

            unexpected:
                "સર્વર તરફથી અનપેક્ષિત પ્રતિસાદ મળ્યો.",

            backend:
                "બેકએન્ડ સર્વર પ્રતિસાદ આપી રહ્યું નથી. કૃપા કરીને ખાતરી કરો કે FastAPI ચાલી રહ્યું છે.",

            unable:
                "બજાર ભાવ મેળવવામાં અસમર્થ."

        },


        // =================================================
        // PUNJABI
        // =================================================

        Punjabi: {

            label:
                "KRISHISAHAY • ਮਾਰਕੀਟ",

            title:
                "ਮੰਡੀ",

            titleStrong:
                "ਕੀਮਤਾਂ",

            subtitle:
                "ਆਪਣੀ ਫਸਲ ਕਦੋਂ ਅਤੇ ਕਿੱਥੇ ਵੇਚਣੀ ਹੈ ਇਹ ਫੈਸਲਾ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਖੇਤੀਬਾੜੀ ਮੰਡੀ ਦੀਆਂ ਕੀਮਤਾਂ ਦੀ ਜਾਂਚ ਕਰੋ।",

            placeholder:
                "ਫਸਲ ਦਾ ਨਾਮ ਦਰਜ ਕਰੋ ਜਿਵੇਂ ਟਮਾਟਰ, ਚੌਲ, ਪਿਆਜ਼",

            checkPrice:
                "ਕੀਮਤ ਵੇਖੋ",

            searching:
                "ਖੋਜ ਕੀਤੀ ਜਾ ਰਹੀ ਹੈ...",

            checking:
                "ਉਪਲਬਧ ਮੰਡੀ ਕੀਮਤਾਂ ਦੀ ਜਾਂਚ ਕੀਤੀ ਜਾ ਰਹੀ ਹੈ...",

            availablePrices:
                "ਉਪਲਬਧ ਮੰਡੀ ਕੀਮਤਾਂ",

            market:
                "ਮੰਡੀ",

            minimum:
                "ਘੱਟੋ-ਘੱਟ",

            maximum:
                "ਵੱਧ ਤੋਂ ਵੱਧ",

            quintal:
                "/ ਕੁਇੰਟਲ",

            priceDate:
                "ਕੀਮਤ ਦੀ ਮਿਤੀ:",

            availableDate:
                "ਉਪਲਬਧ ਮਿਤੀ",

            governmentSource:
                "ਸਰਕਾਰੀ ਸਰੋਤ",

            officialTitle:
                "ਨਵੀਨਤਮ ਸਰਕਾਰੀ ਮੰਡੀ ਕੀਮਤਾਂ",

            officialDescription:
                "ਨਵੀਨਤਮ ਖੇਤੀਬਾੜੀ ਮੰਡੀ ਕੀਮਤਾਂ ਲਈ ਭਾਰਤ ਸਰਕਾਰ ਦੇ ਅਧਿਕਾਰਤ ਮਾਰਕੀਟ ਪੋਰਟਲ 'ਤੇ ਜਾਓ।",

            officialButton:
                "ਅਧਿਕਾਰਤ ਮੰਡੀ ਕੀਮਤਾਂ ਵੇਖੋ",

            searchCrop:
                "ਫਸਲ ਦੀ ਖੋਜ ਕਰੋ",

            searchDescription:
                "ਉਪਲਬਧ ਮੰਡੀ ਕੀਮਤਾਂ ਦੇਖਣ ਲਈ ਉੱਪਰ ਫਸਲ ਦਾ ਨਾਮ ਦਰਜ ਕਰੋ।",

            emptyCrop:
                "ਕਿਰਪਾ ਕਰਕੇ ਫਸਲ ਦਾ ਨਾਮ ਦਰਜ ਕਰੋ।",

            noPrice:
                "ਇਸ ਫਸਲ ਲਈ ਕੋਈ ਮੰਡੀ ਕੀਮਤ ਨਹੀਂ ਮਿਲੀ।",

            unexpected:
                "ਸਰਵਰ ਤੋਂ ਅਚਾਨਕ ਜਵਾਬ ਪ੍ਰਾਪਤ ਹੋਇਆ।",

            backend:
                "ਬੈਕਐਂਡ ਸਰਵਰ ਜਵਾਬ ਨਹੀਂ ਦੇ ਰਿਹਾ। ਕਿਰਪਾ ਕਰਕੇ ਯਕੀਨੀ ਬਣਾਓ ਕਿ FastAPI ਚੱਲ ਰਿਹਾ ਹੈ।",

            unable:
                "ਮੰਡੀ ਕੀਮਤ ਪ੍ਰਾਪਤ ਕਰਨ ਵਿੱਚ ਅਸਮਰੱਥ।"

        },


        // =================================================
        // ODIA
        // =================================================

        Odia: {

            label:
                "KRISHISAHAY • ବଜାର",

            title:
                "ମଣ୍ଡି",

            titleStrong:
                "ମୂଲ୍ୟ",

            subtitle:
                "ଆପଣଙ୍କ ଫସଲ କେବେ ଏବଂ କେଉଁଠାରେ ବିକ୍ରି କରିବେ ତାହା ନିର୍ଣ୍ଣୟ କରିବା ପୂର୍ବରୁ କୃଷି ବଜାର ମୂଲ୍ୟ ଯାଞ୍ଚ କରନ୍ତୁ।",

            placeholder:
                "ଫସଲର ନାମ ଲେଖନ୍ତୁ ଯଥା: ଟମାଟୋ, ଚାଉଳ, ପିଆଜ",

            checkPrice:
                "ମୂଲ୍ୟ ଯାଞ୍ଚ କରନ୍ତୁ",

            searching:
                "ଖୋଜାଯାଉଛି...",

            checking:
                "ଉପଲବ୍ଧ ବଜାର ମୂଲ୍ୟ ଯାଞ୍ଚ କରାଯାଉଛି...",

            availablePrices:
                "ଉପଲବ୍ଧ ମଣ୍ଡି ମୂଲ୍ୟ",

            market:
                "ବଜାର",

            minimum:
                "ସର୍ବନିମ୍ନ",

            maximum:
                "ସର୍ବାଧିକ",

            quintal:
                "/ କ୍ୱିଣ୍ଟାଲ",

            priceDate:
                "ମୂଲ୍ୟ ତାରିଖ:",

            availableDate:
                "ଉପଲବ୍ଧ ତାରିଖ",

            governmentSource:
                "ସରକାରୀ ଉତ୍ସ",

            officialTitle:
                "ସର୍ବଶେଷ ସରକାରୀ ମଣ୍ଡି ମୂଲ୍ୟ",

            officialDescription:
                "ସର୍ବଶେଷ କୃଷି ବଜାର ମୂଲ୍ୟ ପାଇଁ ଭାରତ ସରକାରଙ୍କ ଅଧିକୃତ ବଜାର ପୋର୍ଟାଲ୍ ପରିଦର୍ଶନ କରନ୍ତୁ।",

            officialButton:
                "ଅଧିକୃତ ବଜାର ମୂଲ୍ୟ ଦେଖନ୍ତୁ",

            searchCrop:
                "ଫସଲ ଖୋଜନ୍ତୁ",

            searchDescription:
                "ଉପଲବ୍ଧ ମଣ୍ଡି ମୂଲ୍ୟ ଦେଖିବା ପାଇଁ ଉପରେ ଫସଲର ନାମ ଲେଖନ୍ତୁ।",

            emptyCrop:
                "ଦୟାକରି ଫସଲର ନାମ ଲେଖନ୍ତୁ।",

            noPrice:
                "ଏହି ଫସଲ ପାଇଁ ବଜାର ମୂଲ୍ୟ ମିଳିଲା ନାହିଁ।",

            unexpected:
                "ସର୍ଭରରୁ ଅପ୍ରତ୍ୟାଶିତ ପ୍ରତିକ୍ରିୟା ମିଳିଛି।",

            backend:
                "ବ୍ୟାକଏଣ୍ଡ ସର୍ଭର ପ୍ରତିକ୍ରିୟା ଦେଉନାହିଁ। FastAPI ଚାଲୁଛି କି ନିଶ୍ଚିତ କରନ୍ତୁ।",

            unable:
                "ବଜାର ମୂଲ୍ୟ ପାଇବାରେ ଅସମର୍ଥ।"

        }

    };


    // =====================================================
    // CURRENT LANGUAGE TEXT
    // =====================================================

    const text =
        translations[language] ||
        translations.English;


    // =====================================================
    // STATES
    // =====================================================

    const [crop, setCrop] = useState("");

    const [prices, setPrices] = useState([]);

    const [loading, setLoading] =
        useState(false);

    const [error, setError] =
        useState("");


    // =====================================================
    // SEARCH MARKET PRICE
    // =====================================================

    const searchPrice = async (e) => {

        e.preventDefault();

        if (!crop.trim()) {

            setError(text.emptyCrop);

            return;
        }

        setLoading(true);

        setError("");

        setPrices([]);


        try {

            const response =
                await axios.get(
                    `http://127.0.0.1:8000/market/prices/${encodeURIComponent(
                        crop.trim()
                    )}`
                );


            console.log(
                "Market response:",
                response.data
            );


            if (Array.isArray(response.data)) {

                setPrices(
                    response.data
                );


                if (
                    response.data.length === 0
                ) {

                    setError(
                        text.noPrice
                    );

                }

            } else {

                setPrices([]);

                setError(
                    text.unexpected
                );

            }


        } catch (err) {

            console.error(
                "Market price error:",
                err
            );


            if (
                err.response?.data?.detail
            ) {

                setError(
                    typeof err.response.data.detail === "string"
                        ? err.response.data.detail
                        : text.unable
                );

            } else if (err.request) {

                setError(
                    text.backend
                );

            } else {

                setError(
                    text.unable
                );

            }

        } finally {

            setLoading(false);

        }

    };


    // =====================================================
    // UI
    // =====================================================

    return (

        <div className="market-page">


            {/* =================================================
                HERO
            ================================================= */}

            <section className="market-hero">

                <div className="market-icon">

                    <FaChartLine />

                </div>


                <div>

                    <span>

                        {text.label}

                    </span>


                    <h1>

                        {text.title}{" "}

                        <strong>

                            {text.titleStrong}

                        </strong>

                    </h1>


                    <p>

                        {text.subtitle}

                    </p>

                </div>

            </section>


            {/* =================================================
                SEARCH
            ================================================= */}

            <form
                className="market-search"
                onSubmit={searchPrice}
            >

                <FaSearch />


                <input
                    type="text"
                    placeholder={
                        text.placeholder
                    }
                    value={crop}
                    onChange={(e) => {

                        setCrop(
                            e.target.value
                        );

                        setError("");

                    }}
                />


                <button
                    type="submit"
                    disabled={loading}
                >

                    {loading
                        ? text.searching
                        : text.checkPrice
                    }

                </button>

            </form>


            {/* =================================================
                ERROR
            ================================================= */}

            {error && (

                <div className="market-error">

                    ⚠️ {error}

                </div>

            )}


            {/* =================================================
                LOADING
            ================================================= */}

            {loading && (

                <div className="market-loading">

                    <FaChartLine />

                    <p>

                        {text.checking}

                    </p>

                </div>

            )}


            {/* =================================================
                RESULTS
            ================================================= */}

            {!loading &&
                prices.length > 0 && (

                    <section className="market-results">

                        <h2>

                            {text.availablePrices}

                        </h2>


                        <div className="market-grid">

                            {prices.map(
                                (item, index) => (

                                    <div
                                        className="market-card"
                                        key={index}
                                    >


                                        {/* CROP */}

                                        <div className="market-card-top">

                                            <h3>

                                                {
                                                    item.commodity ||
                                                    crop
                                                }

                                            </h3>


                                            <FaChartLine />

                                        </div>


                                        {/* LOCATION */}

                                        <div className="market-location">

                                            <FaMapMarkerAlt />

                                            <span>

                                                {
                                                    item.market ||
                                                    text.market
                                                }

                                                {item.district
                                                    ? `, ${item.district}`
                                                    : ""
                                                }

                                                {item.state
                                                    ? `, ${item.state}`
                                                    : ""
                                                }

                                            </span>

                                        </div>


                                        {/* MAIN PRICE */}

                                        <div className="price-main">

                                            <FaRupeeSign />


                                            <strong>

                                                {
                                                    item.modal_price ??
                                                    "N/A"
                                                }

                                            </strong>


                                            <span>

                                                {text.quintal}

                                            </span>

                                        </div>


                                        {/* MIN / MAX */}

                                        <div className="price-range">


                                            <div>

                                                <span>

                                                    {text.minimum}

                                                </span>


                                                <strong>

                                                    ₹
                                                    {item.min_price ??
                                                        "N/A"
                                                    }

                                                </strong>

                                            </div>


                                            <div>

                                                <span>

                                                    {text.maximum}

                                                </span>


                                                <strong>

                                                    ₹
                                                    {item.max_price ??
                                                        "N/A"
                                                    }

                                                </strong>

                                            </div>


                                        </div>


                                        {/* DATE */}

                                        <small>

                                            {text.priceDate}{" "}

                                            {
                                                item.price_date ||
                                                text.availableDate
                                            }

                                        </small>


                                    </div>

                                )
                            )}

                        </div>

                    </section>

                )}


            {/* =================================================
                OFFICIAL GOVERNMENT SOURCE
            ================================================= */}

            <section className="official-market-section">


                <div className="official-market-icon">

                    <FaChartLine />

                </div>


                <div className="official-market-content">


                    <span className="official-market-label">

                        {text.governmentSource}

                    </span>


                    <h3>

                        {text.officialTitle}

                    </h3>


                    <p>

                        {text.officialDescription}

                    </p>


                    <a
                        href="https://agmarknet.gov.in/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="official-market-button"
                    >

                        {text.officialButton}

                        <FaExternalLinkAlt />

                    </a>


                </div>

            </section>


            {/* =================================================
                EMPTY
            ================================================= */}

            {!loading &&
                !error &&
                prices.length === 0 && (

                    <div className="market-empty">


                        <FaChartLine />


                        <h3>

                            {text.searchCrop}

                        </h3>


                        <p>

                            {text.searchDescription}

                        </p>


                    </div>

                )}

        </div>

    );

}


export default Market;