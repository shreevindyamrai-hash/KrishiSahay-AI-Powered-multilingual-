import { useEffect, useMemo, useState } from "react";
import axios from "axios";

import "../styles/History.css";

import { useLanguage } from "../context/LanguageContext";


function History() {

    // =====================================================
    // LANGUAGE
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

            title: "Advice History",

            description:
                "View and manage your previous AI farming recommendations.",

            totalAdvice: "Total Advice",

            cropsUsed: "Crops Used",

            todaysAdvice: "Today's Advice",

            searchPlaceholder:
                "Search crop, problem or advice...",

            allCrops: "All Crops",

            noAdviceYet: "No Advice Yet",

            noAdviceDescription:
                "Your AI farming recommendations will appear here after you request advice.",

            noMatchingAdvice:
                "No Matching Advice",

            noMatchingDescription:
                "Try another crop name or search term.",

            problem: "Problem",

            aiAdvice: "AI Advice",

            viewFullAdvice:
                "View Full Advice →",

            fullAdvice:
                "AI Farming Advice",

            loading:
                "Loading your advice history...",

            dateUnavailable:
                "Date unavailable",

            olderAdvice:
                "Older Advice",

            unableToLoad:
                "Unable to load history"

        },


        // =================================================
        // MALAYALAM
        // =================================================

        Malayalam: {

            title: "ഉപദേശ ചരിത്രം",

            description:
                "നിങ്ങളുടെ മുൻ AI കാർഷിക ശുപാർശകൾ കാണുകയും നിയന്ത്രിക്കുകയും ചെയ്യുക.",

            totalAdvice: "ആകെ ഉപദേശങ്ങൾ",

            cropsUsed: "ഉപയോഗിച്ച വിളകൾ",

            todaysAdvice: "ഇന്നത്തെ ഉപദേശങ്ങൾ",

            searchPlaceholder:
                "വിള, പ്രശ്നം അല്ലെങ്കിൽ ഉപദേശം തിരയുക...",

            allCrops: "എല്ലാ വിളകളും",

            noAdviceYet: "ഇതുവരെ ഉപദേശങ്ങളില്ല",

            noAdviceDescription:
                "നിങ്ങൾ ഉപദേശം അഭ്യർത്ഥിച്ചതിന് ശേഷം നിങ്ങളുടെ AI കാർഷിക ശുപാർശകൾ ഇവിടെ കാണിക്കും.",

            noMatchingAdvice:
                "പൊരുത്തപ്പെടുന്ന ഉപദേശങ്ങളില്ല",

            noMatchingDescription:
                "മറ്റൊരു വിളയുടെ പേരോ തിരയൽ പദമോ പരീക്ഷിക്കുക.",

            problem: "പ്രശ്നം",

            aiAdvice: "AI ഉപദേശം",

            viewFullAdvice:
                "പൂർണ്ണ ഉപദേശം കാണുക →",

            fullAdvice:
                "AI കാർഷിക ഉപദേശം",

            loading:
                "നിങ്ങളുടെ ഉപദേശ ചരിത്രം ലോഡ് ചെയ്യുന്നു...",

            dateUnavailable:
                "തീയതി ലഭ്യമല്ല",

            olderAdvice:
                "പഴയ ഉപദേശം",

            unableToLoad:
                "ചരിത്രം ലോഡ് ചെയ്യാൻ കഴിഞ്ഞില്ല"

        },


        // =================================================
        // HINDI
        // =================================================

        Hindi: {

            title: "सलाह इतिहास",

            description:
                "अपनी पिछली AI कृषि सिफारिशों को देखें और प्रबंधित करें।",

            totalAdvice: "कुल सलाह",

            cropsUsed: "उपयोग की गई फसलें",

            todaysAdvice: "आज की सलाह",

            searchPlaceholder:
                "फसल, समस्या या सलाह खोजें...",

            allCrops: "सभी फसलें",

            noAdviceYet: "अभी तक कोई सलाह नहीं",

            noAdviceDescription:
                "आपके द्वारा सलाह मांगने के बाद आपकी AI कृषि सिफारिशें यहां दिखाई देंगी।",

            noMatchingAdvice:
                "कोई मिलती-जुलती सलाह नहीं",

            noMatchingDescription:
                "कोई अन्य फसल का नाम या खोज शब्द आज़माएं।",

            problem: "समस्या",

            aiAdvice: "AI सलाह",

            viewFullAdvice:
                "पूरी सलाह देखें →",

            fullAdvice:
                "AI कृषि सलाह",

            loading:
                "आपकी सलाह का इतिहास लोड हो रहा है...",

            dateUnavailable:
                "तारीख उपलब्ध नहीं",

            olderAdvice:
                "पुरानी सलाह",

            unableToLoad:
                "इतिहास लोड नहीं किया जा सका"

        },


        // =================================================
        // KANNADA
        // =================================================

        Kannada: {

            title: "ಸಲಹೆ ಇತಿಹಾಸ",

            description:
                "ನಿಮ್ಮ ಹಿಂದಿನ AI ಕೃಷಿ ಶಿಫಾರಸುಗಳನ್ನು ವೀಕ್ಷಿಸಿ ಮತ್ತು ನಿರ್ವಹಿಸಿ.",

            totalAdvice: "ಒಟ್ಟು ಸಲಹೆಗಳು",

            cropsUsed: "ಬಳಸಿದ ಬೆಳೆಗಳು",

            todaysAdvice: "ಇಂದಿನ ಸಲಹೆಗಳು",

            searchPlaceholder:
                "ಬೆಳೆ, ಸಮಸ್ಯೆ ಅಥವಾ ಸಲಹೆಯನ್ನು ಹುಡುಕಿ...",

            allCrops: "ಎಲ್ಲಾ ಬೆಳೆಗಳು",

            noAdviceYet: "ಇನ್ನೂ ಯಾವುದೇ ಸಲಹೆಗಳಿಲ್ಲ",

            noAdviceDescription:
                "ನೀವು ಸಲಹೆಯನ್ನು ವಿನಂತಿಸಿದ ನಂತರ ನಿಮ್ಮ AI ಕೃಷಿ ಶಿಫಾರಸುಗಳು ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ.",

            noMatchingAdvice:
                "ಯಾವುದೇ ಹೊಂದಾಣಿಕೆಯ ಸಲಹೆ ಇಲ್ಲ",

            noMatchingDescription:
                "ಬೇರೆ ಬೆಳೆಯ ಹೆಸರು ಅಥವಾ ಹುಡುಕಾಟ ಪದವನ್ನು ಪ್ರಯತ್ನಿಸಿ.",

            problem: "ಸಮಸ್ಯೆ",

            aiAdvice: "AI ಸಲಹೆ",

            viewFullAdvice:
                "ಪೂರ್ಣ ಸಲಹೆ ವೀಕ್ಷಿಸಿ →",

            fullAdvice:
                "AI ಕೃಷಿ ಸಲಹೆ",

            loading:
                "ನಿಮ್ಮ ಸಲಹೆ ಇತಿಹಾಸವನ್ನು ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ...",

            dateUnavailable:
                "ದಿನಾಂಕ ಲಭ್ಯವಿಲ್ಲ",

            olderAdvice:
                "ಹಳೆಯ ಸಲಹೆ",

            unableToLoad:
                "ಇತಿಹಾಸವನ್ನು ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ"

        },


        // =================================================
        // TAMIL
        // =================================================

        Tamil: {

            title: "ஆலோசனை வரலாறு",

            description:
                "உங்கள் முந்தைய AI விவசாய பரிந்துரைகளைப் பார்த்து நிர்வகிக்கவும்.",

            totalAdvice: "மொத்த ஆலோசனைகள்",

            cropsUsed: "பயன்படுத்திய பயிர்கள்",

            todaysAdvice: "இன்றைய ஆலோசனைகள்",

            searchPlaceholder:
                "பயிர், பிரச்சனை அல்லது ஆலோசனையைத் தேடுங்கள்...",

            allCrops: "அனைத்து பயிர்கள்",

            noAdviceYet: "இன்னும் ஆலோசனைகள் இல்லை",

            noAdviceDescription:
                "நீங்கள் ஆலோசனை கோரிய பிறகு உங்கள் AI விவசாய பரிந்துரைகள் இங்கே தோன்றும்.",

            noMatchingAdvice:
                "பொருத்தமான ஆலோசனை இல்லை",

            noMatchingDescription:
                "வேறு பயிரின் பெயர் அல்லது தேடல் சொல்லை முயற்சிக்கவும்.",

            problem: "பிரச்சனை",

            aiAdvice: "AI ஆலோசனை",

            viewFullAdvice:
                "முழு ஆலோசனையைப் பார்க்கவும் →",

            fullAdvice:
                "AI விவசாய ஆலோசனை",

            loading:
                "உங்கள் ஆலோசனை வரலாறு ஏற்றப்படுகிறது...",

            dateUnavailable:
                "தேதி கிடைக்கவில்லை",

            olderAdvice:
                "பழைய ஆலோசனை",

            unableToLoad:
                "வரலாற்றை ஏற்ற முடியவில்லை"

        },


        // =================================================
        // TELUGU
        // =================================================

        Telugu: {

            title: "సలహా చరిత్ర",

            description:
                "మీ గత AI వ్యవసాయ సిఫార్సులను వీక్షించి నిర్వహించండి.",

            totalAdvice: "మొత్తం సలహాలు",

            cropsUsed: "ఉపయోగించిన పంటలు",

            todaysAdvice: "ఈరోజు సలహాలు",

            searchPlaceholder:
                "పంట, సమస్య లేదా సలహాను శోధించండి...",

            allCrops: "అన్ని పంటలు",

            noAdviceYet: "ఇంకా సలహాలు లేవు",

            noAdviceDescription:
                "మీరు సలహాను అభ్యర్థించిన తర్వాత మీ AI వ్యవసాయ సిఫార్సులు ఇక్కడ కనిపిస్తాయి.",

            noMatchingAdvice:
                "సరిపోలే సలహాలు లేవు",

            noMatchingDescription:
                "మరొక పంట పేరు లేదా శోధన పదాన్ని ప్రయత్నించండి.",

            problem: "సమస్య",

            aiAdvice: "AI సలహా",

            viewFullAdvice:
                "పూర్తి సలహాను చూడండి →",

            fullAdvice:
                "AI వ్యవసాయ సలహా",

            loading:
                "మీ సలహా చరిత్రను లోడ్ చేస్తోంది...",

            dateUnavailable:
                "తేదీ అందుబాటులో లేదు",

            olderAdvice:
                "పాత సలహా",

            unableToLoad:
                "చరిత్రను లోడ్ చేయడం సాధ్యం కాలేదు"

        },


        // =================================================
        // MARATHI
        // =================================================

        Marathi: {

            title: "सल्ला इतिहास",

            description:
                "तुमच्या मागील AI कृषी शिफारसी पहा आणि व्यवस्थापित करा.",

            totalAdvice: "एकूण सल्ले",

            cropsUsed: "वापरलेली पिके",

            todaysAdvice: "आजचे सल्ले",

            searchPlaceholder:
                "पीक, समस्या किंवा सल्ला शोधा...",

            allCrops: "सर्व पिके",

            noAdviceYet: "अद्याप कोणताही सल्ला नाही",

            noAdviceDescription:
                "तुम्ही सल्ला मागितल्यानंतर तुमच्या AI कृषी शिफारसी येथे दिसतील.",

            noMatchingAdvice:
                "जुळणारा सल्ला नाही",

            noMatchingDescription:
                "दुसरे पीक नाव किंवा शोध शब्द वापरून पहा.",

            problem: "समस्या",

            aiAdvice: "AI सल्ला",

            viewFullAdvice:
                "पूर्ण सल्ला पहा →",

            fullAdvice:
                "AI कृषी सल्ला",

            loading:
                "तुमचा सल्ला इतिहास लोड होत आहे...",

            dateUnavailable:
                "तारीख उपलब्ध नाही",

            olderAdvice:
                "जुना सल्ला",

            unableToLoad:
                "इतिहास लोड करता आला नाही"

        },


        // =================================================
        // BENGALI
        // =================================================

        Bengali: {

            title: "পরামর্শের ইতিহাস",

            description:
                "আপনার আগের AI কৃষি সুপারিশ দেখুন এবং পরিচালনা করুন।",

            totalAdvice: "মোট পরামর্শ",

            cropsUsed: "ব্যবহৃত ফসল",

            todaysAdvice: "আজকের পরামর্শ",

            searchPlaceholder:
                "ফসল, সমস্যা বা পরামর্শ খুঁজুন...",

            allCrops: "সব ফসল",

            noAdviceYet: "এখনও কোনো পরামর্শ নেই",

            noAdviceDescription:
                "আপনি পরামর্শের অনুরোধ করার পরে আপনার AI কৃষি সুপারিশগুলি এখানে দেখা যাবে।",

            noMatchingAdvice:
                "কোনো মিলযুক্ত পরামর্শ নেই",

            noMatchingDescription:
                "অন্য ফসলের নাম বা অনুসন্ধান শব্দ চেষ্টা করুন।",

            problem: "সমস্যা",

            aiAdvice: "AI পরামর্শ",

            viewFullAdvice:
                "সম্পূর্ণ পরামর্শ দেখুন →",

            fullAdvice:
                "AI কৃষি পরামর্শ",

            loading:
                "আপনার পরামর্শের ইতিহাস লোড হচ্ছে...",

            dateUnavailable:
                "তারিখ উপলব্ধ নয়",

            olderAdvice:
                "পুরনো পরামর্শ",

            unableToLoad:
                "ইতিহাস লোড করা যায়নি"

        },


        // =================================================
        // GUJARATI
        // =================================================

        Gujarati: {

            title: "સલાહ ઇતિહાસ",

            description:
                "તમારી અગાઉની AI કૃષિ ભલામણો જુઓ અને સંચાલિત કરો.",

            totalAdvice: "કુલ સલાહ",

            cropsUsed: "ઉપયોગમાં લેવાયેલા પાક",

            todaysAdvice: "આજની સલાહ",

            searchPlaceholder:
                "પાક, સમસ્યા અથવા સલાહ શોધો...",

            allCrops: "બધા પાક",

            noAdviceYet: "હજુ સુધી કોઈ સલાહ નથી",

            noAdviceDescription:
                "તમે સલાહની વિનંતી કર્યા પછી તમારી AI કૃષિ ભલામણો અહીં દેખાશે.",

            noMatchingAdvice:
                "કોઈ મેળ ખાતી સલાહ નથી",

            noMatchingDescription:
                "બીજું પાકનું નામ અથવા શોધ શબ્દ અજમાવો.",

            problem: "સમસ્યા",

            aiAdvice: "AI સલાહ",

            viewFullAdvice:
                "સંપૂર્ણ સલાહ જુઓ →",

            fullAdvice:
                "AI કૃષિ સલાહ",

            loading:
                "તમારો સલાહ ઇતિહાસ લોડ થઈ રહ્યો છે...",

            dateUnavailable:
                "તારીખ ઉપલબ્ધ નથી",

            olderAdvice:
                "જૂની સલાહ",

            unableToLoad:
                "ઇતિહાસ લોડ કરી શકાયો નથી"

        },


        // =================================================
        // PUNJABI
        // =================================================

        Punjabi: {

            title: "ਸਲਾਹ ਇਤਿਹਾਸ",

            description:
                "ਆਪਣੀਆਂ ਪਿਛਲੀਆਂ AI ਖੇਤੀਬਾੜੀ ਸਿਫਾਰਸ਼ਾਂ ਵੇਖੋ ਅਤੇ ਪ੍ਰਬੰਧਿਤ ਕਰੋ।",

            totalAdvice: "ਕੁੱਲ ਸਲਾਹਾਂ",

            cropsUsed: "ਵਰਤੀਆਂ ਗਈਆਂ ਫਸਲਾਂ",

            todaysAdvice: "ਅੱਜ ਦੀਆਂ ਸਲਾਹਾਂ",

            searchPlaceholder:
                "ਫਸਲ, ਸਮੱਸਿਆ ਜਾਂ ਸਲਾਹ ਖੋਜੋ...",

            allCrops: "ਸਾਰੀਆਂ ਫਸਲਾਂ",

            noAdviceYet: "ਅਜੇ ਕੋਈ ਸਲਾਹ ਨਹੀਂ",

            noAdviceDescription:
                "ਤੁਹਾਡੇ ਵੱਲੋਂ ਸਲਾਹ ਦੀ ਬੇਨਤੀ ਕਰਨ ਤੋਂ ਬਾਅਦ ਤੁਹਾਡੀਆਂ AI ਖੇਤੀਬਾੜੀ ਸਿਫਾਰਸ਼ਾਂ ਇੱਥੇ ਦਿਖਾਈ ਦੇਣਗੀਆਂ।",

            noMatchingAdvice:
                "ਕੋਈ ਮੇਲ ਖਾਂਦੀ ਸਲਾਹ ਨਹੀਂ",

            noMatchingDescription:
                "ਕਿਸੇ ਹੋਰ ਫਸਲ ਦਾ ਨਾਮ ਜਾਂ ਖੋਜ ਸ਼ਬਦ ਅਜ਼ਮਾਓ।",

            problem: "ਸਮੱਸਿਆ",

            aiAdvice: "AI ਸਲਾਹ",

            viewFullAdvice:
                "ਪੂਰੀ ਸਲਾਹ ਵੇਖੋ →",

            fullAdvice:
                "AI ਖੇਤੀਬਾੜੀ ਸਲਾਹ",

            loading:
                "ਤੁਹਾਡਾ ਸਲਾਹ ਇਤਿਹਾਸ ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ...",

            dateUnavailable:
                "ਤਾਰੀਖ ਉਪਲਬਧ ਨਹੀਂ",

            olderAdvice:
                "ਪੁਰਾਣੀ ਸਲਾਹ",

            unableToLoad:
                "ਇਤਿਹਾਸ ਲੋਡ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਿਆ"

        },


        // =================================================
        // ODIA
        // =================================================

        Odia: {

            title: "ପରାମର୍ଶ ଇତିହାସ",

            description:
                "ଆପଣଙ୍କ ପୂର୍ବ AI କୃଷି ପରାମର୍ଶଗୁଡ଼ିକ ଦେଖନ୍ତୁ ଏବଂ ପରିଚାଳନା କରନ୍ତୁ।",

            totalAdvice: "ମୋଟ ପରାମର୍ଶ",

            cropsUsed: "ବ୍ୟବହୃତ ଫସଲ",

            todaysAdvice: "ଆଜିର ପରାମର୍ଶ",

            searchPlaceholder:
                "ଫସଲ, ସମସ୍ୟା କିମ୍ବା ପରାମର୍ଶ ଖୋଜନ୍ତୁ...",

            allCrops: "ସମସ୍ତ ଫସଲ",

            noAdviceYet: "ଏପର୍ଯ୍ୟନ୍ତ କୌଣସି ପରାମର୍ଶ ନାହିଁ",

            noAdviceDescription:
                "ଆପଣ ପରାମର୍ଶ ଅନୁରୋଧ କରିବା ପରେ ଆପଣଙ୍କ AI କୃଷି ପରାମର୍ଶଗୁଡ଼ିକ ଏଠାରେ ଦେଖାଯିବ।",

            noMatchingAdvice:
                "କୌଣସି ମେଳ ଖାଉଥିବା ପରାମର୍ଶ ନାହିଁ",

            noMatchingDescription:
                "ଅନ୍ୟ ଏକ ଫସଲର ନାମ କିମ୍ବା ସନ୍ଧାନ ଶବ୍ଦ ଚେଷ୍ଟା କରନ୍ତୁ।",

            problem: "ସମସ୍ୟା",

            aiAdvice: "AI ପରାମର୍ଶ",

            viewFullAdvice:
                "ସମ୍ପୂର୍ଣ୍ଣ ପରାମର୍ଶ ଦେଖନ୍ତୁ →",

            fullAdvice:
                "AI କୃଷି ପରାମର୍ଶ",

            loading:
                "ଆପଣଙ୍କ ପରାମର୍ଶ ଇତିହାସ ଲୋଡ୍ ହେଉଛି...",

            dateUnavailable:
                "ତାରିଖ ଉପଲବ୍ଧ ନାହିଁ",

            olderAdvice:
                "ପୁରୁଣା ପରାମର୍ଶ",

            unableToLoad:
                "ଇତିହାସ ଲୋଡ୍ କରିବା ସମ୍ଭବ ହୋଇନାହିଁ"

        }

    };


    // =====================================================
    // CURRENT LANGUAGE
    // =====================================================

    const text =
        translations[language] ||
        translations.English;


    // =====================================================
    // STATES
    // =====================================================

    const [history, setHistory] = useState([]);

    const [search, setSearch] =
        useState("");

    const [cropFilter, setCropFilter] =
        useState("All");

    const [selectedAdvice, setSelectedAdvice] =
        useState(null);

    const [loading, setLoading] =
        useState(true);


    // =====================================================
    // FETCH HISTORY
    // =====================================================

    useEffect(() => {

        fetchHistory();

    }, []);


    const fetchHistory = async () => {

        const token =
            localStorage.getItem("token");

        try {

            const response =
                await axios.get(
                    "http://127.0.0.1:8000/history",
                    {
                        headers: {
                            Authorization:
                                `Bearer ${token}`
                        }
                    }
                );

            setHistory(
                Array.isArray(response.data)
                    ? response.data
                    : []
            );

        } catch (error) {

            console.log(error);

            alert(text.unableToLoad);

        } finally {

            setLoading(false);

        }

    };


    // =====================================================
    // UNIQUE CROPS
    // =====================================================

    const crops = useMemo(() => {

        const uniqueCrops = [
            ...new Set(
                history
                    .map((item) => item.crop)
                    .filter(Boolean)
            )
        ];

        return uniqueCrops.sort();

    }, [history]);


    // =====================================================
    // FILTER HISTORY
    // =====================================================

    const filteredHistory =
        useMemo(() => {

            return history.filter((item) => {

                const searchText =
                    search.toLowerCase();

                const matchesSearch =

                    item.crop
                        ?.toLowerCase()
                        .includes(searchText)

                    ||

                    item.problem
                        ?.toLowerCase()
                        .includes(searchText)

                    ||

                    item.advice
                        ?.toLowerCase()
                        .includes(searchText);


                const matchesCrop =

                    cropFilter === "All"

                    ||

                    item.crop === cropFilter;


                return (
                    matchesSearch &&
                    matchesCrop
                );

            });

        }, [
            history,
            search,
            cropFilter
        ]);


    // =====================================================
    // FORMAT DATE
    // =====================================================

    const formatDate = (dateValue) => {

        if (!dateValue) {

            return text.dateUnavailable;

        }

        const date =
            new Date(dateValue);

        if (isNaN(date.getTime())) {

            return text.dateUnavailable;

        }

        return date.toLocaleDateString(
            "en-IN",
            {
                day: "2-digit",
                month: "short",
                year: "numeric"
            }
        );

    };


    // =====================================================
    // GROUP BY DATE
    // =====================================================

    const groupedHistory =
        useMemo(() => {

            const groups = {};

            filteredHistory.forEach((item) => {

                const date =
                    item.created_at

                        ? new Date(
                            item.created_at
                        ).toLocaleDateString(
                            "en-IN"
                        )

                        : text.olderAdvice;


                if (!groups[date]) {

                    groups[date] = [];

                }

                groups[date].push(item);

            });

            return groups;

        }, [
            filteredHistory,
            text.olderAdvice
        ]);


    // =====================================================
    // STATISTICS
    // =====================================================

    const totalAdvice =
        history.length;

    const totalCrops =
        crops.length;

    const recentAdvice =
        history.filter((item) => {

            if (!item.created_at)
                return false;

            const adviceDate =
                new Date(
                    item.created_at
                );

            const today =
                new Date();

            return (

                adviceDate.getDate()
                === today.getDate()

                &&

                adviceDate.getMonth()
                === today.getMonth()

                &&

                adviceDate.getFullYear()
                === today.getFullYear()

            );

        }).length;


    // =====================================================
    // LOADING
    // =====================================================

    if (loading) {

        return (

            <div className="history-container">

                <div className="history-loading">

                    {text.loading}

                </div>

            </div>

        );

    }


    // =====================================================
    // PAGE
    // =====================================================

    return (

        <div className="history-container">


            {/* =================================================
                HEADER
            ================================================= */}

            <div className="history-header">

                <div>

                    <h1>
                        📜 {text.title}
                    </h1>

                    <p>
                        {text.description}
                    </p>

                </div>

            </div>


            {/* =================================================
                STATISTICS
            ================================================= */}

            <div className="history-stats">


                <div className="stat-card">

                    <div className="stat-icon">
                        🤖
                    </div>

                    <div>

                        <h3>
                            {totalAdvice}
                        </h3>

                        <p>
                            {text.totalAdvice}
                        </p>

                    </div>

                </div>


                <div className="stat-card">

                    <div className="stat-icon">
                        🌱
                    </div>

                    <div>

                        <h3>
                            {totalCrops}
                        </h3>

                        <p>
                            {text.cropsUsed}
                        </p>

                    </div>

                </div>


                <div className="stat-card">

                    <div className="stat-icon">
                        📅
                    </div>

                    <div>

                        <h3>
                            {recentAdvice}
                        </h3>

                        <p>
                            {text.todaysAdvice}
                        </p>

                    </div>

                </div>


            </div>


            {/* =================================================
                SEARCH + FILTER
            ================================================= */}

            <div className="history-controls">


                <div className="history-search">

                    <span>
                        🔍
                    </span>

                    <input
                        type="text"
                        placeholder={
                            text.searchPlaceholder
                        }
                        value={search}
                        onChange={(e) =>
                            setSearch(
                                e.target.value
                            )
                        }
                    />

                </div>


                <select
                    value={cropFilter}
                    onChange={(e) =>
                        setCropFilter(
                            e.target.value
                        )
                    }
                >

                    <option value="All">
                        {text.allCrops}
                    </option>

                    {crops.map((crop) => (

                        <option
                            key={crop}
                            value={crop}
                        >
                            {crop}
                        </option>

                    ))}

                </select>


            </div>


            {/* =================================================
                NO HISTORY
            ================================================= */}

            {history.length === 0 && (

                <div className="empty-history">

                    <div className="empty-icon">
                        🌱
                    </div>

                    <h2>
                        {text.noAdviceYet}
                    </h2>

                    <p>
                        {text.noAdviceDescription}
                    </p>

                </div>

            )}


            {/* =================================================
                NO SEARCH RESULTS
            ================================================= */}

            {history.length > 0 &&
                filteredHistory.length === 0 && (

                    <div className="empty-history">

                        <div className="empty-icon">
                            🔍
                        </div>

                        <h2>
                            {text.noMatchingAdvice}
                        </h2>

                        <p>
                            {text.noMatchingDescription}
                        </p>

                    </div>

                )}


            {/* =================================================
                HISTORY GROUPS
            ================================================= */}

            {Object.entries(
                groupedHistory
            ).map(
                ([date, items]) => (

                    <div
                        className="history-section"
                        key={date}
                    >

                        <h2 className="history-date">

                            📅 {date}

                        </h2>


                        <div className="history-grid">

                            {items.map((item) => (

                                <div
                                    className="history-card"
                                    key={item.id}
                                >


                                    {/* =====================
                                        CARD HEADER
                                    ====================== */}

                                    <div className="history-card-top">

                                        <h3>
                                            🌾 {item.crop}
                                        </h3>

                                        <span className="history-date-small">

                                            {formatDate(
                                                item.created_at
                                            )}

                                        </span>

                                    </div>


                                    {/* =====================
                                        PROBLEM
                                    ====================== */}

                                    <div className="problem-box">

                                        <strong>
                                            {text.problem}
                                        </strong>

                                        <p>
                                            {item.problem}
                                        </p>

                                    </div>


                                    {/* =====================
                                        AI ADVICE
                                    ====================== */}

                                    <div className="advice-preview">

                                        <strong>
                                            🤖 {text.aiAdvice}
                                        </strong>

                                        <p>

                                            {item.advice?.length > 180

                                                ? `${item.advice.substring(
                                                    0,
                                                    180
                                                )}...`

                                                : item.advice

                                            }

                                        </p>

                                    </div>


                                    {/* =====================
                                        VIEW BUTTON
                                    ====================== */}

                                    <button
                                        className="view-advice-btn"
                                        onClick={() =>
                                            setSelectedAdvice(
                                                item
                                            )
                                        }
                                    >

                                        {text.viewFullAdvice}

                                    </button>


                                </div>

                            ))}

                        </div>

                    </div>

                )
            )}


            {/* =================================================
                FULL ADVICE MODAL
            ================================================= */}

            {selectedAdvice && (

                <div
                    className="advice-modal-overlay"
                    onClick={() =>
                        setSelectedAdvice(null)
                    }
                >


                    <div
                        className="advice-modal"
                        onClick={(e) =>
                            e.stopPropagation()
                        }
                    >


                        <button
                            className="modal-close"
                            onClick={() =>
                                setSelectedAdvice(null)
                            }
                        >
                            ×
                        </button>


                        <h2>
                            🌾 {selectedAdvice.crop}
                        </h2>


                        <div className="modal-info">

                            <span>

                                📅{" "}

                                {formatDate(
                                    selectedAdvice.created_at
                                )}

                            </span>

                        </div>


                        {/* =========================
                            MODAL PROBLEM
                        ========================== */}

                        <div className="modal-section">

                            <h3>
                                {text.problem}
                            </h3>

                            <p>
                                {selectedAdvice.problem}
                            </p>

                        </div>


                        {/* =========================
                            MODAL AI ADVICE
                        ========================== */}

                        <div className="modal-section">

                            <h3>
                                🤖 {text.fullAdvice}
                            </h3>

                            <p className="full-advice">

                                {selectedAdvice.advice}

                            </p>

                        </div>


                    </div>

                </div>

            )}

        </div>

    );

}


export default History;