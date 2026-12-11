from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import SessionLocal
from app.models import MarketPrice
from app.schemas import MarketPriceResponse


router = APIRouter(
    prefix="/market",
    tags=["Market Prices"]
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
# GET ALL MARKET PRICES
# ==========================================

@router.get(
    "/prices",
    response_model=list[MarketPriceResponse]
)
def get_market_prices(
    db: Session = Depends(get_db)
):

    prices = (
        db.query(MarketPrice)
        .order_by(
            MarketPrice.id.desc()
        )
        .all()
    )

    return prices


# ==========================================
# GET PRICES BY CROP
# ==========================================

@router.get(
    "/prices/{crop}",
    response_model=list[MarketPriceResponse]
)
def get_prices_by_crop(
    crop: str,
    db: Session = Depends(get_db)
):

    crop_name = crop.strip()

    prices = (
        db.query(MarketPrice)
        .filter(
            MarketPrice.crop.ilike(
                f"%{crop_name}%"
            )
        )
        .order_by(
            MarketPrice.modal_price.desc()
        )
        .all()
    )

    if not prices:

        raise HTTPException(
            status_code=404,
            detail=f"No market prices found for {crop_name}"
        )

    return prices


# ==========================================
# STATE + CROP
# ==========================================

@router.get(
    "/prices/{state}/{crop}",
    response_model=list[MarketPriceResponse]
)
def get_state_crop_prices(
    state: str,
    crop: str,
    db: Session = Depends(get_db)
):

    state_name = state.strip()
    crop_name = crop.strip()

    prices = (
        db.query(MarketPrice)
        .filter(
            MarketPrice.state.ilike(
                f"%{state_name}%"
            ),
            MarketPrice.crop.ilike(
                f"%{crop_name}%"
            )
        )
        .order_by(
            MarketPrice.modal_price.desc()
        )
        .all()
    )

    if not prices:

        raise HTTPException(
            status_code=404,
            detail=(
                f"No market price found for "
                f"{crop_name} in {state_name}"
            )
        )

    return prices