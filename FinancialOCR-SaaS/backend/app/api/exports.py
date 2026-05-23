from fastapi import APIRouter, Depends, HTTPException
from fastapi.responses import FileResponse
from sqlalchemy.orm import Session
import os
import uuid

from app.models.database import get_db
from app.models import models
from app.schemas import ExportRequest, ExportResponse
from app.export.export_service import ExportService
from app.utils.logger import logger
from app.config import settings

router = APIRouter()
export_service = ExportService()


@router.post("/export", response_model=dict)
async def export_data(
    request: ExportRequest,
    db: Session = Depends(get_db)
):
    """
    Export extracted financial data in specified format.
    
    Formats supported:
    - excel: .xlsx file
    - pdf: .pdf file
    - png: .png image
    - csv: .csv file
    """
    try:
        # Get extraction
        extraction = db.query(models.Extraction).filter(
            models.Extraction.id == request.extraction_id
        ).first()
        
        if not extraction:
            raise HTTPException(status_code=404, detail="Extraction not found")
        
        # Generate export
        export_id = str(uuid.uuid4())
        export_path = os.path.join(settings.PROCESSED_DIRECTORY, f"export_{export_id}")
        os.makedirs(settings.PROCESSED_DIRECTORY, exist_ok=True)
        
        # Call appropriate export method based on format
        if request.export_format == "excel":
            file_path = export_service.export_to_excel(
                extraction.extraction_data,
                export_path
            )
        elif request.export_format == "pdf":
            file_path = export_service.export_to_pdf(
                extraction.extraction_data,
                export_path,
                include_confidence=request.include_confidence_scores
            )
        elif request.export_format == "png":
            file_path = export_service.export_to_png(
                extraction.extraction_data,
                export_path
            )
        elif request.export_format == "csv":
            file_path = export_service.export_to_csv(
                extraction.extraction_data,
                export_path
            )
        else:
            raise HTTPException(status_code=400, detail="Unsupported export format")
        
        # Get file size
        file_size = os.path.getsize(file_path)
        
        logger.info(f"Export generated: {export_id} ({request.export_format})")
        
        return {
            "export_id": export_id,
            "format": request.export_format,
            "download_url": f"/api/v1/exports/download/{export_id}",
            "file_size": file_size
        }
    
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error exporting data: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/download/{export_id}")
async def download_export(export_id: str):
    """Download exported file"""
    try:
        # Find export file
        export_dir = settings.PROCESSED_DIRECTORY
        for filename in os.listdir(export_dir):
            if filename.startswith(f"export_{export_id}"):
                file_path = os.path.join(export_dir, filename)
                return FileResponse(file_path)
        
        raise HTTPException(status_code=404, detail="Export file not found")
    
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error downloading export: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))
