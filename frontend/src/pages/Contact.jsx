import { useState } from "react";

import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaPaperPlane,
} from "react-icons/fa";

import "../styles/Contact.css";

import { useLanguage } from "../context/LanguageContext";

function Contact() {
  const { language } = useLanguage();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const translations = {
    English: {
      title: "Contact KrishiSahay",
      subtitle:
        "Have a question, suggestion, or feedback? We would love to hear from you.",

      getInTouch: "Get in Touch",

      intro:
        "If you have any questions about KrishiSahay, suggestions for improvement, or need assistance using the platform, you can contact us.",

      email: "Email",
      phone: "Phone",
      location: "Location",

      projectSupport: "Project Support",
      india: "India",

      note:
        "🌾 Your feedback can help us improve KrishiSahay for farmers.",

      sendMessage: "Send Us a Message",

      success:
        "✓ Thank you! Your message has been received.",

      fullName: "Full Name",
      emailLabel: "Email",
      phoneNumber: "Phone Number",
      subject: "Subject",
      message: "Message",

      namePlaceholder: "Enter your name",
      emailPlaceholder: "Enter your email",
      phonePlaceholder: "Enter phone number",
      subjectPlaceholder: "Enter subject",
      messagePlaceholder: "Write your message...",

      send: "Send Message",
    },

    Malayalam: {
      title: "KrishiSahayയെ ബന്ധപ്പെടുക",
      subtitle:
        "എന്തെങ്കിലും ചോദ്യമോ നിർദ്ദേശമോ അഭിപ്രായമോ ഉണ്ടോ? ഞങ്ങളുമായി പങ്കുവെക്കൂ.",

      getInTouch: "ബന്ധപ്പെടുക",

      intro:
        "KrishiSahayയെക്കുറിച്ചുള്ള ചോദ്യങ്ങൾ, മെച്ചപ്പെടുത്തുന്നതിനുള്ള നിർദ്ദേശങ്ങൾ, അല്ലെങ്കിൽ പ്ലാറ്റ്ഫോം ഉപയോഗിക്കുന്നതിൽ സഹായം ആവശ്യമുണ്ടെങ്കിൽ ഞങ്ങളെ ബന്ധപ്പെടാം.",

      email: "ഇമെയിൽ",
      phone: "ഫോൺ",
      location: "സ്ഥലം",

      projectSupport: "പ്രോജക്റ്റ് പിന്തുണ",
      india: "ഇന്ത്യ",

      note:
        "🌾 നിങ്ങളുടെ അഭിപ്രായങ്ങൾ കർഷകർക്കായി KrishiSahay മെച്ചപ്പെടുത്താൻ സഹായിക്കും.",

      sendMessage: "ഞങ്ങൾക്ക് സന്ദേശം അയയ്ക്കുക",

      success:
        "✓ നന്ദി! നിങ്ങളുടെ സന്ദേശം ലഭിച്ചു.",

      fullName: "പൂർണ്ണ പേര്",
      emailLabel: "ഇമെയിൽ",
      phoneNumber: "ഫോൺ നമ്പർ",
      subject: "വിഷയം",
      message: "സന്ദേശം",

      namePlaceholder: "നിങ്ങളുടെ പേര് നൽകുക",
      emailPlaceholder: "നിങ്ങളുടെ ഇമെയിൽ നൽകുക",
      phonePlaceholder: "ഫോൺ നമ്പർ നൽകുക",
      subjectPlaceholder: "വിഷയം നൽകുക",
      messagePlaceholder: "നിങ്ങളുടെ സന്ദേശം എഴുതുക...",

      send: "സന്ദേശം അയയ്ക്കുക",
    },

    Hindi: {
      title: "KrishiSahay से संपर्क करें",
      subtitle:
        "कोई प्रश्न, सुझाव या प्रतिक्रिया है? हम आपसे सुनना पसंद करेंगे।",

      getInTouch: "संपर्क करें",

      intro:
        "यदि आपके पास KrishiSahay के बारे में कोई प्रश्न, सुधार के सुझाव या प्लेटफॉर्म का उपयोग करने में सहायता की आवश्यकता है, तो आप हमसे संपर्क कर सकते हैं।",

      email: "ईमेल",
      phone: "फोन",
      location: "स्थान",

      projectSupport: "प्रोजेक्ट सहायता",
      india: "भारत",

      note:
        "🌾 आपकी प्रतिक्रिया किसानों के लिए KrishiSahay को बेहतर बनाने में मदद कर सकती है।",

      sendMessage: "हमें संदेश भेजें",

      success:
        "✓ धन्यवाद! आपका संदेश प्राप्त हो गया है।",

      fullName: "पूरा नाम",
      emailLabel: "ईमेल",
      phoneNumber: "फोन नंबर",
      subject: "विषय",
      message: "संदेश",

      namePlaceholder: "अपना नाम दर्ज करें",
      emailPlaceholder: "अपना ईमेल दर्ज करें",
      phonePlaceholder: "फोन नंबर दर्ज करें",
      subjectPlaceholder: "विषय दर्ज करें",
      messagePlaceholder: "अपना संदेश लिखें...",

      send: "संदेश भेजें",
    },

    Kannada: {
      title: "KrishiSahay ಅನ್ನು ಸಂಪರ್ಕಿಸಿ",
      subtitle:
        "ಯಾವುದೇ ಪ್ರಶ್ನೆ, ಸಲಹೆ ಅಥವಾ ಪ್ರತಿಕ್ರಿಯೆ ಇದೆಯೇ? ನಿಮ್ಮಿಂದ ಕೇಳಲು ನಾವು ಸಂತೋಷಪಡುತ್ತೇವೆ.",

      getInTouch: "ಸಂಪರ್ಕಿಸಿ",

      intro:
        "KrishiSahay ಕುರಿತು ಯಾವುದೇ ಪ್ರಶ್ನೆಗಳು, ಸುಧಾರಣೆಗಾಗಿ ಸಲಹೆಗಳು ಅಥವಾ ವೇದಿಕೆಯನ್ನು ಬಳಸಲು ಸಹಾಯ ಬೇಕಿದ್ದರೆ ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಬಹುದು.",

      email: "ಇಮೇಲ್",
      phone: "ಫೋನ್",
      location: "ಸ್ಥಳ",

      projectSupport: "ಪ್ರಾಜೆಕ್ಟ್ ಸಹಾಯ",
      india: "ಭಾರತ",

      note:
        "🌾 ನಿಮ್ಮ ಪ್ರತಿಕ್ರಿಯೆಯು ರೈತರಿಗಾಗಿ KrishiSahay ಅನ್ನು ಸುಧಾರಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ.",

      sendMessage: "ನಮಗೆ ಸಂದೇಶ ಕಳುಹಿಸಿ",

      success:
        "✓ ಧನ್ಯವಾದಗಳು! ನಿಮ್ಮ ಸಂದೇಶವನ್ನು ಸ್ವೀಕರಿಸಲಾಗಿದೆ.",

      fullName: "ಪೂರ್ಣ ಹೆಸರು",
      emailLabel: "ಇಮೇಲ್",
      phoneNumber: "ಫೋನ್ ಸಂಖ್ಯೆ",
      subject: "ವಿಷಯ",
      message: "ಸಂದೇಶ",

      namePlaceholder: "ನಿಮ್ಮ ಹೆಸರನ್ನು ನಮೂದಿಸಿ",
      emailPlaceholder: "ನಿಮ್ಮ ಇಮೇಲ್ ನಮೂದಿಸಿ",
      phonePlaceholder: "ಫೋನ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ",
      subjectPlaceholder: "ವಿಷಯವನ್ನು ನಮೂದಿಸಿ",
      messagePlaceholder: "ನಿಮ್ಮ ಸಂದೇಶವನ್ನು ಬರೆಯಿರಿ...",

      send: "ಸಂದೇಶ ಕಳುಹಿಸಿ",
    },

    Tamil: {
      title: "KrishiSahay ஐ தொடர்பு கொள்ளுங்கள்",
      subtitle:
        "கேள்வி, பரிந்துரை அல்லது கருத்து உள்ளதா? உங்களிடமிருந்து கேட்க விரும்புகிறோம்.",

      getInTouch: "தொடர்பு கொள்ளுங்கள்",

      intro:
        "KrishiSahay குறித்து கேள்விகள், மேம்படுத்துவதற்கான பரிந்துரைகள் அல்லது தளத்தைப் பயன்படுத்த உதவி தேவைப்பட்டால் எங்களை தொடர்பு கொள்ளலாம்.",

      email: "மின்னஞ்சல்",
      phone: "தொலைபேசி",
      location: "இடம்",

      projectSupport: "திட்ட ஆதரவு",
      india: "இந்தியா",

      note:
        "🌾 உங்கள் கருத்து விவசாயிகளுக்காக KrishiSahay ஐ மேம்படுத்த உதவும்.",

      sendMessage: "எங்களுக்கு ஒரு செய்தியை அனுப்புங்கள்",

      success:
        "✓ நன்றி! உங்கள் செய்தி பெறப்பட்டது.",

      fullName: "முழு பெயர்",
      emailLabel: "மின்னஞ்சல்",
      phoneNumber: "தொலைபேசி எண்",
      subject: "பொருள்",
      message: "செய்தி",

      namePlaceholder: "உங்கள் பெயரை உள்ளிடவும்",
      emailPlaceholder: "உங்கள் மின்னஞ்சலை உள்ளிடவும்",
      phonePlaceholder: "தொலைபேசி எண்ணை உள்ளிடவும்",
      subjectPlaceholder: "பொருளை உள்ளிடவும்",
      messagePlaceholder: "உங்கள் செய்தியை எழுதவும்...",

      send: "செய்தியை அனுப்பவும்",
    },

    Telugu: {
      title: "KrishiSahay ను సంప్రదించండి",
      subtitle:
        "ఏదైనా ప్రశ్న, సూచన లేదా అభిప్రాయం ఉందా? మీ నుండి వినడానికి మేము సంతోషిస్తాము.",

      getInTouch: "సంప్రదించండి",

      intro:
        "KrishiSahay గురించి ప్రశ్నలు, మెరుగుదల కోసం సూచనలు లేదా ప్లాట్‌ఫారమ్ ఉపయోగించడంలో సహాయం అవసరమైతే మమ్మల్ని సంప్రదించవచ్చు.",

      email: "ఇమెయిల్",
      phone: "ఫోన్",
      location: "స్థానం",

      projectSupport: "ప్రాజెక్ట్ సహాయం",
      india: "భారతదేశం",

      note:
        "🌾 మీ అభిప్రాయం రైతుల కోసం KrishiSahay ను మెరుగుపరచడంలో సహాయపడుతుంది.",

      sendMessage: "మాకు సందేశం పంపండి",

      success:
        "✓ ధన్యవాదాలు! మీ సందేశం స్వీకరించబడింది.",

      fullName: "పూర్తి పేరు",
      emailLabel: "ఇమెయిల్",
      phoneNumber: "ఫోన్ నంబర్",
      subject: "విషయం",
      message: "సందేశం",

      namePlaceholder: "మీ పేరు నమోదు చేయండి",
      emailPlaceholder: "మీ ఇమెయిల్ నమోదు చేయండి",
      phonePlaceholder: "ఫోన్ నంబర్ నమోదు చేయండి",
      subjectPlaceholder: "విషయం నమోదు చేయండి",
      messagePlaceholder: "మీ సందేశాన్ని రాయండి...",

      send: "సందేశం పంపండి",
    },

    Marathi: {
      title: "KrishiSahay शी संपर्क साधा",
      subtitle:
        "प्रश्न, सूचना किंवा अभिप्राय आहे का? आम्हाला तुमच्याकडून ऐकायला आवडेल.",

      getInTouch: "संपर्क साधा",

      intro:
        "KrishiSahay बद्दल प्रश्न, सुधारणा सूचना किंवा प्लॅटफॉर्म वापरण्यासाठी मदत हवी असल्यास आमच्याशी संपर्क साधा.",

      email: "ईमेल",
      phone: "फोन",
      location: "स्थान",

      projectSupport: "प्रकल्प सहाय्य",
      india: "भारत",

      note:
        "🌾 तुमचा अभिप्राय शेतकऱ्यांसाठी KrishiSahay सुधारण्यास मदत करू शकतो.",

      sendMessage: "आम्हाला संदेश पाठवा",

      success:
        "✓ धन्यवाद! तुमचा संदेश प्राप्त झाला आहे.",

      fullName: "पूर्ण नाव",
      emailLabel: "ईमेल",
      phoneNumber: "फोन नंबर",
      subject: "विषय",
      message: "संदेश",

      namePlaceholder: "तुमचे नाव प्रविष्ट करा",
      emailPlaceholder: "तुमचा ईमेल प्रविष्ट करा",
      phonePlaceholder: "फोन नंबर प्रविष्ट करा",
      subjectPlaceholder: "विषय प्रविष्ट करा",
      messagePlaceholder: "तुमचा संदेश लिहा...",

      send: "संदेश पाठवा",
    },

    Bengali: {
      title: "KrishiSahay-এর সাথে যোগাযোগ করুন",
      subtitle:
        "কোনো প্রশ্ন, পরামর্শ বা মতামত আছে? আমরা আপনার কাছ থেকে শুনতে চাই।",

      getInTouch: "যোগাযোগ করুন",

      intro:
        "KrishiSahay সম্পর্কে কোনো প্রশ্ন, উন্নতির পরামর্শ অথবা প্ল্যাটফর্ম ব্যবহারে সাহায্যের প্রয়োজন হলে আমাদের সাথে যোগাযোগ করতে পারেন।",

      email: "ইমেইল",
      phone: "ফোন",
      location: "অবস্থান",

      projectSupport: "প্রকল্প সহায়তা",
      india: "ভারত",

      note:
        "🌾 আপনার মতামত কৃষকদের জন্য KrishiSahay উন্নত করতে সাহায্য করবে।",

      sendMessage: "আমাদের একটি বার্তা পাঠান",

      success:
        "✓ ধন্যবাদ! আপনার বার্তা গ্রহণ করা হয়েছে।",

      fullName: "পূর্ণ নাম",
      emailLabel: "ইমেইল",
      phoneNumber: "ফোন নম্বর",
      subject: "বিষয়",
      message: "বার্তা",

      namePlaceholder: "আপনার নাম লিখুন",
      emailPlaceholder: "আপনার ইমেইল লিখুন",
      phonePlaceholder: "ফোন নম্বর লিখুন",
      subjectPlaceholder: "বিষয় লিখুন",
      messagePlaceholder: "আপনার বার্তা লিখুন...",

      send: "বার্তা পাঠান",
    },

    Gujarati: {
      title: "KrishiSahay નો સંપર્ક કરો",
      subtitle:
        "કોઈ પ્રશ્ન, સૂચન અથવા પ્રતિસાદ છે? અમે તમારી પાસેથી સાંભળવા ઇચ્છીએ છીએ.",

      getInTouch: "સંપર્ક કરો",

      intro:
        "KrishiSahay વિશે કોઈ પ્રશ્ન, સુધારણા માટે સૂચન અથવા પ્લેટફોર્મનો ઉપયોગ કરવામાં સહાય જોઈએ તો અમારો સંપર્ક કરી શકો છો.",

      email: "ઇમેઇલ",
      phone: "ફોન",
      location: "સ્થળ",

      projectSupport: "પ્રોજેક્ટ સહાય",
      india: "ભારત",

      note:
        "🌾 તમારો પ્રતિસાદ ખેડૂતો માટે KrishiSahay સુધારવામાં મદદ કરી શકે છે.",

      sendMessage: "અમને સંદેશ મોકલો",

      success:
        "✓ આભાર! તમારો સંદેશ પ્રાપ્ત થયો છે.",

      fullName: "પૂરું નામ",
      emailLabel: "ઇમેઇલ",
      phoneNumber: "ફોન નંબર",
      subject: "વિષય",
      message: "સંદેશ",

      namePlaceholder: "તમારું નામ દાખલ કરો",
      emailPlaceholder: "તમારું ઇમેઇલ દાખલ કરો",
      phonePlaceholder: "ફોન નંબર દાખલ કરો",
      subjectPlaceholder: "વિષય દાખલ કરો",
      messagePlaceholder: "તમારો સંદેશ લખો...",

      send: "સંદેશ મોકલો",
    },

    Punjabi: {
      title: "KrishiSahay ਨਾਲ ਸੰਪਰਕ ਕਰੋ",
      subtitle:
        "ਕੋਈ ਸਵਾਲ, ਸੁਝਾਅ ਜਾਂ ਫੀਡਬੈਕ ਹੈ? ਅਸੀਂ ਤੁਹਾਡੇ ਤੋਂ ਸੁਣਨਾ ਪਸੰਦ ਕਰਾਂਗੇ।",

      getInTouch: "ਸੰਪਰਕ ਕਰੋ",

      intro:
        "ਜੇਕਰ ਤੁਹਾਡੇ ਕੋਲ KrishiSahay ਬਾਰੇ ਕੋਈ ਸਵਾਲ, ਸੁਧਾਰ ਲਈ ਸੁਝਾਅ ਜਾਂ ਪਲੇਟਫਾਰਮ ਦੀ ਵਰਤੋਂ ਕਰਨ ਵਿੱਚ ਮਦਦ ਦੀ ਲੋੜ ਹੈ, ਤਾਂ ਤੁਸੀਂ ਸਾਡੇ ਨਾਲ ਸੰਪਰਕ ਕਰ ਸਕਦੇ ਹੋ।",

      email: "ਈਮੇਲ",
      phone: "ਫੋਨ",
      location: "ਸਥਾਨ",

      projectSupport: "ਪ੍ਰੋਜੈਕਟ ਸਹਾਇਤਾ",
      india: "ਭਾਰਤ",

      note:
        "🌾 ਤੁਹਾਡਾ ਫੀਡਬੈਕ ਕਿਸਾਨਾਂ ਲਈ KrishiSahay ਨੂੰ ਬਿਹਤਰ ਬਣਾਉਣ ਵਿੱਚ ਮਦਦ ਕਰ ਸਕਦਾ ਹੈ।",

      sendMessage: "ਸਾਨੂੰ ਸੁਨੇਹਾ ਭੇਜੋ",

      success:
        "✓ ਧੰਨਵਾਦ! ਤੁਹਾਡਾ ਸੁਨੇਹਾ ਪ੍ਰਾਪਤ ਹੋ ਗਿਆ ਹੈ।",

      fullName: "ਪੂਰਾ ਨਾਮ",
      emailLabel: "ਈਮੇਲ",
      phoneNumber: "ਫੋਨ ਨੰਬਰ",
      subject: "ਵਿਸ਼ਾ",
      message: "ਸੁਨੇਹਾ",

      namePlaceholder: "ਆਪਣਾ ਨਾਮ ਦਰਜ ਕਰੋ",
      emailPlaceholder: "ਆਪਣਾ ਈਮੇਲ ਦਰਜ ਕਰੋ",
      phonePlaceholder: "ਫੋਨ ਨੰਬਰ ਦਰਜ ਕਰੋ",
      subjectPlaceholder: "ਵਿਸ਼ਾ ਦਰਜ ਕਰੋ",
      messagePlaceholder: "ਆਪਣਾ ਸੁਨੇਹਾ ਲਿਖੋ...",

      send: "ਸੁਨੇਹਾ ਭੇਜੋ",
    },

    Odia: {
      title: "KrishiSahay ସହିତ ଯୋଗାଯୋଗ",
      subtitle:
        "କୌଣସି ପ୍ରଶ୍ନ, ପରାମର୍ଶ କିମ୍ବା ମତାମତ ଅଛି କି? ଆମେ ଆପଣଙ୍କଠାରୁ ଶୁଣିବାକୁ ଚାହୁଁଛୁ।",

      getInTouch: "ଯୋଗାଯୋଗ କରନ୍ତୁ",

      intro:
        "KrishiSahay ବିଷୟରେ ପ୍ରଶ୍ନ, ଉନ୍ନତି ପାଇଁ ପରାମର୍ଶ କିମ୍ବା ପ୍ଲାଟଫର୍ମ ବ୍ୟବହାରରେ ସହାୟତା ଆବଶ୍ୟକ ହେଲେ ଆମ ସହିତ ଯୋଗାଯୋଗ କରନ୍ତୁ।",

      email: "ଇମେଲ୍",
      phone: "ଫୋନ୍",
      location: "ସ୍ଥାନ",

      projectSupport: "ପ୍ରକଳ୍ପ ସହାୟତା",
      india: "ଭାରତ",

      note:
        "🌾 ଆପଣଙ୍କ ମତାମତ କୃଷକମାନଙ୍କ ପାଇଁ KrishiSahay କୁ ଉନ୍ନତ କରିବାରେ ସାହାଯ୍ୟ କରିବ।",

      sendMessage: "ଆମକୁ ଏକ ବାର୍ତ୍ତା ପଠାନ୍ତୁ",

      success:
        "✓ ଧନ୍ୟବାଦ! ଆପଣଙ୍କ ବାର୍ତ୍ତା ଗ୍ରହଣ କରାଯାଇଛି।",

      fullName: "ପୂର୍ଣ୍ଣ ନାମ",
      emailLabel: "ଇମେଲ୍",
      phoneNumber: "ଫୋନ୍ ନମ୍ବର",
      subject: "ବିଷୟ",
      message: "ବାର୍ତ୍ତା",

      namePlaceholder: "ଆପଣଙ୍କ ନାମ ଲେଖନ୍ତୁ",
      emailPlaceholder: "ଆପଣଙ୍କ ଇମେଲ୍ ଲେଖନ୍ତୁ",
      phonePlaceholder: "ଫୋନ୍ ନମ୍ବର ଲେଖନ୍ତୁ",
      subjectPlaceholder: "ବିଷୟ ଲେଖନ୍ତୁ",
      messagePlaceholder: "ଆପଣଙ୍କ ବାର୍ତ୍ତା ଲେଖନ୍ତୁ...",

      send: "ବାର୍ତ୍ତା ପଠାନ୍ତୁ",
    },
  };

  const text = translations[language] || translations.English;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
  };

  return (
    <div className="contact-page">

      {/* HEADER */}

      <section className="contact-hero">

        <div className="contact-hero-icon">
          📩
        </div>

        <div>
          <h1>{text.title}</h1>

          <p>
            {text.subtitle}
          </p>
        </div>

      </section>

      {/* CONTENT */}

      <div className="contact-layout">

        {/* CONTACT INFORMATION */}

        <div className="contact-info">

          <h2>{text.getInTouch}</h2>

          <p>
            {text.intro}
          </p>

          <div className="contact-info-item">

            <div className="contact-info-icon">
              <FaEnvelope />
            </div>

            <div>
              <small>{text.email}</small>
              <strong>{text.projectSupport}</strong>
            </div>

          </div>

          <div className="contact-info-item">

            <div className="contact-info-icon">
              <FaPhone />
            </div>

            <div>
              <small>{text.phone}</small>
              <strong>{text.projectSupport}</strong>
            </div>

          </div>

          <div className="contact-info-item">

            <div className="contact-info-icon">
              <FaMapMarkerAlt />
            </div>

            <div>
              <small>{text.location}</small>
              <strong>{text.india}</strong>
            </div>

          </div>

          <div className="contact-note">
            {text.note}
          </div>

        </div>

        {/* FORM */}

        <div className="contact-form-card">

          <h2>{text.sendMessage}</h2>

          {submitted && (
            <div className="contact-success">
              {text.success}
            </div>
          )}

          <form onSubmit={handleSubmit}>

            <div className="contact-form-row">

              <div className="contact-field">

                <label>{text.fullName}</label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder={text.namePlaceholder}
                  required
                />

              </div>

              <div className="contact-field">

                <label>{text.emailLabel}</label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder={text.emailPlaceholder}
                  required
                />

              </div>

            </div>

            <div className="contact-form-row">

              <div className="contact-field">

                <label>{text.phoneNumber}</label>

                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder={text.phonePlaceholder}
                />

              </div>

              <div className="contact-field">

                <label>{text.subject}</label>

                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder={text.subjectPlaceholder}
                  required
                />

              </div>

            </div>

            <div className="contact-field">

              <label>{text.message}</label>

              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder={text.messagePlaceholder}
                rows="6"
                required
              />

            </div>

            <button
              type="submit"
              className="contact-submit"
            >
              <FaPaperPlane />
              {text.send}
            </button>

          </form>

        </div>

      </div>

    </div>
  );
}

export default Contact;