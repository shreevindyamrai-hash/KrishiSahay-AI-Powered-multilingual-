from app.database import SessionLocal, engine
from app.models import Base, Scheme


# Create tables if they do not exist
Base.metadata.create_all(bind=engine)


schemes = [
    {
        "name": "PM-KISAN",
        "description": "Income support scheme for eligible landholding farmer families.",
        "eligibility": "Eligible landholding farmer families as per PM-KISAN guidelines.",
        "state": "All",
        "crop": "All",
        "benefits": "Financial assistance of ₹6,000 per year in eligible cases.",
        "application_url": "https://pmkisan.gov.in/",
    },
    {
        "name": "Pradhan Mantri Fasal Bima Yojana (PMFBY)",
        "description": "Crop insurance scheme providing financial protection against crop losses.",
        "eligibility": "Eligible farmers growing notified crops in notified areas.",
        "state": "All",
        "crop": "All",
        "benefits": "Insurance coverage against specified crop losses and natural calamities.",
        "application_url": "https://pmfby.gov.in/",
    },
    {
        "name": "Kisan Credit Card (KCC)",
        "description": "Credit facility for farmers to meet agricultural and allied activity expenses.",
        "eligibility": "Eligible farmers involved in agriculture and allied activities.",
        "state": "All",
        "crop": "All",
        "benefits": "Access to agricultural credit for cultivation and related expenses.",
        "application_url": "https://www.myscheme.gov.in/",
    },
    {
        "name": "PM Krishi Sinchayee Yojana (PMKSY)",
        "description": "Scheme supporting irrigation development and efficient water use in agriculture.",
        "eligibility": "Eligible farmers and agricultural beneficiaries under applicable components.",
        "state": "All",
        "crop": "All",
        "benefits": "Support for irrigation infrastructure and improved water-use efficiency.",
        "application_url": "https://pmksy.gov.in/",
    },
    {
        "name": "Soil Health Card Scheme",
        "description": "Provides farmers with information about soil nutrients and recommended fertilizers.",
        "eligibility": "Farmers requiring soil testing and nutrient management recommendations.",
        "state": "All",
        "crop": "All",
        "benefits": "Soil nutrient information and fertilizer recommendations.",
        "application_url": "https://soilhealth.dac.gov.in/",
    },
    {
        "name": "Paramparagat Krishi Vikas Yojana (PKVY)",
        "description": "Promotes organic farming practices and cluster-based organic agriculture.",
        "eligibility": "Eligible farmer groups and clusters participating in organic farming.",
        "state": "All",
        "crop": "All",
        "benefits": "Support for organic farming, inputs and related activities.",
        "application_url": "https://www.myscheme.gov.in/",
    },
    {
        "name": "Karnataka Raitha Siri",
        "description": "Karnataka agriculture support initiative including support related to millets.",
        "eligibility": "Eligible farmers in Karnataka according to applicable state guidelines.",
        "state": "Karnataka",
        "crop": "Millets",
        "benefits": "Support for millet cultivation and promotion activities.",
        "application_url": "https://raitamitra.karnataka.gov.in/",
    },
    {
        "name": "Karnataka Krishi Bhagya",
        "description": "Karnataka initiative supporting rainfed agriculture and water conservation.",
        "eligibility": "Eligible farmers in Karnataka under applicable program guidelines.",
        "state": "Karnataka",
        "crop": "All",
        "benefits": "Support for water conservation and rainfed agricultural practices.",
        "application_url": "https://raitamitra.karnataka.gov.in/",
    },
    {
        "name": "Kerala Vegetable Development Programme",
        "description": "Support for vegetable cultivation and promotion in Kerala.",
        "eligibility": "Eligible farmers and agricultural groups in Kerala.",
        "state": "Kerala",
        "crop": "Vegetables",
        "benefits": "Support for vegetable cultivation and related agricultural activities.",
        "application_url": "https://keralaagriculture.gov.in/",
    },
    {
        "name": "Tamil Nadu Agricultural Mechanization Support",
        "description": "Support for agricultural machinery and mechanization for eligible farmers.",
        "eligibility": "Eligible farmers in Tamil Nadu according to applicable guidelines.",
        "state": "Tamil Nadu",
        "crop": "All",
        "benefits": "Assistance for eligible agricultural machinery and equipment.",
        "application_url": "https://www.tnagrisnet.tn.gov.in/",
    },
    {
        "name": "Maharashtra Magel Tyala Shet Tale",
        "description": "Farm pond initiative supporting water availability for agriculture.",
        "eligibility": "Eligible farmers in Maharashtra under applicable state guidelines.",
        "state": "Maharashtra",
        "crop": "All",
        "benefits": "Support related to farm ponds and water conservation.",
        "application_url": "https://mahadbt.maharashtra.gov.in/",
    },
    {
        "name": "West Bengal Krishak Bandhu",
        "description": "Agricultural support programme for eligible farmers in West Bengal.",
        "eligibility": "Eligible farmers registered under applicable West Bengal guidelines.",
        "state": "West Bengal",
        "crop": "All",
        "benefits": "Financial and farmer-support benefits according to current scheme rules.",
        "application_url": "https://krishakbandhu.wb.gov.in/",
    },
    {
        "name": "Odisha KALIA",
        "description": "Agricultural livelihood support programme for eligible farmers and agricultural households.",
        "eligibility": "Eligible beneficiaries in Odisha according to current programme guidelines.",
        "state": "Odisha",
        "crop": "All",
        "benefits": "Financial livelihood and agricultural support according to applicable rules.",
        "application_url": "https://kaliaportal.odisha.gov.in/",
    },
    {
        "name": "Andhra Pradesh Rythu Bharosa",
        "description": "Farmer support programme providing financial assistance to eligible agricultural beneficiaries.",
        "eligibility": "Eligible farmers in Andhra Pradesh under current state guidelines.",
        "state": "Andhra Pradesh",
        "crop": "All",
        "benefits": "Financial support according to applicable state programme rules.",
        "application_url": "https://ysrrythubharosa.ap.gov.in/",
    },
    {
        "name": "Telangana Rythu Bandhu",
        "description": "Agricultural investment support programme for eligible farmers in Telangana.",
        "eligibility": "Eligible farmers in Telangana under applicable programme rules.",
        "state": "Telangana",
        "crop": "All",
        "benefits": "Investment support for agricultural operations.",
        "application_url": "https://rythubandhu.telangana.gov.in/",
    },
]


db = SessionLocal()

try:
    # Avoid duplicate insertion
    existing_count = db.query(Scheme).count()

    if existing_count > 0:
        print(f"Schemes already exist: {existing_count}")
    else:
        for item in schemes:
            db.add(Scheme(**item))

        db.commit()

        print(f"Successfully inserted {len(schemes)} government schemes.")

finally:
    db.close()