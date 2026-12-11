from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import SessionLocal
from app.models import Scheme
from app.schemas import SchemeResponse


router = APIRouter(
    prefix="/schemes",
    tags=["Government Schemes"]
)


# ==========================================
# DATABASE
# ==========================================

def get_db():

    db = SessionLocal()

    try:
        yield db

    finally:
        db.close()


# ==========================================
# GET ALL SCHEMES
# ==========================================

@router.get(
    "/",
    response_model=list[SchemeResponse]
)
def get_all_schemes(
    db: Session = Depends(get_db)
):

    schemes = (
        db.query(Scheme)
        .order_by(Scheme.id.asc())
        .all()
    )

    return schemes


# ==========================================
# GET SCHEMES BY STATE
# ==========================================

@router.get(
    "/state/{state}",
    response_model=list[SchemeResponse]
)
def get_schemes_by_state(
    state: str,
    db: Session = Depends(get_db)
):

    state_name = state.strip()

    schemes = (
        db.query(Scheme)
        .filter(
            (Scheme.state.ilike("All")) |
            (Scheme.state.ilike(f"%{state_name}%"))
        )
        .order_by(Scheme.id.asc())
        .all()
    )

    return schemes


# ==========================================
# GET SCHEMES BY STATE + CROP
# ==========================================

@router.get(
    "/match/{state}/{crop}",
    response_model=list[SchemeResponse]
)
def match_schemes(
    state: str,
    crop: str,
    db: Session = Depends(get_db)
):

    state_name = state.strip()
    crop_name = crop.strip()

    schemes = (
        db.query(Scheme)
        .filter(

            (
                (Scheme.state.ilike("All")) |
                (Scheme.state.ilike(f"%{state_name}%"))
            )

            &

            (
                (Scheme.crop.ilike("All")) |
                (Scheme.crop.ilike(f"%{crop_name}%"))
            )

        )
        .order_by(Scheme.id.asc())
        .all()
    )

    return schemes


# ==========================================
# GET SINGLE SCHEME
# ==========================================

@router.get(
    "/{scheme_id}",
    response_model=SchemeResponse
)
def get_scheme(
    scheme_id: int,
    db: Session = Depends(get_db)
):

    scheme = (
        db.query(Scheme)
        .filter(
            Scheme.id == scheme_id
        )
        .first()
    )

    if not scheme:

        raise HTTPException(
            status_code=404,
            detail="Government scheme not found"
        )

    return scheme