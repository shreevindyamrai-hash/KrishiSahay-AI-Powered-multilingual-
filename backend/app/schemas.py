from pydantic import BaseModel


# =========================================================
# FARMER AUTHENTICATION
# =========================================================

class FarmerCreate(BaseModel):

    name: str

    phone: str

    state: str

    language: str

    password: str


class FarmerLogin(BaseModel):

    phone: str

    password: str


# =========================================================
# PROFILE UPDATE
# =========================================================

class ProfileUpdate(BaseModel):

    name: str

    phone: str

    state: str

    language: str


# =========================================================
# AI FARMING ADVICE
# =========================================================

class AdviceRequest(BaseModel):

    crop: str

    problem: str

    language: str


# =========================================================
# GOVERNMENT SCHEMES
# =========================================================

class SchemeBase(BaseModel):

    name: str

    description: str

    eligibility: str

    state: str

    crop: str

    benefits: str

    application_url: str | None = None


class SchemeCreate(SchemeBase):

    pass


class SchemeResponse(SchemeBase):

    id: int

    class Config:

        from_attributes = True


# =========================================================
# MARKET PRICE
# =========================================================

class MarketPriceResponse(BaseModel):

    commodity: str

    state: str | None = None

    district: str | None = None

    market: str | None = None

    min_price: float | None = None

    max_price: float | None = None

    modal_price: float | None = None

    price_date: str

    class Config:

        from_attributes = True

        # =========================================================
# CROP RECOMMENDATION
# =========================================================

class CropRecommendationRequest(BaseModel):

    soil_type: str

    season: str

    state: str

    rainfall: str

    temperature: str

    previous_crop: str | None = None

    soil_nitrogen: str | None = None

    soil_phosphorus: str | None = None

    soil_potassium: str | None = None

    soil_ph: str | None = None

    language: str = "English"