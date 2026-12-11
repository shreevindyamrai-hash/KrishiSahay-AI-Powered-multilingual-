# 🌱 KrishiSahay – AI-Powered Multilingual Farming Assistant

KrishiSahay is an AI-powered multilingual farming assistant designed to help farmers access agricultural information and make informed farming decisions.

The application brings together AI-based agricultural guidance, crop recommendations, plant disease identification, weather information, and agricultural market resources in one platform.

## ✨ Features

- **AI Farming Assistant:** Provides agricultural guidance and answers farming-related questions using Google Gemini.
- **Crop Recommendation:** Suggests suitable crops based on agricultural input parameters using a rule-based approach.
- **Plant Disease Detection:** Uses AI-powered image analysis to help identify possible plant diseases.
- **Weather Information:** Provides weather-related information to support farming decisions.
- **Market Prices:** Provides access to agricultural market price information.
- **Government Schemes:** Helps users explore agricultural schemes.
- **Multilingual Interface:** Supports access to farming information through a multilingual interface.
- **User Interface:** Includes dashboard, profile, settings, and other application pages.

## 🛠️ Technology Stack

### Frontend
- React 19
- Vite
- Material UI
- JavaScript
- CSS
- Axios

### Backend
- Python
- FastAPI
- SQLAlchemy
- SQLite

### AI Integration
- Google Gemini 2.5 Flash

## 📁 Project Structure

```text
KrishiSahay/
│
├── backend/
│   ├── app/
│   │   ├── routes/
│   │   ├── advice.py
│   │   ├── auth.py
│   │   ├── crop_recommendation.py
│   │   ├── disease.py
│   │   ├── database.py
│   │   └── main.py
│   │
│   ├── seed_market_prices.py
│   └── seed_schemes.py
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── data/
│   │   ├── pages/
│   │   ├── services/
│   │   └── styles/
│   │
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/shreevindyamrai-hash/KrishiSahay-AI-Powered-multilingual-.git
cd KrishiSahay-AI-Powered-multilingual-
```

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

### 3. Backend Setup

Open a separate terminal:

```bash
cd backend
python -m venv venv
```

Activate the virtual environment on Windows:

```powershell
.\venv\Scripts\Activate.ps1
```

Install the backend dependencies listed in your project's dependency file.

Configure the required environment variables before starting the backend.

### 4. Environment Configuration

Create a `.env` file in the backend directory and configure the required API credentials.

Example:

```env
GEMINI_API_KEY=your_api_key_here
```

**Important:** Never upload your actual API keys, passwords, or `.env` files to GitHub.

## 🚀 Project Status

KrishiSahay was developed as an MCA final-semester project.

The repository contains the frontend and backend source code. Some integrations require valid API credentials and configuration, and functionality should be tested in the local environment before deployment.

## 🎯 Project Objective

The main objective of KrishiSahay is to make agricultural information more accessible through AI-powered assistance and a unified digital platform.

## 👩‍💻 Developer

**Shree Vindya**

GitHub: https://github.com/shreevindyamrai-hash

LinkedIn: https://linkedin.com/in/shree-vindya-18372736b

---

*KrishiSahay – Supporting smarter farming through technology.*
