from fastapi import Depends, HTTPException
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from jose import jwt, JWTError
from sqlalchemy.orm import Session

from app.database import SessionLocal
from app.models import Farmer


# =========================================================
# BEARER AUTHENTICATION
# =========================================================

security = HTTPBearer()

SECRET_KEY = "krishisahaysecret"
ALGORITHM = "HS256"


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
# GET CURRENT FARMER
# =========================================================

def get_current_farmer(
    credentials: HTTPAuthorizationCredentials = Depends(security),
    db: Session = Depends(get_db)
):

    print("========== AUTH DEBUG ==========")

    token = credentials.credentials

    print("TOKEN:", token)

    try:

        payload = jwt.decode(
            token,
            SECRET_KEY,
            algorithms=[ALGORITHM]
        )

        print("PAYLOAD:", payload)

        phone = payload.get("sub")

        print("PHONE:", phone)

        if phone is None:

            raise HTTPException(
                status_code=401,
                detail="Invalid token"
            )

    except JWTError as e:

        print("JWT ERROR:", e)

        raise HTTPException(
            status_code=401,
            detail="Invalid token"
        )

    # =====================================================
    # FIND FARMER
    # =====================================================

    farmer = (
        db.query(Farmer)
        .filter(Farmer.phone == phone)
        .first()
    )

    print("DATABASE FARMER:", farmer)

    if farmer is None:

        raise HTTPException(
            status_code=404,
            detail="Farmer not found"
        )

    return farmer