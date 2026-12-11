from pathlib import Path

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv


# ==========================================
# LOAD .ENV
# ==========================================

env_path = Path(__file__).resolve().parent.parent / ".env"

load_dotenv(
    dotenv_path=env_path,
    override=True
)


# ==========================================
# DATABASE
# ==========================================

from app.database import engine
from app.models import Base


# ==========================================
# ROUTES
# ==========================================

from app.routes.auth_routes import router as auth_router
from app.routes.advice_routes import router as advice_router
from app.routes.weather_routes import router as weather_router
from app.routes.disease_routes import router as disease_router
from app.routes.scheme_routes import router as scheme_router
from app.routes.market_routes import router as market_router
from app.routes.crop_routes import router as crop_router

# ==========================================
# CREATE DATABASE TABLES
# ==========================================

Base.metadata.create_all(bind=engine)


# ==========================================
# FASTAPI APP
# ==========================================

app = FastAPI(
    title="KrishiSahay API",
    description="AI-Powered Multilingual Farming Assistant",
    version="1.0.0"
)


# ==========================================
# CORS
# ==========================================

app.add_middleware(
    CORSMiddleware,

    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],

    allow_credentials=True,

    allow_methods=["*"],

    allow_headers=["*"]
)


# ==========================================
# REGISTER ROUTES
# ==========================================

app.include_router(auth_router)

app.include_router(advice_router)

app.include_router(weather_router)

app.include_router(disease_router)

app.include_router(scheme_router)

app.include_router(market_router)

app.include_router(crop_router)


# ==========================================
# HOME
# ==========================================

@app.get("/")
def home():

    return {
        "message": "KrishiSahay backend working"
    }