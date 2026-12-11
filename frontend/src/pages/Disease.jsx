import { useState } from "react";
import axios from "axios";
import "../styles/Disease.css";
import { useLanguage } from "../context/LanguageContext";

function Disease() {
    const { language } = useLanguage();

    // =====================================================
    // TRANSLATIONS
    // =====================================================

    const translations = {
        English: {
            title: "Crop Disease Detection",
            subtitle:
                "Upload a crop image and get AI-powered disease analysis.",

            uploadTitle: "Upload Crop Image",
            uploadDescription: "Choose an image of your crop",
            chooseImage: "Choose Image",
            supportedFormats: "Supported formats: JPG, PNG, JPEG",

            previewTitle: "Crop Preview",
            previewDescription:
                "Your selected image will appear here",

            language: "Analysis Language",
            languageDescription:
                "Choose the language for your AI analysis.",

            noAnalysis: "No Analysis Yet",
            noAnalysisDescription:
                'Upload a crop image and click "Detect Disease" to get AI-powered results.',

            detect: "Detect Disease",
            analyzing: "Analyzing...",

            analysisResult: "Analysis Result",
            analysisDescription:
                "Your disease detection result will appear here after analysis.",

            selectImage:
                "Please select a crop image first.",

            detectionFailed:
                "Disease detection failed. Please try again.",

            clearImage:
                "Remove Image"
        },

        Malayalam: {
            title: "വിള രോഗ നിർണയം",
            subtitle:
                "വിളയുടെ ചിത്രം അപ്‌ലോഡ് ചെയ്ത് AI ഉപയോഗിച്ച് രോഗ വിശകലനം നേടുക.",

            uploadTitle: "വിളയുടെ ചിത്രം അപ്‌ലോഡ് ചെയ്യുക",
            uploadDescription: "നിങ്ങളുടെ വിളയുടെ ചിത്രം തിരഞ്ഞെടുക്കുക",
            chooseImage: "ചിത്രം തിരഞ്ഞെടുക്കുക",
            supportedFormats:
                "പിന്തുണയ്ക്കുന്ന ഫോർമാറ്റുകൾ: JPG, PNG, JPEG",

            previewTitle: "വിളയുടെ ചിത്രം",
            previewDescription:
                "നിങ്ങൾ തിരഞ്ഞെടുത്ത ചിത്രം ഇവിടെ കാണിക്കും",

            language: "വിശകലന ഭാഷ",
            languageDescription:
                "AI വിശകലനത്തിനായി ഭാഷ തിരഞ്ഞെടുക്കുക.",

            noAnalysis: "വിശകലനം ലഭ്യമല്ല",
            noAnalysisDescription:
                'വിളയുടെ ചിത്രം അപ്‌ലോഡ് ചെയ്ത് "രോഗം കണ്ടെത്തുക" ക്ലിക്ക് ചെയ്യുക.',

            detect: "രോഗം കണ്ടെത്തുക",
            analyzing: "വിശകലനം ചെയ്യുന്നു...",

            analysisResult: "വിശകലന ഫലം",
            analysisDescription:
                "വിശകലനത്തിന് ശേഷം രോഗ നിർണയ ഫലം ഇവിടെ കാണിക്കും.",

            selectImage:
                "ദയവായി ആദ്യം വിളയുടെ ചിത്രം തിരഞ്ഞെടുക്കുക.",

            detectionFailed:
                "രോഗ നിർണയം പരാജയപ്പെട്ടു. വീണ്ടും ശ്രമിക്കുക.",

            clearImage:
                "ചിത്രം നീക്കം ചെയ്യുക"
        },

        Hindi: {
            title: "फसल रोग पहचान",
            subtitle:
                "फसल की तस्वीर अपलोड करें और AI द्वारा रोग का विश्लेषण प्राप्त करें।",

            uploadTitle: "फसल की तस्वीर अपलोड करें",
            uploadDescription: "अपनी फसल की तस्वीर चुनें",
            chooseImage: "तस्वीर चुनें",
            supportedFormats:
                "समर्थित प्रारूप: JPG, PNG, JPEG",

            previewTitle: "फसल की तस्वीर",
            previewDescription:
                "आपकी चुनी हुई तस्वीर यहां दिखाई देगी",

            language: "विश्लेषण भाषा",
            languageDescription:
                "AI विश्लेषण के लिए भाषा चुनें।",

            noAnalysis: "अभी कोई विश्लेषण नहीं",
            noAnalysisDescription:
                'फसल की तस्वीर अपलोड करें और "रोग की पहचान करें" पर क्लिक करें।',

            detect: "रोग की पहचान करें",
            analyzing: "विश्लेषण किया जा रहा है...",

            analysisResult: "विश्लेषण परिणाम",
            analysisDescription:
                "विश्लेषण के बाद रोग पहचान का परिणाम यहां दिखाई देगा।",

            selectImage:
                "कृपया पहले फसल की तस्वीर चुनें।",

            detectionFailed:
                "रोग पहचान विफल रही। कृपया पुनः प्रयास करें।",

            clearImage:
                "तस्वीर हटाएं"
        },

        Kannada: {
            title: "ಬೆಳೆ ರೋಗ ಪತ್ತೆ",
            subtitle:
                "ಬೆಳೆಯ ಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ AI ಮೂಲಕ ರೋಗ ವಿಶ್ಲೇಷಣೆ ಪಡೆಯಿರಿ.",

            uploadTitle: "ಬೆಳೆಯ ಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ",
            uploadDescription:
                "ನಿಮ್ಮ ಬೆಳೆಯ ಚಿತ್ರವನ್ನು ಆಯ್ಕೆಮಾಡಿ",

            chooseImage: "ಚಿತ್ರವನ್ನು ಆಯ್ಕೆಮಾಡಿ",
            supportedFormats:
                "ಬೆಂಬಲಿತ ಸ್ವರೂಪಗಳು: JPG, PNG, JPEG",

            previewTitle: "ಬೆಳೆಯ ಚಿತ್ರ",
            previewDescription:
                "ನೀವು ಆಯ್ಕೆ ಮಾಡಿದ ಚಿತ್ರ ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತದೆ",

            language: "ವಿಶ್ಲೇಷಣೆಯ ಭಾಷೆ",
            languageDescription:
                "AI ವಿಶ್ಲೇಷಣೆಗಾಗಿ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ.",

            noAnalysis: "ಇನ್ನೂ ವಿಶ್ಲೇಷಣೆ ಇಲ್ಲ",
            noAnalysisDescription:
                '"ರೋಗವನ್ನು ಪತ್ತೆಹಚ್ಚಿ" ಕ್ಲಿಕ್ ಮಾಡುವ ಮೂಲಕ AI ಫಲಿತಾಂಶ ಪಡೆಯಿರಿ.',

            detect: "ರೋಗವನ್ನು ಪತ್ತೆಹಚ್ಚಿ",
            analyzing: "ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ...",

            analysisResult: "ವಿಶ್ಲೇಷಣೆಯ ಫಲಿತಾಂಶ",
            analysisDescription:
                "ವಿಶ್ಲೇಷಣೆಯ ನಂತರ ರೋಗ ಪತ್ತೆ ಫಲಿತಾಂಶ ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತದೆ.",

            selectImage:
                "ದಯವಿಟ್ಟು ಮೊದಲು ಬೆಳೆಯ ಚಿತ್ರವನ್ನು ಆಯ್ಕೆಮಾಡಿ.",

            detectionFailed:
                "ರೋಗ ಪತ್ತೆ ವಿಫಲವಾಗಿದೆ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",

            clearImage:
                "ಚಿತ್ರವನ್ನು ತೆಗೆದುಹಾಕಿ"
        },

        Tamil: {
            title: "பயிர் நோய் கண்டறிதல்",
            subtitle:
                "பயிரின் படத்தை பதிவேற்றி AI மூலம் நோய் பகுப்பாய்வைப் பெறுங்கள்.",

            uploadTitle: "பயிர் படத்தை பதிவேற்றவும்",
            uploadDescription:
                "உங்கள் பயிரின் படத்தைத் தேர்ந்தெடுக்கவும்",

            chooseImage: "படத்தைத் தேர்ந்தெடுக்கவும்",
            supportedFormats:
                "ஆதரிக்கப்படும் வடிவங்கள்: JPG, PNG, JPEG",

            previewTitle: "பயிர் படம்",
            previewDescription:
                "நீங்கள் தேர்ந்தெடுத்த படம் இங்கே தோன்றும்",

            language: "பகுப்பாய்வு மொழி",
            languageDescription:
                "AI பகுப்பாய்விற்கான மொழியைத் தேர்ந்தெடுக்கவும்.",

            noAnalysis: "பகுப்பாய்வு இல்லை",
            noAnalysisDescription:
                '"நோயைக் கண்டறியவும்" என்பதை கிளிக் செய்து AI முடிவைப் பெறுங்கள்.',

            detect: "நோயைக் கண்டறியவும்",
            analyzing: "பகுப்பாய்வு செய்யப்படுகிறது...",

            analysisResult: "பகுப்பாய்வு முடிவு",
            analysisDescription:
                "பகுப்பாய்வுக்குப் பிறகு நோய் கண்டறிதல் முடிவு இங்கே தோன்றும்.",

            selectImage:
                "முதலில் பயிரின் படத்தைத் தேர்ந்தெடுக்கவும்.",

            detectionFailed:
                "நோய் கண்டறிதல் தோல்வியடைந்தது. மீண்டும் முயற்சிக்கவும்.",

            clearImage:
                "படத்தை அகற்றவும்"
        },

        Telugu: {
            title: "పంట వ్యాధి గుర్తింపు",
            subtitle:
                "పంట చిత్రాన్ని అప్‌లోడ్ చేసి AI ద్వారా వ్యాధి విశ్లేషణ పొందండి.",

            uploadTitle: "పంట చిత్రాన్ని అప్‌లోడ్ చేయండి",
            uploadDescription:
                "మీ పంట చిత్రాన్ని ఎంచుకోండి",

            chooseImage: "చిత్రాన్ని ఎంచుకోండి",
            supportedFormats:
                "మద్దతు ఉన్న ఫార్మాట్లు: JPG, PNG, JPEG",

            previewTitle: "పంట చిత్రం",
            previewDescription:
                "మీరు ఎంచుకున్న చిత్రం ఇక్కడ కనిపిస్తుంది",

            language: "విశ్లేషణ భాష",
            languageDescription:
                "AI విశ్లేషణ కోసం భాషను ఎంచుకోండి.",

            noAnalysis: "ఇంకా విశ్లేషణ లేదు",
            noAnalysisDescription:
                '"వ్యాధిని గుర్తించండి" క్లిక్ చేసి AI ఫలితాలను పొందండి.',

            detect: "వ్యాధిని గుర్తించండి",
            analyzing: "విశ్లేషిస్తోంది...",

            analysisResult: "విశ్లేషణ ఫలితం",
            analysisDescription:
                "విశ్లేషణ తర్వాత వ్యాధి గుర్తింపు ఫలితం ఇక్కడ కనిపిస్తుంది.",

            selectImage:
                "దయచేసి ముందుగా పంట చిత్రాన్ని ఎంచుకోండి.",

            detectionFailed:
                "వ్యాధి గుర్తింపు విఫలమైంది. మళ్లీ ప్రయత్నించండి.",

            clearImage:
                "చిత్రాన్ని తొలగించండి"
        },

        Marathi: {
            title: "पिक रोग निदान",
            subtitle:
                "पिकाचा फोटो अपलोड करा आणि AI द्वारे रोगाचे विश्लेषण मिळवा.",

            uploadTitle: "पिकाचा फोटो अपलोड करा",
            uploadDescription:
                "तुमच्या पिकाचा फोटो निवडा",

            chooseImage: "फोटो निवडा",
            supportedFormats:
                "समर्थित स्वरूप: JPG, PNG, JPEG",

            previewTitle: "पिकाचा फोटो",
            previewDescription:
                "तुम्ही निवडलेला फोटो येथे दिसेल",

            language: "विश्लेषण भाषा",
            languageDescription:
                "AI विश्लेषणासाठी भाषा निवडा.",

            noAnalysis: "अद्याप विश्लेषण नाही",
            noAnalysisDescription:
                '"रोग शोधा" वर क्लिक करून AI परिणाम मिळवा.',

            detect: "रोग शोधा",
            analyzing: "विश्लेषण केले जात आहे...",

            analysisResult: "विश्लेषण परिणाम",
            analysisDescription:
                "विश्लेषणानंतर रोग निदानाचा परिणाम येथे दिसेल.",

            selectImage:
                "कृपया प्रथम पिकाचा फोटो निवडा.",

            detectionFailed:
                "रोग शोधण्यात अयशस्वी. पुन्हा प्रयत्न करा.",

            clearImage:
                "फोटो काढा"
        },

        Bengali: {
            title: "ফসলের রোগ শনাক্তকরণ",
            subtitle:
                "ফসলের ছবি আপলোড করুন এবং AI দ্বারা রোগ বিশ্লেষণ পান।",

            uploadTitle: "ফসলের ছবি আপলোড করুন",
            uploadDescription:
                "আপনার ফসলের ছবি নির্বাচন করুন",

            chooseImage: "ছবি নির্বাচন করুন",
            supportedFormats:
                "সমর্থিত ফরম্যাট: JPG, PNG, JPEG",

            previewTitle: "ফসলের ছবি",
            previewDescription:
                "আপনার নির্বাচিত ছবি এখানে দেখা যাবে",

            language: "বিশ্লেষণের ভাষা",
            languageDescription:
                "AI বিশ্লেষণের জন্য ভাষা নির্বাচন করুন।",

            noAnalysis: "এখনও কোনো বিশ্লেষণ নেই",
            noAnalysisDescription:
                '"রোগ শনাক্ত করুন" ক্লিক করে AI ফলাফল পান।',

            detect: "রোগ শনাক্ত করুন",
            analyzing: "বিশ্লেষণ করা হচ্ছে...",

            analysisResult: "বিশ্লেষণের ফলাফল",
            analysisDescription:
                "বিশ্লেষণের পরে রোগ শনাক্তকরণের ফলাফল এখানে দেখা যাবে।",

            selectImage:
                "অনুগ্রহ করে প্রথমে ফসলের ছবি নির্বাচন করুন।",

            detectionFailed:
                "রোগ শনাক্তকরণ ব্যর্থ হয়েছে। আবার চেষ্টা করুন।",

            clearImage:
                "ছবি সরান"
        },

        Gujarati: {
            title: "પાક રોગ નિદાન",
            subtitle:
                "પાકની છબી અપલોડ કરો અને AI દ્વારા રોગનું વિશ્લેષણ મેળવો.",

            uploadTitle: "પાકની છબી અપલોડ કરો",
            uploadDescription:
                "તમારા પાકની છબી પસંદ કરો",

            chooseImage: "છબી પસંદ કરો",
            supportedFormats:
                "સમર્થિત ફોર્મેટ: JPG, PNG, JPEG",

            previewTitle: "પાકની છબી",
            previewDescription:
                "તમારી પસંદ કરેલી છબી અહીં દેખાશે",

            language: "વિશ્લેષણ ભાષા",
            languageDescription:
                "AI વિશ્લેષણ માટે ભાષા પસંદ કરો.",

            noAnalysis: "હજુ સુધી કોઈ વિશ્લેષણ નથી",
            noAnalysisDescription:
                '"રોગ શોધો" પર ક્લિક કરીને AI પરિણામ મેળવો.',

            detect: "રોગ શોધો",
            analyzing: "વિશ્લેષણ થઈ રહ્યું છે...",

            analysisResult: "વિશ્લેષણ પરિણામ",
            analysisDescription:
                "વિશ્લેષણ પછી રોગ નિદાનનું પરિણામ અહીં દેખાશે.",

            selectImage:
                "કૃપા કરીને પહેલા પાકની છબી પસંદ કરો.",

            detectionFailed:
                "રોગની તપાસ નિષ્ફળ ગઈ. ફરી પ્રયાસ કરો.",

            clearImage:
                "છબી દૂર કરો"
        },

        Punjabi: {
            title: "ਫਸਲ ਰੋਗ ਪਛਾਣ",
            subtitle:
                "ਫਸਲ ਦੀ ਤਸਵੀਰ ਅੱਪਲੋਡ ਕਰੋ ਅਤੇ AI ਦੁਆਰਾ ਰੋਗ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ ਪ੍ਰਾਪਤ ਕਰੋ।",

            uploadTitle: "ਫਸਲ ਦੀ ਤਸਵੀਰ ਅੱਪਲੋਡ ਕਰੋ",
            uploadDescription:
                "ਆਪਣੀ ਫਸਲ ਦੀ ਤਸਵੀਰ ਚੁਣੋ",

            chooseImage: "ਤਸਵੀਰ ਚੁਣੋ",
            supportedFormats:
                "ਸਮਰਥਿਤ ਫਾਰਮੈਟ: JPG, PNG, JPEG",

            previewTitle: "ਫਸਲ ਦੀ ਤਸਵੀਰ",
            previewDescription:
                "ਤੁਹਾਡੀ ਚੁਣੀ ਹੋਈ ਤਸਵੀਰ ਇੱਥੇ ਦਿਖਾਈ ਦੇਵੇਗੀ",

            language: "ਵਿਸ਼ਲੇਸ਼ਣ ਭਾਸ਼ਾ",
            languageDescription:
                "AI ਵਿਸ਼ਲੇਸ਼ਣ ਲਈ ਭਾਸ਼ਾ ਚੁਣੋ।",

            noAnalysis: "ਅਜੇ ਕੋਈ ਵਿਸ਼ਲੇਸ਼ਣ ਨਹੀਂ",
            noAnalysisDescription:
                '"ਰੋਗ ਦੀ ਪਛਾਣ ਕਰੋ" ਤੇ ਕਲਿੱਕ ਕਰਕੇ AI ਨਤੀਜਾ ਪ੍ਰਾਪਤ ਕਰੋ।',

            detect: "ਰੋਗ ਦੀ ਪਛਾਣ ਕਰੋ",
            analyzing: "ਵਿਸ਼ਲੇਸ਼ਣ ਕੀਤਾ ਜਾ ਰਿਹਾ ਹੈ...",

            analysisResult: "ਵਿਸ਼ਲੇਸ਼ਣ ਨਤੀਜਾ",
            analysisDescription:
                "ਵਿਸ਼ਲੇਸ਼ਣ ਤੋਂ ਬਾਅਦ ਰੋਗ ਪਛਾਣ ਦਾ ਨਤੀਜਾ ਇੱਥੇ ਦਿਖਾਈ ਦੇਵੇਗਾ।",

            selectImage:
                "ਕਿਰਪਾ ਕਰਕੇ ਪਹਿਲਾਂ ਫਸਲ ਦੀ ਤਸਵੀਰ ਚੁਣੋ।",

            detectionFailed:
                "ਰੋਗ ਦੀ ਪਛਾਣ ਅਸਫਲ ਰਹੀ। ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।",

            clearImage:
                "ਤਸਵੀਰ ਹਟਾਓ"
        },

        Odia: {
            title: "ଫସଲ ରୋଗ ଚିହ୍ନଟ",
            subtitle:
                "ଫସଲର ଛବି ଅପଲୋଡ୍ କରନ୍ତୁ ଏବଂ AI ଦ୍ୱାରା ରୋଗ ବିଶ୍ଳେଷଣ ପାଆନ୍ତୁ।",

            uploadTitle: "ଫସଲର ଛବି ଅପଲୋଡ୍ କରନ୍ତୁ",
            uploadDescription:
                "ଆପଣଙ୍କ ଫସଲର ଛବି ବାଛନ୍ତୁ",

            chooseImage: "ଛବି ବାଛନ୍ତୁ",
            supportedFormats:
                "ସମର୍ଥିତ ଫର୍ମାଟ୍: JPG, PNG, JPEG",

            previewTitle: "ଫସଲ ଛବି",
            previewDescription:
                "ଆପଣ ବାଛିଥିବା ଛବି ଏଠାରେ ଦେଖାଯିବ",

            language: "ବିଶ୍ଳେଷଣ ଭାଷା",
            languageDescription:
                "AI ବିଶ୍ଳେଷଣ ପାଇଁ ଭାଷା ବାଛନ୍ତୁ।",

            noAnalysis: "ଏପର୍ଯ୍ୟନ୍ତ କୌଣସି ବିଶ୍ଳେଷଣ ନାହିଁ",
            noAnalysisDescription:
                '"ରୋଗ ଚିହ୍ନଟ କରନ୍ତୁ" କ୍ଲିକ୍ କରି AI ଫଳାଫଳ ପାଆନ୍ତୁ।',

            detect: "ରୋଗ ଚିହ୍ନଟ କରନ୍ତୁ",
            analyzing: "ବିଶ୍ଳେଷଣ କରାଯାଉଛି...",

            analysisResult: "ବିଶ୍ଳେଷଣ ଫଳାଫଳ",
            analysisDescription:
                "ବିଶ୍ଳେଷଣ ପରେ ରୋଗ ଚିହ୍ନଟ ଫଳାଫଳ ଏଠାରେ ଦେଖାଯିବ।",

            selectImage:
                "ଦୟାକରି ପ୍ରଥମେ ଫସଲର ଛବି ବାଛନ୍ତୁ।",

            detectionFailed:
                "ରୋଗ ଚିହ୍ନଟ ବିଫଳ ହୋଇଛି। ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ।",

            clearImage:
                "ଛବି ହଟାନ୍ତୁ"
        }
    };

    const text =
        translations[language] || translations.English;

    // =====================================================
    // STATES
    // =====================================================

    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState(null);
    const [result, setResult] = useState("");
    const [loading, setLoading] = useState(false);

    // =====================================================
    // HANDLE IMAGE
    // =====================================================

    const handleImage = (e) => {
        const file = e.target.files?.[0];

        if (!file) {
            return;
        }

        // Basic image validation
        if (!file.type.startsWith("image/")) {
            alert(text.selectImage);
            return;
        }

        setImage(file);
        setResult("");

        // Release previous object URL
        if (preview) {
            URL.revokeObjectURL(preview);
        }

        const imageUrl = URL.createObjectURL(file);
        setPreview(imageUrl);
    };

    // =====================================================
    // REMOVE IMAGE
    // =====================================================

    const removeImage = () => {
        if (preview) {
            URL.revokeObjectURL(preview);
        }

        setImage(null);
        setPreview(null);
        setResult("");

    };

    // =====================================================
    // DETECT DISEASE
    // =====================================================

    const detectDisease = async () => {
        if (!image) {
            alert(text.selectImage);
            return;
        }

        setLoading(true);
        setResult("");

        const formData = new FormData();

        formData.append("file", image);

        // Send selected website language
        formData.append("language", language);

        console.log(
            "Disease detection language:",
            language
        );

        try {
            const response = await axios.post(
                "http://127.0.0.1:8000/disease",
                formData
            );

            console.log(
                "DISEASE RESPONSE:",
                response.data
            );

            setResult(
                response.data.result || ""
            );

        } catch (error) {
            console.error(
                "Disease detection error:",
                error
            );

            if (error.response) {
                console.error(
                    "Backend response:",
                    error.response.data
                );
            }

            alert(text.detectionFailed);

        } finally {
            setLoading(false);
        }
    };

    // =====================================================
    // UI
    // =====================================================

    return (
        <div className="disease-page">

            {/* =================================================
                BACKGROUND DECORATION
            ================================================= */}

            <div className="leaf-decoration leaf-left">
                🌿
            </div>

            <div className="leaf-decoration leaf-bottom-left">
                🌿
            </div>

            <div className="leaf-decoration leaf-bottom-right">
                🌿
            </div>


            {/* =================================================
                PAGE HEADER
            ================================================= */}

            <section className="disease-hero">

                <div className="hero-leaf">
                    🌱
                </div>

                <h1>
                    {text.title}
                </h1>

                <p>
                    {text.subtitle}
                </p>

            </section>


            {/* =================================================
                MAIN CONTENT
            ================================================= */}

            <main className="disease-main">


                {/* =================================================
                    LEFT CARD - UPLOAD
                ================================================= */}

                <section className="disease-card upload-card">

                    <div className="upload-area">

                        <div className="upload-icon">
                            ☁️
                        </div>

                        <h2>
                            {text.uploadTitle}
                        </h2>

                        <p>
                            {text.uploadDescription}
                        </p>


                        {/* Hidden input */}

                        <input
                            id="crop-image-input"
                            type="file"
                            accept="image/png,image/jpeg,image/jpg"
                            onChange={handleImage}
                            hidden
                        />


                        <label
                            htmlFor="crop-image-input"
                            className="choose-image-button"
                        >
                            <span>▣</span>
                            {text.chooseImage}
                        </label>


                        <p className="supported-text">
                            {text.supportedFormats}
                        </p>

                    </div>


                    {/* =================================================
                        PREVIEW
                    ================================================= */}

                    <div
                        className={
                            preview
                                ? "preview-box active"
                                : "preview-box"
                        }
                    >

                        {preview ? (

                            <div className="preview-content">

                                <img
                                    src={preview}
                                    alt={text.previewTitle}
                                    className="crop-preview-image"
                                />

                                <div className="preview-info">

                                    <h3>
                                        {text.previewTitle}
                                    </h3>

                                    <p>
                                        {image?.name}
                                    </p>

                                    <button
                                        type="button"
                                        className="remove-image-button"
                                        onClick={removeImage}
                                    >
                                        ✕ {text.clearImage}
                                    </button>

                                </div>

                            </div>

                        ) : (

                            <div className="empty-preview">

                                <div className="preview-placeholder-icon">
                                    ▧
                                </div>

                                <div>
                                    <h3>
                                        {text.previewTitle}
                                    </h3>

                                    <p>
                                        {text.previewDescription}
                                    </p>
                                </div>

                            </div>

                        )}

                    </div>


                    {/* =================================================
                        DETECT BUTTON
                    ================================================= */}

                    <button
                        type="button"
                        className="detect-button"
                        onClick={detectDisease}
                        disabled={loading || !image}
                    >

                        <span className="button-icon">
                            {loading ? "◌" : "⌕"}
                        </span>

                        <span>
                            {
                                loading
                                    ? text.analyzing
                                    : text.detect
                            }
                        </span>

                        {!loading && (
                            <span className="arrow">
                                →
                            </span>
                        )}

                    </button>

                </section>


                {/* =================================================
                    RIGHT CARD - ANALYSIS
                ================================================= */}

                <section className="disease-card analysis-card">


                    {/* =================================================
                        LANGUAGE SELECTOR
                    ================================================= */}

                    <div className="language-control">

                        <div className="language-text">

                            <span className="language-icon">
                                🌐
                            </span>

                            <div>

                                <label htmlFor="disease-language">
                                    {text.language}
                                </label>

                                <p>
                                    {text.languageDescription}
                                </p>

                            </div>

                        </div>


                        <select
                            id="disease-language"
                            value={language}
                            disabled
                        >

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


                    {/* =================================================
                        ANALYSIS RESULT
                    ================================================= */}

                    <div
                        className={
                            result
                                ? "analysis-result has-result"
                                : "analysis-result"
                        }
                    >

                        {result ? (

                            <div className="result-content">

                                <div className="result-icon success">
                                    ✓
                                </div>

                                <h2>
                                    {text.analysisResult}
                                </h2>

                                <div className="result-text">
                                    {result
                                        .split("\n")
                                        .map((line, index) => (
                                            <p key={index}>
                                                {line || "\u00A0"}
                                            </p>
                                        ))
                                    }
                                </div>

                            </div>

                        ) : (

                            <div className="no-analysis">

                                <div className="analysis-illustration">
                                    🌿
                                    <span>
                                        🔍
                                    </span>
                                </div>

                                <h2>
                                    {text.noAnalysis}
                                </h2>

                                <p>
                                    {text.noAnalysisDescription}
                                </p>

                            </div>

                        )}

                    </div>

                </section>

            </main>

        </div>
    );
}

export default Disease;