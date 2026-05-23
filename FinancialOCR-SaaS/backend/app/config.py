from pydantic_settings import BaseSettings
from typing import Optional
import os


class Settings(BaseSettings):
    """Application settings and configuration"""
    
    # Application
    APP_NAME: str = "Financial OCR SaaS"
    DEBUG: bool = os.getenv("DEBUG", "false").lower() == "true"
    
    # Server
    SERVER_HOST: str = os.getenv("SERVER_HOST", "0.0.0.0")
    SERVER_PORT: int = int(os.getenv("SERVER_PORT", 8000))
    
    # Database
    DATABASE_URL: str = os.getenv(
        "DATABASE_URL",
        "postgresql://user:password@localhost:5432/financial_ocr"
    )
    
    # File Upload
    MAX_UPLOAD_SIZE: int = 50 * 1024 * 1024  # 50MB
    UPLOAD_DIRECTORY: str = os.getenv("UPLOAD_DIR", "/tmp/uploads")
    PROCESSED_DIRECTORY: str = os.getenv("PROCESSED_DIR", "/tmp/processed")
    
    # OCR Configuration
    OCR_ENGINE_PRIMARY: str = "paddleocr"  # paddleocr, tesseract, easyocr
    OCR_ENGINES: list = ["paddleocr", "easyocr", "tesseract"]
    CONFIDENCE_THRESHOLD: float = 0.7
    
    # Google Vision API
    GOOGLE_CLOUD_KEY_PATH: Optional[str] = os.getenv("GOOGLE_CLOUD_KEY_PATH")
    
    # Azure Form Recognizer
    AZURE_FORM_RECOGNIZER_ENDPOINT: Optional[str] = os.getenv("AZURE_ENDPOINT")
    AZURE_FORM_RECOGNIZER_KEY: Optional[str] = os.getenv("AZURE_KEY")
    
    # Processing
    ENABLE_GPU: bool = os.getenv("ENABLE_GPU", "true").lower() == "true"
    TABLE_DETECTION_MODEL: str = "layoutparser"  # layoutparser, detectron2, custom
    
    # Redis
    REDIS_URL: str = os.getenv("REDIS_URL", "redis://localhost:6379")
    
    # Security
    SECRET_KEY: str = os.getenv("SECRET_KEY", "your-secret-key-change-in-production")
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    
    # CORS
    CORS_ORIGINS: list = os.getenv(
        "CORS_ORIGINS",
        "http://localhost:3000,http://localhost:3001"
    ).split(",")
    
    class Config:
        env_file = ".env"
        case_sensitive = True


settings = Settings()
