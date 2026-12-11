from fastapi import APIRouter, UploadFile, File, Form

import shutil
import os

from app.disease import detect_crop_disease


router = APIRouter()


@router.post("/disease")
async def disease_detection(
    file: UploadFile = File(...),
    language: str = Form("English")
):

    os.makedirs("uploads", exist_ok=True)

    image_path = f"uploads/{file.filename}"

    try:

        # Save uploaded image
        with open(image_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)

        # Send image + selected language
        result = detect_crop_disease(
            image_path,
            language
        )

        return {
            "result": result,
            "language": language
        }

    finally:

        # Delete temporary image
        try:

            if os.path.exists(image_path):
                os.remove(image_path)

        except OSError as e:

            print(
                "Could not delete temp upload:",
                e
            )