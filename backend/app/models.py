from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey
from datetime import datetime

from app.database import Base


# ==========================================
# FARMER MODEL
# ==========================================

class Farmer(Base):

    __tablename__ = "farmers"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    name = Column(
        String,
        nullable=False
    )

    phone = Column(
        String,
        unique=True,
        nullable=False
    )

    state = Column(String)

    language = Column(String)

    password = Column(
        String,
        nullable=False
    )


# ==========================================
# ADVICE HISTORY MODEL
# ==========================================

class AdviceHistory(Base):

    __tablename__ = "advice_history"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    farmer_id = Column(
        Integer,
        ForeignKey("farmers.id")
    )

    crop = Column(String)

    problem = Column(Text)

    advice = Column(Text)

    created_at = Column(
        DateTime,
        default=datetime.utcnow
    )


# ==========================================
# GOVERNMENT SCHEME MODEL
# ==========================================

class Scheme(Base):

    __tablename__ = "schemes"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    name = Column(
        String,
        nullable=False
    )

    description = Column(
        Text,
        nullable=False
    )

    eligibility = Column(
        Text,
        nullable=False
    )

    state = Column(
        String,
        nullable=False
    )

    crop = Column(
        String,
        nullable=False
    )

    benefits = Column(
        Text,
        nullable=False
    )

    application_url = Column(
        String,
        nullable=True
    )


# ==========================================
# MARKET PRICE MODEL
# ==========================================

class MarketPrice(Base):

    __tablename__ = "market_prices"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    crop = Column(
        String,
        nullable=False,
        index=True
    )

    commodity = Column(String)

    market = Column(String)

    district = Column(String)

    state = Column(String)

    min_price = Column(Integer)

    max_price = Column(Integer)

    modal_price = Column(Integer)

    price_date = Column(String)

# ==========================================
# CROP RECOMMENDATION HISTORY MODEL
# ==========================================

class CropRecommendationHistory(Base):

    __tablename__ = "crop_recommendation_history"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    farmer_id = Column(
        Integer,
        ForeignKey("farmers.id"),
        nullable=False,
        index=True
    )

    soil_type = Column(String)

    season = Column(String)

    state = Column(String)

    rainfall = Column(String)

    temperature = Column(String)

    previous_crop = Column(String)

    soil_nitrogen = Column(String)

    soil_phosphorus = Column(String)

    soil_potassium = Column(String)

    soil_ph = Column(String)

    language = Column(String)

    recommendation = Column(Text)

    created_at = Column(
        DateTime,
        default=datetime.utcnow
    )