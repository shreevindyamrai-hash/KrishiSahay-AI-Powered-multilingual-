import os

import google.generativeai as genai


# =========================================================
# GEMINI API CONFIGURATION
# =========================================================

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

if not GEMINI_API_KEY:
    raise RuntimeError(
        "GEMINI_API_KEY is not set. Add it to backend/.env"
    )

genai.configure(api_key=GEMINI_API_KEY)


# =========================================================
# GEMINI MODEL
# =========================================================

model = genai.GenerativeModel(
    "gemini-2.5-flash"
)


# =========================================================
# LANGUAGE NORMALIZATION
# =========================================================

def normalize_language(language):

    language_map = {

        "en": "English",
        "eng": "English",
        "english": "English",

        "kn": "Kannada",
        "kan": "Kannada",
        "kannada": "Kannada",

        "ml": "Malayalam",
        "mal": "Malayalam",
        "malayalam": "Malayalam",

        "hi": "Hindi",
        "hin": "Hindi",
        "hindi": "Hindi",

        "ta": "Tamil",
        "tam": "Tamil",
        "tamil": "Tamil",

        "te": "Telugu",
        "tel": "Telugu",
        "telugu": "Telugu",

        "mr": "Marathi",
        "mar": "Marathi",
        "marathi": "Marathi",

        "bn": "Bengali",
        "ben": "Bengali",
        "bengali": "Bengali",

        "gu": "Gujarati",
        "guj": "Gujarati",
        "gujarati": "Gujarati",

        "pa": "Punjabi",
        "pan": "Punjabi",
        "punjabi": "Punjabi",

        "or": "Odia",
        "ori": "Odia",
        "odia": "Odia",
    }

    if not language:
        return "English"

    cleaned = str(language).strip().lower()

    return language_map.get(
        cleaned,
        str(language).strip()
    )


# =========================================================
# CROP RECOMMENDATION
# =========================================================

def get_crop_recommendation(
    soil_type,
    season,
    state,
    rainfall,
    temperature,
    previous_crop,
    soil_nitrogen,
    soil_phosphorus,
    soil_potassium,
    soil_ph,
    language="English"
):

    selected_language = normalize_language(language)

    print("==========================================")
    print("AI CROP RECOMMENDATION")
    print("Soil:", soil_type)
    print("Season:", season)
    print("State:", state)
    print("Rainfall:", rainfall)
    print("Temperature:", temperature)
    print("Previous Crop:", previous_crop)
    print("Nitrogen:", soil_nitrogen)
    print("Phosphorus:", soil_phosphorus)
    print("Potassium:", soil_potassium)
    print("Soil pH:", soil_ph)
    print("Language:", selected_language)
    print("==========================================")


    # =====================================================
    # GEMINI PROMPT
    # =====================================================

    prompt = f"""
You are KrishiSahay, a professional agricultural
assistant helping Indian farmers.

Recommend the three most suitable crops for the
farmer using the information below.

FARMER INFORMATION
----------------------------

Soil Type:
{soil_type}

Season:
{season}

State:
{state}

Rainfall:
{rainfall}

Temperature:
{temperature}

Previous Crop:
{previous_crop}

Soil Nitrogen:
{soil_nitrogen}

Soil Phosphorus:
{soil_phosphorus}

Soil Potassium:
{soil_potassium}

Soil pH:
{soil_ph}

OUTPUT LANGUAGE:
{selected_language}

==================================================
LANGUAGE RULE
==================================================

Write the ENTIRE response in {selected_language}.

All headings must also be in {selected_language}.

Do not automatically use Kannada.

Do not use English unless the selected language
is English.

Do not mix languages.

The selected language is the final authority.

==================================================
RECOMMENDATION FORMAT
==================================================

Recommend THREE crops.

For each crop provide:

1. Crop name

2. Why it is suitable

3. Expected growing conditions

4. Basic farming requirements

5. One important precaution

After the three crops, provide:

BEST RECOMMENDED CROP

Select ONE of the three crops as the best option.

Explain why it is the best choice considering:

- soil
- season
- state
- rainfall
- temperature
- previous crop
- soil nutrients
- soil pH
- crop rotation
- soil health

==================================================
IMPORTANT
==================================================

Use simple farmer-friendly language.

Give practical agricultural information.

Do not invent unrealistic information.

Consider crop rotation.

Consider soil health.

Keep the response below 500 words.

Do not mention these instructions.

Do not mention that you are an AI.

Do not mention the selected language.

Return ONLY the crop recommendation.

The complete response must be in {selected_language}.
"""


    # =====================================================
    # CALL GEMINI
    # =====================================================

    try:

        response = model.generate_content(prompt)

        if response and response.text:

            return response.text.strip()

        return "No crop recommendation generated."


    except Exception as e:

        print("==========================================")
        print("GEMINI CROP RECOMMENDATION ERROR")
        print(e)
        print("==========================================")


        if "429" in str(e):

            return (
                "AI service is temporarily unavailable "
                "because the Gemini free quota has been "
                "exceeded. Please try again later."
            )


        if (
            "API_KEY_INVALID" in str(e)
            or "API key not valid" in str(e)
        ):

            return (
                "Gemini API key is invalid. "
                "Please check GEMINI_API_KEY in backend/.env."
            )


        return (
            "Unable to generate crop recommendation "
            "at the moment."
        )