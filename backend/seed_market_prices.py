from app.database import SessionLocal, engine
from app.models import Base, MarketPrice


# ==========================================
# CREATE TABLES
# ==========================================

Base.metadata.create_all(bind=engine)


# ==========================================
# SAMPLE MARKET PRICE DATA
# ==========================================

prices = [

    {
        "crop": "Rice",
        "commodity": "Rice",
        "market": "Mysore APMC",
        "state": "Karnataka",
        "district": "Mysore",
        "min_price": 2800,
        "max_price": 3400,
        "modal_price": 3100,
        "price_date": "2026-08-26"
    },

    {
        "crop": "Wheat",
        "commodity": "Wheat",
        "market": "Hubli APMC",
        "state": "Karnataka",
        "district": "Dharwad",
        "min_price": 2400,
        "max_price": 2900,
        "modal_price": 2650,
        "price_date": "2026-08-26"
    },

    {
        "crop": "Maize",
        "commodity": "Maize",
        "market": "Davangere APMC",
        "state": "Karnataka",
        "district": "Davangere",
        "min_price": 2100,
        "max_price": 2500,
        "modal_price": 2300,
        "price_date": "2026-08-26"
    },

    {
        "crop": "Ragi",
        "commodity": "Ragi",
        "market": "Bangalore APMC",
        "state": "Karnataka",
        "district": "Bangalore",
        "min_price": 3200,
        "max_price": 3900,
        "modal_price": 3550,
        "price_date": "2026-08-26"
    },

    {
        "crop": "Jowar",
        "commodity": "Jowar",
        "market": "Bijapur APMC",
        "state": "Karnataka",
        "district": "Vijayapura",
        "min_price": 2800,
        "max_price": 3400,
        "modal_price": 3100,
        "price_date": "2026-08-26"
    },

    {
        "crop": "Bajra",
        "commodity": "Bajra",
        "market": "Bellary APMC",
        "state": "Karnataka",
        "district": "Ballari",
        "min_price": 2200,
        "max_price": 2700,
        "modal_price": 2450,
        "price_date": "2026-08-26"
    },

    {
        "crop": "Cotton",
        "commodity": "Cotton",
        "market": "Hubli APMC",
        "state": "Karnataka",
        "district": "Dharwad",
        "min_price": 6500,
        "max_price": 7200,
        "modal_price": 6850,
        "price_date": "2026-08-26"
    },

    {
        "crop": "Sugarcane",
        "commodity": "Sugarcane",
        "market": "Mandya APMC",
        "state": "Karnataka",
        "district": "Mandya",
        "min_price": 2800,
        "max_price": 3300,
        "modal_price": 3050,
        "price_date": "2026-08-26"
    },

    {
        "crop": "Groundnut",
        "commodity": "Groundnut",
        "market": "Tumkur APMC",
        "state": "Karnataka",
        "district": "Tumkur",
        "min_price": 5200,
        "max_price": 6200,
        "modal_price": 5700,
        "price_date": "2026-08-26"
    },

    {
        "crop": "Soybean",
        "commodity": "Soybean",
        "market": "Belgaum APMC",
        "state": "Karnataka",
        "district": "Belgaum",
        "min_price": 4200,
        "max_price": 5000,
        "modal_price": 4600,
        "price_date": "2026-08-26"
    },

    {
        "crop": "Sunflower",
        "commodity": "Sunflower",
        "market": "Raichur APMC",
        "state": "Karnataka",
        "district": "Raichur",
        "min_price": 4800,
        "max_price": 5600,
        "modal_price": 5200,
        "price_date": "2026-08-26"
    },

    {
        "crop": "Coconut",
        "commodity": "Coconut",
        "market": "Tiptur APMC",
        "state": "Karnataka",
        "district": "Tumkur",
        "min_price": 1800,
        "max_price": 2400,
        "modal_price": 2100,
        "price_date": "2026-08-26"
    },

    {
        "crop": "Arecanut",
        "commodity": "Arecanut",
        "market": "Shivamogga APMC",
        "state": "Karnataka",
        "district": "Shivamogga",
        "min_price": 38000,
        "max_price": 45000,
        "modal_price": 41500,
        "price_date": "2026-08-26"
    },

    {
        "crop": "Tomato",
        "commodity": "Tomato",
        "market": "Kolar APMC",
        "state": "Karnataka",
        "district": "Kolar",
        "min_price": 1800,
        "max_price": 3000,
        "modal_price": 2400,
        "price_date": "2026-08-26"
    },

    {
        "crop": "Onion",
        "commodity": "Onion",
        "market": "Bangalore APMC",
        "state": "Karnataka",
        "district": "Bangalore",
        "min_price": 2200,
        "max_price": 3200,
        "modal_price": 2700,
        "price_date": "2026-08-26"
    },

    {
        "crop": "Potato",
        "commodity": "Potato",
        "market": "Bangalore APMC",
        "state": "Karnataka",
        "district": "Bangalore",
        "min_price": 1600,
        "max_price": 2400,
        "modal_price": 2000,
        "price_date": "2026-08-26"
    },

    {
        "crop": "Carrot",
        "commodity": "Carrot",
        "market": "Kolar APMC",
        "state": "Karnataka",
        "district": "Kolar",
        "min_price": 2500,
        "max_price": 3500,
        "modal_price": 3000,
        "price_date": "2026-08-26"
    },

    {
        "crop": "Cabbage",
        "commodity": "Cabbage",
        "market": "Bangalore APMC",
        "state": "Karnataka",
        "district": "Bangalore",
        "min_price": 1200,
        "max_price": 2000,
        "modal_price": 1600,
        "price_date": "2026-08-26"
    },

    {
        "crop": "Green Chilli",
        "commodity": "Green Chilli",
        "market": "Kolar APMC",
        "state": "Karnataka",
        "district": "Kolar",
        "min_price": 3000,
        "max_price": 4500,
        "modal_price": 3750,
        "price_date": "2026-08-26"
    },

    {
        "crop": "Brinjal",
        "commodity": "Brinjal",
        "market": "Mysore APMC",
        "state": "Karnataka",
        "district": "Mysore",
        "min_price": 1800,
        "max_price": 2800,
        "modal_price": 2300,
        "price_date": "2026-08-26"
    },

    {
        "crop": "Turmeric",
        "commodity": "Turmeric",
        "market": "Erode APMC",
        "state": "Tamil Nadu",
        "district": "Erode",
        "min_price": 9000,
        "max_price": 12000,
        "modal_price": 10500,
        "price_date": "2026-08-26"
    },

    {
        "crop": "Ginger",
        "commodity": "Ginger",
        "market": "Shivamogga APMC",
        "state": "Karnataka",
        "district": "Shivamogga",
        "min_price": 5000,
        "max_price": 7500,
        "modal_price": 6250,
        "price_date": "2026-08-26"
    },

    {
        "crop": "Chilli",
        "commodity": "Dry Chilli",
        "market": "Byadgi APMC",
        "state": "Karnataka",
        "district": "Haveri",
        "min_price": 12000,
        "max_price": 18000,
        "modal_price": 15000,
        "price_date": "2026-08-26"
    },

    {
        "crop": "Coriander",
        "commodity": "Coriander",
        "market": "Mysore APMC",
        "state": "Karnataka",
        "district": "Mysore",
        "min_price": 6000,
        "max_price": 8000,
        "modal_price": 7000,
        "price_date": "2026-08-26"
    },

    {
        "crop": "Pulses",
        "commodity": "Pulses",
        "market": "Gulbarga APMC",
        "state": "Karnataka",
        "district": "Kalaburagi",
        "min_price": 5000,
        "max_price": 6500,
        "modal_price": 5750,
        "price_date": "2026-08-26"
    }

]


# ==========================================
# INSERT INTO DATABASE
# ==========================================

db = SessionLocal()

try:

    for item in prices:

        existing = (
            db.query(MarketPrice)
            .filter(
                MarketPrice.crop == item["crop"],
                MarketPrice.market == item["market"],
                MarketPrice.price_date == item["price_date"]
            )
            .first()
        )

        if not existing:

            db.add(
                MarketPrice(**item)
            )

    db.commit()

    print("==========================================")
    print("Market prices seeded successfully.")
    print("==========================================")

except Exception as e:

    db.rollback()

    print("Market price seeding failed:")
    print(e)

finally:

    db.close()