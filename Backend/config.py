import os
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

class Config:
    # PostgreSQL Configuration
    SQLALCHEMY_DATABASE_URI = os.getenv("DATABASE_URL", "postgresql://postgres:lamis@localhost/nailand")
    SQLALCHEMY_TRACK_MODIFICATIONS = False

    # MongoDB Configuration
    MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017/scanapp")

    # Firebase Configuration
    FIREBASE_CREDENTIALS = os.getenv("FIREBASE_CREDENTIALS")

    # JWT Configuration
    JWT_SECRET_KEY = os.getenv("JWT_SECRET_KEY")

    # Flask App Secret Key
    SECRET_KEY = os.getenv("SECRET_KEY")

    # CORS
    CORS_ALLOWED_ORIGINS = os.getenv("CORS_ALLOWED_ORIGINS", "http://localhost:3000").split(",")

    # API Configs for Frontend
    API_BASE_URL = os.getenv("API_BASE_URL", "https://nailandmetaverse.com/api")
    SOCKET_SERVER_URL = os.getenv("SOCKET_SERVER_URL", "https://nailandmetaverse.com")

