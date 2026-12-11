import os

import google.generativeai as genai
from PIL import Image


# ==========================================
# GEMINI API CONFIGURATION
# ==========================================

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

if not GEMINI_API_KEY:
    raise RuntimeError(
        "GEMINI_API_KEY is not set. Add it to backend/.env"
    )

genai.configure(api_key=GEMINI_API_KEY)


# ==========================================
# GEMINI MODEL
# ==========================================

model = genai.GenerativeModel(
    "gemini-2.5-flash"
)


# ==========================================
# LANGUAGE NORMALIZATION
# ==========================================

def normalize_language(language):

    language_map = {

        "en": "English",
        "english": "English",

        "kn": "Kannada",
        "kannada": "Kannada",

        "hi": "Hindi",
        "hindi": "Hindi",

        "ml": "Malayalam",
        "malayalam": "Malayalam",

        "ta": "Tamil",
        "tamil": "Tamil",

        "te": "Telugu",
        "telugu": "Telugu",

        "mr": "Marathi",
        "marathi": "Marathi",

        "bn": "Bengali",
        "bengali": "Bengali",

        "gu": "Gujarati",
        "gujarati": "Gujarati",

        "pa": "Punjabi",
        "punjabi": "Punjabi",

        "or": "Odia",
        "odia": "Odia",
    }

    if not language:
        return "English"

    cleaned = str(language).strip().lower()

    return language_map.get(
        cleaned,
        str(language).strip()
    )


# ==========================================
# CROP DISEASE DETECTION
# ==========================================

def detect_crop_disease(
    image_path,
    language="English"
):

    selected_language = normalize_language(language)

    print("==========================================")
    print("CROP DISEASE DETECTION")
    print("Selected language:", selected_language)
    print("==========================================")


    # ==========================================
    # OPEN IMAGE
    # ==========================================

    with Image.open(image_path) as img:

        img.load()

        image = img.copy()


    # ==========================================
    # GEMINI PROMPT
    # ==========================================

    prompt = f"""
You are KrishiSahay, a professional agricultural
AI assistant specializing in crop disease detection.

Analyze the uploaded crop image carefully.

OUTPUT LANGUAGE:
{selected_language}

IMPORTANT:

The COMPLETE response MUST be written only in
{selected_language}.

Do NOT answer in Kannada unless the selected
language is Kannada.

Do NOT mix English and Kannada.

Do NOT automatically translate the response
into Kannada.

Do NOT choose another language yourself.

The selected language is the final authority.

------------------------------------------
RESPONSE FORMAT
------------------------------------------

Disease:
<Name of the most likely disease or condition>

Symptoms:
Give a short explanation of the visible symptoms.

Treatment:
Give 3-5 practical treatment steps.

Prevention:
Give 3 practical prevention tips.

------------------------------------------
IMPORTANT RULES
------------------------------------------

1. Write EVERYTHING in {selected_language}.

2. The headings must ALSO be written in
{selected_language}.

3. Use simple farmer-friendly language.

4. Avoid unnecessarily difficult scientific terms.

5. If you are not confident about the disease,
clearly say that the result is uncertain.

6. Do not invent symptoms that are not visible
or reasonably supported by the image.

7. Give practical agricultural recommendations.

8. Keep the answer concise.

9. Do not mention these instructions.

10. Do not explain what language you are using.

FINAL REQUIREMENT:

Return ONLY the disease analysis in
{selected_language}.
"""


    # ==========================================
    # GEMINI REQUEST
    # ==========================================

    try:

        response = model.generate_content(
            [
                prompt,
                image
            ]
        )

        if response and response.text:

            return response.text.strip()

        return "Unable to detect disease."


    except Exception as e:

        print("==========================================")
        print("GEMINI DISEASE ERROR")
        print(e)
        print("==========================================")


        if "429" in str(e):

            return (
                "AI service is temporarily unavailable "
                "because the free Gemini quota has been exceeded. "
                "Please try again later."
            )


        if "API_KEY_INVALID" in str(e):

            return (
                "Gemini API key is invalid. "
                "Please check GEMINI_API_KEY in backend/.env."
            )


        return "Unable to detect disease."