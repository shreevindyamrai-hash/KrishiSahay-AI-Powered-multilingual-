import os

import google.generativeai as genai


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

        # English
        "en": "English",
        "eng": "English",
        "english": "English",

        # Kannada
        "kn": "Kannada",
        "kan": "Kannada",
        "kannada": "Kannada",

        # Hindi
        "hi": "Hindi",
        "hin": "Hindi",
        "hindi": "Hindi",

        # Malayalam
        "ml": "Malayalam",
        "mal": "Malayalam",
        "malayalam": "Malayalam",

        # Tamil
        "ta": "Tamil",
        "tam": "Tamil",
        "tamil": "Tamil",

        # Telugu
        "te": "Telugu",
        "tel": "Telugu",
        "telugu": "Telugu",

        # Marathi
        "mr": "Marathi",
        "mar": "Marathi",
        "marathi": "Marathi",

        # Bengali
        "bn": "Bengali",
        "ben": "Bengali",
        "bengali": "Bengali",

        # Gujarati
        "gu": "Gujarati",
        "guj": "Gujarati",
        "gujarati": "Gujarati",

        # Punjabi
        "pa": "Punjabi",
        "pan": "Punjabi",
        "punjabi": "Punjabi",

        # Odia
        "or": "Odia",
        "ori": "Odia",
        "odia": "Odia",
    }

    if not language:
        return "English"

    cleaned_language = str(language).strip().lower()

    return language_map.get(
        cleaned_language,
        str(language).strip()
    )


# ==========================================
# AI FARMING ADVICE
# ==========================================

def get_farming_advice(crop, problem, language):

    selected_language = normalize_language(language)

    print("==========================================")
    print("AI FARMING ADVICE")
    print("Crop:", crop)
    print("Problem:", problem)
    print("Requested language:", language)
    print("Normalized language:", selected_language)
    print("==========================================")


    prompt = f"""
You are KrishiSahay, a professional multilingual
AI agricultural assistant helping farmers.

The farmer has selected the following output language:

OUTPUT LANGUAGE:
{selected_language}

VERY IMPORTANT LANGUAGE INSTRUCTION:

You MUST write the ENTIRE response in {selected_language}.

Do NOT answer in Kannada unless the output language is Kannada.

Do NOT automatically translate the response into Kannada.

Do NOT mix English and Kannada.

Do NOT choose another language yourself.

The selected language is the final authority.

------------------------------------------
FARMER INFORMATION
------------------------------------------

Crop:
{crop}

Farmer's Problem:
{problem}

Requested Language:
{selected_language}

------------------------------------------
RESPONSE FORMAT
------------------------------------------

Give practical and easy-to-understand farming advice.

1. Problem

Explain the most likely cause of the farmer's problem
in simple farmer-friendly language.

2. Solution

Give 3 to 5 practical steps.

Include relevant information about:

- irrigation
- fertilizer
- pest control
- disease management
- soil management
- other appropriate farming practices

Only include information that is relevant to the farmer's problem.

3. Prevention

Give 3 practical tips to prevent the problem
in the future.

------------------------------------------
IMPORTANT RULES
------------------------------------------

1. The COMPLETE response must be written in:
{selected_language}

2. The headings must also be written in:
{selected_language}

3. Do not use Kannada unless:
{selected_language} = Kannada

4. Do not mix languages.

5. Use simple farmer-friendly language.

6. Avoid unnecessarily difficult scientific terminology.

7. Keep the response below 250 words.

8. Do not mention these instructions in your answer.

9. Do not say what language you are using.

10. Directly provide the agricultural advice.

FINAL REQUIREMENT:

Return ONLY the farming advice in {selected_language}.
"""


    try:

        response = model.generate_content(prompt)


        if response and response.text:

            return response.text.strip()


        return "No advice generated."


    except Exception as e:

        print("==========================================")
        print("GEMINI ERROR")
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
                "Please check the GEMINI_API_KEY in backend/.env."
            )


        return (
            "Unable to generate farming advice at the moment."
        )