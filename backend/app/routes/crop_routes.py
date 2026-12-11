from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import SessionLocal
from app.auth_dependency import get_current_farmer
from app.schemas import CropRecommendationRequest
from app.models import CropRecommendationHistory
from app.crop_recommendation import get_crop_recommendation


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
# CREATE CROP RECOMMENDATION
# =========================================================

@router.post("/crop-recommendation")
def crop_recommendation(

    data: CropRecommendationRequest,

    db: Session = Depends(get_db),

    farmer=Depends(get_current_farmer)

):

    print("==========================================")
    print("CROP RECOMMENDATION")
    print("FARMER:", farmer.name)
    print("STATE:", data.state)
    print("SOIL:", data.soil_type)
    print("SEASON:", data.season)
    print("LANGUAGE:", data.language)
    print("==========================================")

    try:

        # =====================================================
        # SELECT LANGUAGE
        # =====================================================

        selected_language = data.language or "English"


        # =====================================================
        # GENERATE AI RECOMMENDATION
        # =====================================================

        recommendation = get_crop_recommendation(

            soil_type=data.soil_type,

            season=data.season,

            state=data.state,

            rainfall=data.rainfall,

            temperature=data.temperature,

            previous_crop=data.previous_crop,

            soil_nitrogen=data.soil_nitrogen,

            soil_phosphorus=data.soil_phosphorus,

            soil_potassium=data.soil_potassium,

            soil_ph=data.soil_ph,

            language=selected_language

        )


        # =====================================================
        # SAVE RECOMMENDATION TO DATABASE
        # =====================================================

        history = CropRecommendationHistory(

            farmer_id=farmer.id,

            soil_type=data.soil_type,

            season=data.season,

            state=data.state,

            rainfall=data.rainfall,

            temperature=data.temperature,

            previous_crop=data.previous_crop,

            soil_nitrogen=data.soil_nitrogen,

            soil_phosphorus=data.soil_phosphorus,

            soil_potassium=data.soil_potassium,

            soil_ph=data.soil_ph,

            language=selected_language,

            recommendation=recommendation

        )


        db.add(history)

        db.commit()

        db.refresh(history)


        print("CROP RECOMMENDATION SAVED")
        print("HISTORY ID:", history.id)


        # =====================================================
        # RETURN RESPONSE
        # =====================================================

        return {

            "farmer": farmer.name,

            "state": data.state,

            "soil_type": data.soil_type,

            "season": data.season,

            "language": selected_language,

            "recommendation": recommendation,

            "history_id": history.id,

            "message":
                "Crop recommendation generated and saved successfully"

        }


    except Exception as e:

        db.rollback()

        print("==========================================")
        print("CROP RECOMMENDATION ERROR")
        print(e)
        print("==========================================")


        raise HTTPException(

            status_code=500,

            detail="Unable to generate crop recommendation"

        )


# =========================================================
# GET CROP RECOMMENDATION HISTORY
# =========================================================

@router.get("/crop-recommendation/history")
def get_crop_recommendation_history(

    db: Session = Depends(get_db),

    farmer=Depends(get_current_farmer)

):

    try:

        history = (

            db.query(CropRecommendationHistory)

            .filter(
                CropRecommendationHistory.farmer_id == farmer.id
            )

            .order_by(
                CropRecommendationHistory.id.desc()
            )

            .all()

        )


        return history


    except Exception as e:

        print("==========================================")
        print("CROP HISTORY ERROR")
        print(e)
        print("==========================================")


        raise HTTPException(

            status_code=500,

            detail="Unable to load crop recommendation history"

        )


# =========================================================
# DELETE ONE HISTORY RECORD
# =========================================================

@router.delete("/crop-recommendation/history/{history_id}")
def delete_crop_recommendation_history(

    history_id: int,

    db: Session = Depends(get_db),

    farmer=Depends(get_current_farmer)

):

    try:

        history = (

            db.query(CropRecommendationHistory)

            .filter(

                CropRecommendationHistory.id == history_id,

                CropRecommendationHistory.farmer_id == farmer.id

            )

            .first()

        )


        if history is None:

            raise HTTPException(

                status_code=404,

                detail="Recommendation history not found"

            )


        db.delete(history)

        db.commit()


        return {

            "message":
                "Crop recommendation history deleted successfully"

        }


    except HTTPException:

        raise


    except Exception as e:

        db.rollback()

        print("==========================================")
        print("DELETE CROP HISTORY ERROR")
        print(e)
        print("==========================================")


        raise HTTPException(

            status_code=500,

            detail="Unable to delete recommendation history"

        )