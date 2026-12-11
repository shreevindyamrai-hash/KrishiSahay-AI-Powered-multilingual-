import {
  FaSeedling,
  FaRobot,
  FaUsers,
  FaGlobeAsia,
  FaDatabase,
} from "react-icons/fa";

import "../styles/About.css";

import { useLanguage } from "../context/LanguageContext";

function About() {
  const { language } = useLanguage();

  const translations = {
    English: {
      title: "About KrishiSahay",
      subtitle:
        "AI-powered multilingual agricultural assistance for smarter and more informed farming.",

      whatTitle: "What is KrishiSahay?",

      whatText1:
        "KrishiSahay is an AI-powered multilingual farming assistant developed to help farmers access useful agricultural information through a simple and easy-to-use web application.",

      whatText2:
        "The platform provides AI-based farming advice, crop disease assistance, weather information, government scheme details, market price information, and access to previous recommendations.",

      objectiveTitle: "Our Objective",

      objectiveText:
        "The main objective of KrishiSahay is to make useful agricultural information easier for farmers to access and understand. The system aims to support farmers in making better-informed decisions regarding their crops and farming activities.",

      whyTitle: "Why KrishiSahay?",

      aiTitle: "Artificial Intelligence",
      aiText:
        "Uses AI technology to provide farming-related recommendations and crop assistance.",

      languageTitle: "Multilingual Access",
      languageText:
        "Supports multiple languages so agricultural information can be easier to understand.",

      farmerTitle: "Farmer Focused",
      farmerText:
        "Designed around common information needs of farmers and agricultural users.",

      informationTitle: "Information in One Place",
      informationText:
        "Brings farming advice, weather, schemes, history, and market information together.",

      technologyTitle: "Technology Behind KrishiSahay",

      visionTitle: "Our Vision",

      visionText:
        "To make agricultural information more accessible, understandable, and useful by combining modern technology with farmer-focused solutions.",
    },

    Malayalam: {
      title: "കൃഷിസഹായിയെക്കുറിച്ച്",
      subtitle:
        "സ്മാർട്ടും കൂടുതൽ വിവരാധിഷ്ഠിതവുമായ കൃഷിക്കായി AI അടിസ്ഥാനമാക്കിയുള്ള ബഹുഭാഷാ കാർഷിക സഹായം.",

      whatTitle: "എന്താണ് KrishiSahay?",

      whatText1:
        "ലളിതവും ഉപയോഗിക്കാൻ എളുപ്പമുള്ളതുമായ വെബ് ആപ്ലിക്കേഷനിലൂടെ കർഷകർക്ക് ആവശ്യമായ കാർഷിക വിവരങ്ങൾ ലഭ്യമാക്കുന്നതിനായി വികസിപ്പിച്ച AI അടിസ്ഥാനമാക്കിയുള്ള ബഹുഭാഷാ കർഷക സഹായിയാണ് KrishiSahay.",

      whatText2:
        "AI അടിസ്ഥാനമാക്കിയുള്ള കൃഷി ഉപദേശം, വിള രോഗ സഹായം, കാലാവസ്ഥാ വിവരങ്ങൾ, സർക്കാർ പദ്ധതികളുടെ വിവരങ്ങൾ, വിപണി വില വിവരങ്ങൾ, മുൻ ശുപാർശകൾ എന്നിവ പ്ലാറ്റ്ഫോം നൽകുന്നു.",

      objectiveTitle: "ഞങ്ങളുടെ ലക്ഷ്യം",

      objectiveText:
        "ഉപയോഗപ്രദമായ കാർഷിക വിവരങ്ങൾ കർഷകർക്ക് എളുപ്പത്തിൽ ലഭ്യമാക്കുകയും മനസ്സിലാക്കാൻ സഹായിക്കുകയും ചെയ്യുക എന്നതാണ് KrishiSahayയുടെ പ്രധാന ലക്ഷ്യം. വിളകളെയും കൃഷി പ്രവർത്തനങ്ങളെയും കുറിച്ച് മികച്ച തീരുമാനങ്ങൾ എടുക്കാൻ കർഷകരെ സഹായിക്കുകയാണ് ഈ സംവിധാനം ലക്ഷ്യമിടുന്നത്.",

      whyTitle: "എന്തുകൊണ്ട് KrishiSahay?",

      aiTitle: "കൃത്രിമ ബുദ്ധി",
      aiText:
        "കൃഷിയുമായി ബന്ധപ്പെട്ട ശുപാർശകളും വിള സഹായവും നൽകുന്നതിനായി AI സാങ്കേതികവിദ്യ ഉപയോഗിക്കുന്നു.",

      languageTitle: "ബഹുഭാഷാ പിന്തുണ",
      languageText:
        "കാർഷിക വിവരങ്ങൾ എളുപ്പത്തിൽ മനസ്സിലാക്കുന്നതിനായി നിരവധി ഭാഷകളെ പിന്തുണയ്ക്കുന്നു.",

      farmerTitle: "കർഷക കേന്ദ്രീകൃതം",
      farmerText:
        "കർഷകരുടെയും കാർഷിക ഉപയോക്താക്കളുടെയും സാധാരണ വിവര ആവശ്യങ്ങൾ പരിഗണിച്ച് രൂപകൽപ്പന ചെയ്തിരിക്കുന്നു.",

      informationTitle: "വിവരങ്ങൾ ഒരിടത്ത്",
      informationText:
        "കൃഷി ഉപദേശം, കാലാവസ്ഥ, സർക്കാർ പദ്ധതികൾ, ചരിത്രം, വിപണി വിവരങ്ങൾ എന്നിവ ഒരൊറ്റ പ്ലാറ്റ്ഫോമിൽ ലഭ്യമാക്കുന്നു.",

      technologyTitle: "KrishiSahayയുടെ സാങ്കേതികവിദ്യ",

      visionTitle: "ഞങ്ങളുടെ ദർശനം",

      visionText:
        "ആധുനിക സാങ്കേതികവിദ്യയും കർഷക കേന്ദ്രീകൃത പരിഹാരങ്ങളും സംയോജിപ്പിച്ച് കാർഷിക വിവരങ്ങൾ കൂടുതൽ എളുപ്പത്തിൽ ലഭ്യമാക്കുകയും മനസ്സിലാക്കാനും ഉപയോഗിക്കാനും സഹായിക്കുകയും ചെയ്യുക.",
    },

    Hindi: {
      title: "KrishiSahay के बारे में",
      subtitle:
        "स्मार्ट और बेहतर कृषि निर्णयों के लिए AI आधारित बहुभाषी कृषि सहायता।",

      whatTitle: "KrishiSahay क्या है?",

      whatText1:
        "KrishiSahay एक AI आधारित बहुभाषी कृषि सहायक है जिसे सरल और उपयोग में आसान वेब एप्लिकेशन के माध्यम से किसानों को उपयोगी कृषि जानकारी उपलब्ध कराने के लिए विकसित किया गया है।",

      whatText2:
        "यह प्लेटफॉर्म AI आधारित कृषि सलाह, फसल रोग सहायता, मौसम की जानकारी, सरकारी योजनाओं की जानकारी, बाजार मूल्य और पिछली सिफारिशों की सुविधा प्रदान करता है।",

      objectiveTitle: "हमारा उद्देश्य",

      objectiveText:
        "KrishiSahay का मुख्य उद्देश्य किसानों के लिए उपयोगी कृषि जानकारी को आसानी से उपलब्ध और समझने योग्य बनाना है। यह प्रणाली किसानों को अपनी फसलों और कृषि गतिविधियों के बारे में बेहतर निर्णय लेने में सहायता करती है।",

      whyTitle: "KrishiSahay क्यों?",

      aiTitle: "कृत्रिम बुद्धिमत्ता",
      aiText:
        "कृषि संबंधी सुझाव और फसल सहायता प्रदान करने के लिए AI तकनीक का उपयोग करता है।",

      languageTitle: "बहुभाषी सुविधा",
      languageText:
        "कृषि जानकारी को आसानी से समझने के लिए कई भाषाओं का समर्थन करता है।",

      farmerTitle: "किसान केंद्रित",
      farmerText:
        "किसानों और कृषि उपयोगकर्ताओं की सामान्य सूचना आवश्यकताओं को ध्यान में रखकर बनाया गया है।",

      informationTitle: "जानकारी एक ही स्थान पर",
      informationText:
        "कृषि सलाह, मौसम, सरकारी योजनाएं, इतिहास और बाजार की जानकारी एक ही प्लेटफॉर्म पर उपलब्ध कराता है।",

      technologyTitle: "KrishiSahay के पीछे की तकनीक",

      visionTitle: "हमारा दृष्टिकोण",

      visionText:
        "आधुनिक तकनीक और किसान-केंद्रित समाधानों को जोड़कर कृषि जानकारी को अधिक सुलभ, समझने योग्य और उपयोगी बनाना।",
    },

    Kannada: {
      title: "KrishiSahay ಕುರಿತು",
      subtitle:
        "ಸ್ಮಾರ್ಟ್ ಮತ್ತು ಉತ್ತಮ ಕೃಷಿ ನಿರ್ಧಾರಗಳಿಗಾಗಿ AI ಆಧಾರಿತ ಬಹುಭಾಷಾ ಕೃಷಿ ಸಹಾಯ.",

      whatTitle: "KrishiSahay ಎಂದರೇನು?",

      whatText1:
        "KrishiSahay ಸರಳ ಮತ್ತು ಬಳಸಲು ಸುಲಭವಾದ ವೆಬ್ ಅಪ್ಲಿಕೇಶನ್ ಮೂಲಕ ರೈತರಿಗೆ ಉಪಯುಕ್ತ ಕೃಷಿ ಮಾಹಿತಿಯನ್ನು ಒದಗಿಸಲು ಅಭಿವೃದ್ಧಿಪಡಿಸಲಾದ AI ಆಧಾರಿತ ಬಹುಭಾಷಾ ಕೃಷಿ ಸಹಾಯಕವಾಗಿದೆ.",

      whatText2:
        "ಈ ವೇದಿಕೆಯು AI ಆಧಾರಿತ ಕೃಷಿ ಸಲಹೆ, ಬೆಳೆ ರೋಗ ಸಹಾಯ, ಹವಾಮಾನ ಮಾಹಿತಿ, ಸರ್ಕಾರಿ ಯೋಜನೆಗಳ ಮಾಹಿತಿ, ಮಾರುಕಟ್ಟೆ ಬೆಲೆ ಮಾಹಿತಿ ಮತ್ತು ಹಿಂದಿನ ಶಿಫಾರಸುಗಳನ್ನು ಒದಗಿಸುತ್ತದೆ.",

      objectiveTitle: "ನಮ್ಮ ಉದ್ದೇಶ",

      objectiveText:
        "ರೈತರಿಗೆ ಉಪಯುಕ್ತ ಕೃಷಿ ಮಾಹಿತಿಯನ್ನು ಸುಲಭವಾಗಿ ಪಡೆಯಲು ಮತ್ತು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ಸಹಾಯ ಮಾಡುವುದು KrishiSahayನ ಮುಖ್ಯ ಉದ್ದೇಶವಾಗಿದೆ. ರೈತರು ತಮ್ಮ ಬೆಳೆಗಳು ಮತ್ತು ಕೃಷಿ ಚಟುವಟಿಕೆಗಳ ಕುರಿತು ಉತ್ತಮ ನಿರ್ಧಾರಗಳನ್ನು ತೆಗೆದುಕೊಳ್ಳಲು ಈ ವ್ಯವಸ್ಥೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ.",

      whyTitle: "ಏಕೆ KrishiSahay?",

      aiTitle: "ಕೃತಕ ಬುದ್ಧಿಮತ್ತೆ",
      aiText:
        "ಕೃಷಿ ಸಂಬಂಧಿತ ಶಿಫಾರಸುಗಳು ಮತ್ತು ಬೆಳೆ ಸಹಾಯವನ್ನು ಒದಗಿಸಲು AI ತಂತ್ರಜ್ಞಾನವನ್ನು ಬಳಸುತ್ತದೆ.",

      languageTitle: "ಬಹುಭಾಷಾ ಬೆಂಬಲ",
      languageText:
        "ಕೃಷಿ ಮಾಹಿತಿಯನ್ನು ಸುಲಭವಾಗಿ ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ಹಲವಾರು ಭಾಷೆಗಳನ್ನು ಬೆಂಬಲಿಸುತ್ತದೆ.",

      farmerTitle: "ರೈತ ಕೇಂದ್ರಿತ",
      farmerText:
        "ರೈತರು ಮತ್ತು ಕೃಷಿ ಬಳಕೆದಾರರ ಸಾಮಾನ್ಯ ಮಾಹಿತಿ ಅಗತ್ಯಗಳನ್ನು ಗಮನದಲ್ಲಿಟ್ಟುಕೊಂಡು ವಿನ್ಯಾಸಗೊಳಿಸಲಾಗಿದೆ.",

      informationTitle: "ಮಾಹಿತಿ ಒಂದೇ ಸ್ಥಳದಲ್ಲಿ",
      informationText:
        "ಕೃಷಿ ಸಲಹೆ, ಹವಾಮಾನ, ಯೋಜನೆಗಳು, ಇತಿಹಾಸ ಮತ್ತು ಮಾರುಕಟ್ಟೆ ಮಾಹಿತಿಯನ್ನು ಒಂದೇ ವೇದಿಕೆಯಲ್ಲಿ ಒದಗಿಸುತ್ತದೆ.",

      technologyTitle: "KrishiSahay ಹಿಂದಿನ ತಂತ್ರಜ್ಞಾನ",

      visionTitle: "ನಮ್ಮ ದೃಷ್ಟಿಕೋನ",

      visionText:
        "ಆಧುನಿಕ ತಂತ್ರಜ್ಞಾನ ಮತ್ತು ರೈತ ಕೇಂದ್ರಿತ ಪರಿಹಾರಗಳನ್ನು ಸಂಯೋಜಿಸುವ ಮೂಲಕ ಕೃಷಿ ಮಾಹಿತಿಯನ್ನು ಹೆಚ್ಚು ಸುಲಭವಾಗಿ ಲಭ್ಯವಾಗುವಂತೆ, ಅರ್ಥವಾಗುವಂತೆ ಮತ್ತು ಉಪಯುಕ್ತವಾಗುವಂತೆ ಮಾಡುವುದು.",
    },

    Tamil: {
      title: "KrishiSahay பற்றி",
      subtitle:
        "சிறந்த மற்றும் தகவலறிந்த விவசாய முடிவுகளுக்கான AI அடிப்படையிலான பல்மொழி விவசாய உதவி.",

      whatTitle: "KrishiSahay என்றால் என்ன?",

      whatText1:
        "KrishiSahay என்பது எளிமையான மற்றும் பயன்படுத்த எளிதான இணைய பயன்பாட்டின் மூலம் விவசாயிகளுக்கு பயனுள்ள விவசாய தகவல்களை வழங்க உருவாக்கப்பட்ட AI அடிப்படையிலான பல்மொழி விவசாய உதவியாளர் ஆகும்.",

      whatText2:
        "இந்த தளம் AI அடிப்படையிலான விவசாய ஆலோசனை, பயிர் நோய் உதவி, வானிலை தகவல், அரசு திட்டங்கள், சந்தை விலை தகவல் மற்றும் முந்தைய பரிந்துரைகளை வழங்குகிறது.",

      objectiveTitle: "எங்கள் நோக்கம்",

      objectiveText:
        "பயனுள்ள விவசாய தகவல்களை விவசாயிகள் எளிதாக அணுகவும் புரிந்துகொள்ளவும் செய்வதே KrishiSahay இன் முக்கிய நோக்கம்.",

      whyTitle: "ஏன் KrishiSahay?",

      aiTitle: "செயற்கை நுண்ணறிவு",
      aiText:
        "விவசாய பரிந்துரைகள் மற்றும் பயிர் உதவிகளை வழங்க AI தொழில்நுட்பத்தைப் பயன்படுத்துகிறது.",

      languageTitle: "பல்மொழி அணுகல்",
      languageText:
        "விவசாய தகவல்களை எளிதாகப் புரிந்துகொள்ள பல மொழிகளை ஆதரிக்கிறது.",

      farmerTitle: "விவசாயி மையப்படுத்தப்பட்டது",
      farmerText:
        "விவசாயிகள் மற்றும் விவசாய பயனர்களின் பொதுவான தகவல் தேவைகளை கருத்தில் கொண்டு வடிவமைக்கப்பட்டுள்ளது.",

      informationTitle: "தகவல்கள் ஒரே இடத்தில்",
      informationText:
        "விவசாய ஆலோசனை, வானிலை, திட்டங்கள், வரலாறு மற்றும் சந்தை தகவல்களை ஒரே தளத்தில் வழங்குகிறது.",

      technologyTitle: "KrishiSahay பயன்படுத்தும் தொழில்நுட்பம்",

      visionTitle: "எங்கள் பார்வை",

      visionText:
        "நவீன தொழில்நுட்பத்தையும் விவசாயி மையப்படுத்தப்பட்ட தீர்வுகளையும் இணைத்து விவசாய தகவல்களை எளிதாக அணுகக்கூடியதாகவும் புரிந்துகொள்ளக்கூடியதாகவும் பயனுள்ளதாகவும் மாற்றுவது.",
    },

    Telugu: {
      title: "KrishiSahay గురించి",
      subtitle:
        "మెరుగైన వ్యవసాయ నిర్ణయాల కోసం AI ఆధారిత బహుభాషా వ్యవసాయ సహాయం.",

      whatTitle: "KrishiSahay అంటే ఏమిటి?",

      whatText1:
        "KrishiSahay అనేది రైతులకు ఉపయోగకరమైన వ్యవసాయ సమాచారాన్ని సరళమైన మరియు ఉపయోగించడానికి సులభమైన వెబ్ అప్లికేషన్ ద్వారా అందించడానికి అభివృద్ధి చేసిన AI ఆధారిత బహుభాషా వ్యవసాయ సహాయకుడు.",

      whatText2:
        "ఈ ప్లాట్‌ఫారమ్ AI ఆధారిత వ్యవసాయ సలహాలు, పంట వ్యాధి సహాయం, వాతావరణ సమాచారం, ప్రభుత్వ పథకాల వివరాలు, మార్కెట్ ధరల సమాచారం మరియు గత సిఫార్సులను అందిస్తుంది.",

      objectiveTitle: "మా లక్ష్యం",

      objectiveText:
        "ఉపయోగకరమైన వ్యవసాయ సమాచారాన్ని రైతులు సులభంగా పొందడానికి మరియు అర్థం చేసుకోవడానికి సహాయపడటం KrishiSahay యొక్క ప్రధాన లక్ష్యం.",

      whyTitle: "ఎందుకు KrishiSahay?",

      aiTitle: "కృత్రిమ మేధస్సు",
      aiText:
        "వ్యవసాయ సిఫార్సులు మరియు పంట సహాయాన్ని అందించడానికి AI సాంకేతికతను ఉపయోగిస్తుంది.",

      languageTitle: "బహుభాషా ప్రాప్యత",
      languageText:
        "వ్యవసాయ సమాచారాన్ని సులభంగా అర్థం చేసుకోవడానికి అనేక భాషలకు మద్దతు ఇస్తుంది.",

      farmerTitle: "రైతు కేంద్రిత",
      farmerText:
        "రైతులు మరియు వ్యవసాయ వినియోగదారుల సాధారణ సమాచార అవసరాలను దృష్టిలో ఉంచుకొని రూపొందించబడింది.",

      informationTitle: "సమాచారం ఒకే చోట",
      informationText:
        "వ్యవసాయ సలహాలు, వాతావరణం, పథకాలు, చరిత్ర మరియు మార్కెట్ సమాచారాన్ని ఒకే ప్లాట్‌ఫారమ్‌లో అందిస్తుంది.",

      technologyTitle: "KrishiSahay వెనుక ఉన్న సాంకేతికత",

      visionTitle: "మా దృష్టికోణం",

      visionText:
        "ఆధునిక సాంకేతికతను రైతు కేంద్రిత పరిష్కారాలతో కలిపి వ్యవసాయ సమాచారాన్ని మరింత అందుబాటులో, అర్థమయ్యేలా మరియు ఉపయోగకరంగా చేయడం.",
    },

    Marathi: {
      title: "KrishiSahay बद्दल",
      subtitle:
        "स्मार्ट आणि अधिक माहितीपूर्ण शेतीसाठी AI आधारित बहुभाषिक कृषी सहाय्य.",

      whatTitle: "KrishiSahay म्हणजे काय?",

      whatText1:
        "KrishiSahay हे AI आधारित बहुभाषिक कृषी सहाय्यक आहे, जे सोप्या आणि वापरण्यास सुलभ वेब अॅप्लिकेशनद्वारे शेतकऱ्यांना उपयुक्त कृषी माहिती उपलब्ध करून देण्यासाठी विकसित केले आहे.",

      whatText2:
        "हे व्यासपीठ AI आधारित कृषी सल्ला, पीक रोग सहाय्य, हवामान माहिती, सरकारी योजनांची माहिती, बाजारभाव आणि मागील शिफारसी उपलब्ध करून देते.",

      objectiveTitle: "आमचे उद्दिष्ट",

      objectiveText:
        "उपयुक्त कृषी माहिती शेतकऱ्यांना सहज उपलब्ध करून देणे आणि ती समजण्यास सोपी करणे हे KrishiSahay चे मुख्य उद्दिष्ट आहे.",

      whyTitle: "KrishiSahay का?",

      aiTitle: "कृत्रिम बुद्धिमत्ता",
      aiText:
        "कृषी संबंधित शिफारसी आणि पीक सहाय्य देण्यासाठी AI तंत्रज्ञानाचा वापर करते.",

      languageTitle: "बहुभाषिक प्रवेश",
      languageText:
        "कृषी माहिती सहज समजण्यासाठी अनेक भाषांना समर्थन देते.",

      farmerTitle: "शेतकरी केंद्रित",
      farmerText:
        "शेतकरी आणि कृषी वापरकर्त्यांच्या सामान्य माहितीच्या गरजा लक्षात घेऊन तयार केले आहे.",

      informationTitle: "माहिती एका ठिकाणी",
      informationText:
        "कृषी सल्ला, हवामान, योजना, इतिहास आणि बाजार माहिती एकाच व्यासपीठावर उपलब्ध करून देते.",

      technologyTitle: "KrishiSahay मागील तंत्रज्ञान",

      visionTitle: "आमची दृष्टी",

      visionText:
        "आधुनिक तंत्रज्ञान आणि शेतकरी-केंद्रित उपाय एकत्र करून कृषी माहिती अधिक सुलभ, समजण्यास सोपी आणि उपयुक्त बनवणे.",
    },

    Bengali: {
      title: "KrishiSahay সম্পর্কে",
      subtitle:
        "স্মার্ট এবং তথ্যভিত্তিক কৃষির জন্য AI ভিত্তিক বহুভাষিক কৃষি সহায়তা।",

      whatTitle: "KrishiSahay কী?",

      whatText1:
        "KrishiSahay একটি AI ভিত্তিক বহুভাষিক কৃষি সহায়ক, যা সহজ এবং ব্যবহারবান্ধব ওয়েব অ্যাপ্লিকেশনের মাধ্যমে কৃষকদের দরকারী কৃষি তথ্য প্রদান করার জন্য তৈরি করা হয়েছে।",

      whatText2:
        "এই প্ল্যাটফর্মটি AI ভিত্তিক কৃষি পরামর্শ, ফসলের রোগ সহায়তা, আবহাওয়ার তথ্য, সরকারি প্রকল্পের তথ্য, বাজার মূল্য এবং পূর্ববর্তী সুপারিশ প্রদান করে।",

      objectiveTitle: "আমাদের উদ্দেশ্য",

      objectiveText:
        "কৃষকদের জন্য দরকারী কৃষি তথ্য সহজে পাওয়া এবং বোঝার সুযোগ তৈরি করাই KrishiSahay-এর প্রধান উদ্দেশ্য।",

      whyTitle: "কেন KrishiSahay?",

      aiTitle: "কৃত্রিম বুদ্ধিমত্তা",
      aiText:
        "কৃষি সম্পর্কিত পরামর্শ এবং ফসল সহায়তা প্রদানের জন্য AI প্রযুক্তি ব্যবহার করে।",

      languageTitle: "বহুভাষিক সুবিধা",
      languageText:
        "কৃষি তথ্য সহজে বোঝার জন্য একাধিক ভাষা সমর্থন করে।",

      farmerTitle: "কৃষক কেন্দ্রিক",
      farmerText:
        "কৃষক এবং কৃষি ব্যবহারকারীদের সাধারণ তথ্যের প্রয়োজনকে কেন্দ্র করে তৈরি করা হয়েছে।",

      informationTitle: "তথ্য এক জায়গায়",
      informationText:
        "কৃষি পরামর্শ, আবহাওয়া, প্রকল্প, ইতিহাস এবং বাজার তথ্য এক প্ল্যাটফর্মে প্রদান করে।",

      technologyTitle: "KrishiSahay-এর প্রযুক্তি",

      visionTitle: "আমাদের দৃষ্টিভঙ্গি",

      visionText:
        "আধুনিক প্রযুক্তি এবং কৃষক-কেন্দ্রিক সমাধান একত্র করে কৃষি তথ্যকে আরও সহজলভ্য, বোধগম্য এবং কার্যকর করা।",
    },

    Gujarati: {
      title: "KrishiSahay વિશે",
      subtitle:
        "સ્માર્ટ અને માહિતીસભર ખેતી માટે AI આધારિત બહુભાષી કૃષિ સહાય.",

      whatTitle: "KrishiSahay શું છે?",

      whatText1:
        "KrishiSahay એ AI આધારિત બહુભાષી કૃષિ સહાયક છે, જે સરળ અને ઉપયોગમાં સરળ વેબ એપ્લિકેશન દ્વારા ખેડૂતોને ઉપયોગી કૃષિ માહિતી ઉપલબ્ધ કરાવવા માટે વિકસાવવામાં આવ્યું છે.",

      whatText2:
        "આ પ્લેટફોર્મ AI આધારિત કૃષિ સલાહ, પાક રોગ સહાય, હવામાન માહિતી, સરકારી યોજનાઓ, બજાર ભાવ અને અગાઉની ભલામણો પ્રદાન કરે છે.",

      objectiveTitle: "અમારો ઉદ્દેશ્ય",

      objectiveText:
        "ખેડૂતો માટે ઉપયોગી કૃષિ માહિતીને સરળતાથી ઉપલબ્ધ અને સમજવા યોગ્ય બનાવવાનો KrishiSahayનો મુખ્ય ઉદ્દેશ્ય છે.",

      whyTitle: "KrishiSahay શા માટે?",

      aiTitle: "કૃત્રિમ બુદ્ધિમત્તા",
      aiText:
        "કૃષિ સંબંધિત ભલામણો અને પાક સહાય આપવા માટે AI ટેકનોલોજીનો ઉપયોગ કરે છે.",

      languageTitle: "બહુભાષી ઍક્સેસ",
      languageText:
        "કૃષિ માહિતી સરળતાથી સમજવા માટે અનેક ભાષાઓને સપોર્ટ કરે છે.",

      farmerTitle: "ખેડૂત કેન્દ્રિત",
      farmerText:
        "ખેડૂતો અને કૃષિ વપરાશકર્તાઓની સામાન્ય માહિતીની જરૂરિયાતોને ધ્યાનમાં રાખીને બનાવવામાં આવ્યું છે.",

      informationTitle: "માહિતી એક જ જગ્યાએ",
      informationText:
        "કૃષિ સલાહ, હવામાન, યોજનાઓ, ઇતિહાસ અને બજાર માહિતી એક જ પ્લેટફોર્મ પર લાવે છે.",

      technologyTitle: "KrishiSahay પાછળની ટેકનોલોજી",

      visionTitle: "અમારો દ્રષ્ટિકોણ",

      visionText:
        "આધુનિક ટેકનોલોજી અને ખેડૂત કેન્દ્રિત ઉકેલોને જોડીને કૃષિ માહિતીને વધુ સુલભ, સમજવા યોગ્ય અને ઉપયોગી બનાવવી.",
    },

    Punjabi: {
      title: "KrishiSahay ਬਾਰੇ",
      subtitle:
        "ਸਮਾਰਟ ਅਤੇ ਜਾਣਕਾਰੀਪੂਰਨ ਖੇਤੀ ਲਈ AI ਅਧਾਰਿਤ ਬਹੁਭਾਸ਼ੀ ਖੇਤੀ ਸਹਾਇਤਾ।",

      whatTitle: "KrishiSahay ਕੀ ਹੈ?",

      whatText1:
        "KrishiSahay ਇੱਕ AI ਅਧਾਰਿਤ ਬਹੁਭਾਸ਼ੀ ਖੇਤੀ ਸਹਾਇਕ ਹੈ ਜੋ ਸਧਾਰਨ ਅਤੇ ਵਰਤਣ ਵਿੱਚ ਆਸਾਨ ਵੈੱਬ ਐਪਲੀਕੇਸ਼ਨ ਰਾਹੀਂ ਕਿਸਾਨਾਂ ਨੂੰ ਲਾਭਦਾਇਕ ਖੇਤੀ ਜਾਣਕਾਰੀ ਪ੍ਰਦਾਨ ਕਰਨ ਲਈ ਤਿਆਰ ਕੀਤਾ ਗਿਆ ਹੈ।",

      whatText2:
        "ਇਹ ਪਲੇਟਫਾਰਮ AI ਅਧਾਰਿਤ ਖੇਤੀ ਸਲਾਹ, ਫਸਲ ਰੋਗ ਸਹਾਇਤਾ, ਮੌਸਮ ਦੀ ਜਾਣਕਾਰੀ, ਸਰਕਾਰੀ ਯੋਜਨਾਵਾਂ, ਮਾਰਕੀਟ ਕੀਮਤਾਂ ਅਤੇ ਪਿਛਲੀਆਂ ਸਿਫਾਰਸ਼ਾਂ ਪ੍ਰਦਾਨ ਕਰਦਾ ਹੈ।",

      objectiveTitle: "ਸਾਡਾ ਉਦੇਸ਼",

      objectiveText:
        "ਕਿਸਾਨਾਂ ਲਈ ਲਾਭਦਾਇਕ ਖੇਤੀ ਜਾਣਕਾਰੀ ਨੂੰ ਆਸਾਨੀ ਨਾਲ ਉਪਲਬਧ ਅਤੇ ਸਮਝਣਯੋਗ ਬਣਾਉਣਾ KrishiSahay ਦਾ ਮੁੱਖ ਉਦੇਸ਼ ਹੈ।",

      whyTitle: "KrishiSahay ਕਿਉਂ?",

      aiTitle: "ਕ੍ਰਿਤ੍ਰਿਮ ਬੁੱਧੀ",
      aiText:
        "ਖੇਤੀ ਸੰਬੰਧੀ ਸਿਫਾਰਸ਼ਾਂ ਅਤੇ ਫਸਲ ਸਹਾਇਤਾ ਪ੍ਰਦਾਨ ਕਰਨ ਲਈ AI ਤਕਨਾਲੋਜੀ ਦੀ ਵਰਤੋਂ ਕਰਦਾ ਹੈ।",

      languageTitle: "ਬਹੁਭਾਸ਼ੀ ਪਹੁੰਚ",
      languageText:
        "ਖੇਤੀ ਜਾਣਕਾਰੀ ਨੂੰ ਆਸਾਨੀ ਨਾਲ ਸਮਝਣ ਲਈ ਕਈ ਭਾਸ਼ਾਵਾਂ ਦਾ ਸਮਰਥਨ ਕਰਦਾ ਹੈ।",

      farmerTitle: "ਕਿਸਾਨ ਕੇਂਦਰਿਤ",
      farmerText:
        "ਕਿਸਾਨਾਂ ਅਤੇ ਖੇਤੀਬਾੜੀ ਉਪਭੋਗਤਾਵਾਂ ਦੀਆਂ ਆਮ ਜਾਣਕਾਰੀ ਲੋੜਾਂ ਨੂੰ ਧਿਆਨ ਵਿੱਚ ਰੱਖ ਕੇ ਤਿਆਰ ਕੀਤਾ ਗਿਆ ਹੈ।",

      informationTitle: "ਜਾਣਕਾਰੀ ਇੱਕ ਥਾਂ ਤੇ",
      informationText:
        "ਖੇਤੀ ਸਲਾਹ, ਮੌਸਮ, ਯੋਜਨਾਵਾਂ, ਇਤਿਹਾਸ ਅਤੇ ਮਾਰਕੀਟ ਜਾਣਕਾਰੀ ਨੂੰ ਇੱਕੋ ਪਲੇਟਫਾਰਮ 'ਤੇ ਲਿਆਉਂਦਾ ਹੈ।",

      technologyTitle: "KrishiSahay ਦੇ ਪਿੱਛੇ ਤਕਨਾਲੋਜੀ",

      visionTitle: "ਸਾਡਾ ਵਿਜ਼ਨ",

      visionText:
        "ਆਧੁਨਿਕ ਤਕਨਾਲੋਜੀ ਅਤੇ ਕਿਸਾਨ-ਕੇਂਦਰਿਤ ਹੱਲਾਂ ਨੂੰ ਜੋੜ ਕੇ ਖੇਤੀ ਜਾਣਕਾਰੀ ਨੂੰ ਵਧੇਰੇ ਪਹੁੰਚਯੋਗ, ਸਮਝਣਯੋਗ ਅਤੇ ਲਾਭਦਾਇਕ ਬਣਾਉਣਾ।",
    },

    Odia: {
      title: "KrishiSahay ବିଷୟରେ",
      subtitle:
        "ସ୍ମାର୍ଟ ଏବଂ ଅଧିକ ସୂଚନାଭିତ୍ତିକ କୃଷି ପାଇଁ AI ଆଧାରିତ ବହୁଭାଷୀ କୃଷି ସହାୟତା।",

      whatTitle: "KrishiSahay କ’ଣ?",

      whatText1:
        "KrishiSahay ହେଉଛି ଏକ AI ଆଧାରିତ ବହୁଭାଷୀ କୃଷି ସହାୟକ, ଯାହା ସରଳ ଏବଂ ବ୍ୟବହାର କରିବାକୁ ସହଜ ୱେବ୍ ଆପ୍ଲିକେସନ୍ ମାଧ୍ୟମରେ କୃଷକମାନଙ୍କୁ ଉପଯୋଗୀ କୃଷି ସୂଚନା ପ୍ରଦାନ କରେ।",

      whatText2:
        "ଏହି ପ୍ଲାଟଫର୍ମ AI ଆଧାରିତ କୃଷି ପରାମର୍ଶ, ଫସଲ ରୋଗ ସହାୟତା, ପାଣିପାଗ ସୂଚନା, ସରକାରୀ ଯୋଜନା, ବଜାର ମୂଲ୍ୟ ଏବଂ ପୂର୍ବ ସୁପାରିଶ ପ୍ରଦାନ କରେ।",

      objectiveTitle: "ଆମର ଉଦ୍ଦେଶ୍ୟ",

      objectiveText:
        "କୃଷକମାନଙ୍କ ପାଇଁ ଉପଯୋଗୀ କୃଷି ସୂଚନାକୁ ସହଜରେ ଉପଲବ୍ଧ ଏବଂ ବୁଝିବା ଯୋଗ୍ୟ କରିବା KrishiSahayର ମୁଖ୍ୟ ଉଦ୍ଦେଶ୍ୟ।",

      whyTitle: "କାହିଁକି KrishiSahay?",

      aiTitle: "କୃତ୍ରିମ ବୁଦ୍ଧିମତ୍ତା",
      aiText:
        "କୃଷି ସମ୍ବନ୍ଧୀୟ ସୁପାରିଶ ଏବଂ ଫସଲ ସହାୟତା ପାଇଁ AI ପ୍ରଯୁକ୍ତି ବ୍ୟବହାର କରେ।",

      languageTitle: "ବହୁଭାଷୀ ସୁବିଧା",
      languageText:
        "କୃଷି ସୂଚନାକୁ ସହଜରେ ବୁଝିବା ପାଇଁ ଅନେକ ଭାଷାକୁ ସମର୍ଥନ କରେ।",

      farmerTitle: "କୃଷକ କେନ୍ଦ୍ରିତ",
      farmerText:
        "କୃଷକ ଏବଂ କୃଷି ବ୍ୟବହାରକାରୀଙ୍କ ସାଧାରଣ ସୂଚନା ଆବଶ୍ୟକତାକୁ ଧ୍ୟାନରେ ରଖି ତିଆରି କରାଯାଇଛି।",

      informationTitle: "ସୂଚନା ଗୋଟିଏ ସ୍ଥାନରେ",
      informationText:
        "କୃଷି ପରାମର୍ଶ, ପାଣିପାଗ, ଯୋଜନା, ଇତିହାସ ଏବଂ ବଜାର ସୂଚନାକୁ ଗୋଟିଏ ପ୍ଲାଟଫର୍ମରେ ଆଣେ।",

      technologyTitle: "KrishiSahay ପଛରେ ଥିବା ପ୍ରଯୁକ୍ତି",

      visionTitle: "ଆମର ଦୃଷ୍ଟିକୋଣ",

      visionText:
        "ଆଧୁନିକ ପ୍ରଯୁକ୍ତି ଏବଂ କୃଷକ କେନ୍ଦ୍ରିତ ସମାଧାନକୁ ଏକତ୍ର କରି କୃଷି ସୂଚନାକୁ ଅଧିକ ସୁଲଭ, ବୁଝିବା ଯୋଗ୍ୟ ଏବଂ ଉପଯୋଗୀ କରିବା।",
    },
  };

  const text = translations[language] || translations.English;

  return (
    <div className="about-page">

      {/* HERO */}
      <section className="about-hero">

        <div className="about-hero-icon">
          🌾
        </div>

        <div>
          <h1>{text.title}</h1>

          <p>
            {text.subtitle}
          </p>
        </div>

      </section>

      {/* ABOUT */}
      <section className="about-card">

        <div className="about-icon">
          <FaSeedling />
        </div>

        <div>
          <h2>{text.whatTitle}</h2>

          <p>
            {text.whatText1}
          </p>

          <p>
            {text.whatText2}
          </p>
        </div>

      </section>

      {/* OBJECTIVE */}
      <section className="about-section">

        <h2>{text.objectiveTitle}</h2>

        <p>
          {text.objectiveText}
        </p>

      </section>

      {/* WHY */}
      <section className="about-section">

        <h2>{text.whyTitle}</h2>

        <div className="about-feature-grid">

          <div className="about-feature-card">
            <FaRobot />

            <h3>{text.aiTitle}</h3>

            <p>
              {text.aiText}
            </p>
          </div>

          <div className="about-feature-card">
            <FaGlobeAsia />

            <h3>{text.languageTitle}</h3>

            <p>
              {text.languageText}
            </p>
          </div>

          <div className="about-feature-card">
            <FaUsers />

            <h3>{text.farmerTitle}</h3>

            <p>
              {text.farmerText}
            </p>
          </div>

          <div className="about-feature-card">
            <FaDatabase />

            <h3>{text.informationTitle}</h3>

            <p>
              {text.informationText}
            </p>
          </div>

        </div>

      </section>

      {/* TECHNOLOGY */}
      <section className="technology-section">

        <h2>{text.technologyTitle}</h2>

        <div className="technology-list">

          <span>React</span>
          <span>FastAPI</span>
          <span>Python</span>
          <span>SQLAlchemy</span>
          <span>SQLite</span>
          <span>Google Gemini AI</span>
          <span>Weather API</span>
          <span>Market Price API</span>

        </div>

      </section>

      {/* VISION */}
      <section className="about-mission">

        <div className="mission-icon">
          🌱
        </div>

        <h2>{text.visionTitle}</h2>

        <p>
          {text.visionText}
        </p>

      </section>

    </div>
  );
}

export default About;