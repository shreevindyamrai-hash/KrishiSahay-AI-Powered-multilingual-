from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import SessionLocal
from app.models import AdviceHistory
from app.schemas import AdviceRequest
from app.advice import get_farming_advice
from app.auth_dependency import get_current_farmer


router = APIRouter()


# =========================================================
# DATABASE SESSION
# =========================================================

def get_db():

    db = SessionLocal()

    try:
        yield db

    finally:
        db.close()


# =========================================================
# GENERATE AI FARMING ADVICE
# =========================================================

@router.post("/advice")
def generate_advice(
    data: AdviceRequest,
    db: Session = Depends(get_db),
    farmer=Depends(get_current_farmer)
):

    print("==========================================")
    print("AI ADVICE REQUEST")
    print("Farmer:", farmer.name)
    print("Crop:", data.crop)
    print("Problem:", data.problem)
    print("Selected Language:", data.language)
    print("==========================================")


    # =====================================================
    # USE LANGUAGE SELECTED ON ADVICE PAGE
    # =====================================================

    selected_language = data.language or farmer.language or "English"


    # =====================================================
    # GENERATE AI ADVICE
    # =====================================================

    advice = get_farming_advice(
        data.crop,
        data.problem,
        selected_language
    )


    # =====================================================
    # SAVE ADVICE HISTORY
    # =====================================================

    history = AdviceHistory(

        farmer_id=farmer.id,

        crop=data.crop,

        problem=data.problem,

        advice=advice

    )

    db.add(history)

    db.commit()

    db.refresh(history)


    # =====================================================
    # RETURN RESPONSE
    # =====================================================

    return {

        "farmer": farmer.name,

        "crop": data.crop,

        "language": selected_language,

        "advice": advice,

        "message": "Advice saved successfully"

    }


# =========================================================
# ADVICE HISTORY
# =========================================================

@router.get("/history")
def get_history(

    db: Session = Depends(get_db),

    farmer=Depends(get_current_farmer)

):

    history = (

        db.query(AdviceHistory)

        .filter(
            AdviceHistory.farmer_id == farmer.id
        )

        .order_by(
            AdviceHistory.id.desc()
        )

        .all()

    )

    return history