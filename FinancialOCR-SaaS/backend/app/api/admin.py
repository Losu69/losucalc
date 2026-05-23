from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.models.database import get_db
from app.models import models
from app.utils.logger import logger

router = APIRouter()


@router.get("/stats")
async def get_stats(db: Session = Depends(get_db)):
    """Get system statistics"""
    try:
        total_documents = db.query(models.Document).count()
        total_tables = db.query(models.FinancialTable).count()
        processed_documents = db.query(models.Document).filter(
            models.Document.status == models.ProcessingStatusEnum.COMPLETED
        ).count()
        failed_documents = db.query(models.Document).filter(
            models.Document.status == models.ProcessingStatusEnum.FAILED
        ).count()
        
        avg_confidence = db.query(models.Document).filter(
            models.Document.ocr_confidence.isnot(None)
        ).all()
        
        avg_conf = sum([d.ocr_confidence for d in avg_confidence]) / len(avg_confidence) if avg_confidence else 0
        
        return {
            "total_documents": total_documents,
            "total_tables": total_tables,
            "processed_documents": processed_documents,
            "failed_documents": failed_documents,
            "average_confidence": round(avg_conf, 2),
            "success_rate": round((processed_documents / total_documents * 100) if total_documents > 0 else 0, 2)
        }
    
    except Exception as e:
        logger.error(f"Error getting stats: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/health")
async def system_health():
    """Check system health"""
    return {
        "status": "healthy",
        "ocr_engines": ["paddleocr", "easyocr", "tesseract"],
        "table_detection": "active",
        "database": "connected"
    }
