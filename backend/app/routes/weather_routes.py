from fastapi import APIRouter, HTTPException
import requests
import os

router = APIRouter()


@router.get("/weather")
def get_weather(city: str):

    api_key = os.getenv("WEATHER_API_KEY")

    if not api_key:
        raise HTTPException(
            status_code=500,
            detail="WEATHER_API_KEY is not configured"
        )

    try:

        response = requests.get(
            "https://api.openweathermap.org/data/2.5/weather",
            params={
                "q": city,
                "appid": api_key,
                "units": "metric"
            },
            timeout=10
        )

        if response.status_code == 404:
            raise HTTPException(
                status_code=404,
                detail="City not found"
            )

        if response.status_code != 200:
            raise HTTPException(
                status_code=500,
                detail="Weather service unavailable"
            )

        data = response.json()

        return {
            "city": data["name"],
            "temperature": data["main"]["temp"],
            "humidity": data["main"]["humidity"],
            "wind_speed": data["wind"]["speed"],
            "condition": data["weather"][0]["description"]
        }

    except HTTPException:
        raise

    except Exception as e:

        print("Weather Error:", e)

        raise HTTPException(
            status_code=500,
            detail="Unable to fetch weather information"
        )