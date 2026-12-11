from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session

from app.database import SessionLocal
from app.models import Farmer

from app.schemas import (
    FarmerCreate,
    FarmerLogin,
    ProfileUpdate
)

from app.auth import (
    hash_password,
    verify_password,
    create_access_token
)

from app.auth_dependency import (
    get_current_farmer,
    get_db
)


router = APIRouter()


# =========================================================
# SIGNUP
# =========================================================

@router.post("/signup")
def signup(
    farmer: FarmerCreate,
    db: Session = Depends(get_db)
):

    existing = (
        db.query(Farmer)
        .filter(Farmer.phone == farmer.phone)
        .first()
    )

    if existing:

        raise HTTPException(
            status_code=400,
            detail="Phone already registered"
        )

    new_farmer = Farmer(
        name=farmer.name,
        phone=farmer.phone,
        state=farmer.state,
        language=farmer.language,
        password=hash_password(farmer.password)
    )

    db.add(new_farmer)

    db.commit()

    db.refresh(new_farmer)

    return {
        "message": "Farmer registered successfully"
    }


# =========================================================
# LOGIN
# =========================================================

@router.post("/login")
def login(
    farmer: FarmerLogin,
    db: Session = Depends(get_db)
):

    user = (
        db.query(Farmer)
        .filter(Farmer.phone == farmer.phone)
        .first()
    )

    if not user:

        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    if not verify_password(
        farmer.password,
        user.password
    ):

        raise HTTPException(
            status_code=401,
            detail="Invalid password"
        )

    token = create_access_token(
        {
            "sub": user.phone
        }
    )

    return {

        "access_token": token,

        "token_type": "bearer",

        "farmer": {

            "id": user.id,
            "name": user.name,
            "phone": user.phone,
            "state": user.state,
            "language": user.language

        }
    }


# =========================================================
# GET PROFILE
# =========================================================

@router.get("/profile")
def get_profile(
    farmer: Farmer = Depends(get_current_farmer)
):

    return {

        "id": farmer.id,
        "name": farmer.name,
        "phone": farmer.phone,
        "state": farmer.state,
        "language": farmer.language

    }


# =========================================================
# UPDATE PROFILE
# =========================================================

@router.put("/profile")
def update_profile(

    data: ProfileUpdate,

    farmer: Farmer = Depends(get_current_farmer),

    db: Session = Depends(get_db)

):

    print("========== PROFILE UPDATE ==========")

    print("AUTH FARMER ID:", farmer.id)
    print("AUTH FARMER PHONE:", farmer.phone)

    print("NEW NAME:", data.name)
    print("NEW PHONE:", data.phone)
    print("NEW STATE:", data.state)
    print("NEW LANGUAGE:", data.language)

    try:

        # =====================================================
        # IMPORTANT
        # RELOAD FARMER USING THIS ROUTE'S SESSION
        # =====================================================

        db_farmer = (
            db.query(Farmer)
            .filter(Farmer.id == farmer.id)
            .first()
        )

        if db_farmer is None:

            raise HTTPException(
                status_code=404,
                detail="Farmer not found"
            )

        # =====================================================
        # CHECK DUPLICATE PHONE
        # =====================================================

        existing = (
            db.query(Farmer)
            .filter(
                Farmer.phone == data.phone,
                Farmer.id != db_farmer.id
            )
            .first()
        )

        if existing:

            raise HTTPException(
                status_code=400,
                detail="Phone number already registered"
            )

        # =====================================================
        # UPDATE FARMER
        # =====================================================

        db_farmer.name = data.name
        db_farmer.phone = data.phone
        db_farmer.state = data.state
        db_farmer.language = data.language

        # =====================================================
        # SAVE
        # =====================================================

        db.commit()

        # =====================================================
        # CREATE NEW TOKEN
        # =====================================================

        new_token = create_access_token(
            {
                "sub": db_farmer.phone
            }
        )

        # =====================================================
        # RETURN
        # =====================================================

        return {

            "message": "Profile updated successfully",

            "access_token": new_token,

            "token_type": "bearer",

            "farmer": {

                "id": db_farmer.id,
                "name": db_farmer.name,
                "phone": db_farmer.phone,
                "state": db_farmer.state,
                "language": db_farmer.language

            }

        }

    except HTTPException:

        raise

    except Exception as e:

        db.rollback()

        print("PROFILE UPDATE ERROR:", e)

        raise HTTPException(
            status_code=500,
            detail="Unable to update profile"
        )