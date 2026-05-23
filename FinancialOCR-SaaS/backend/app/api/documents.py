from fastapi import APIRouter, UploadFile, File, Depends, HTTPException, BackgroundTasks
from sqlalchemy.orm import Session
import os
import uuid
from datetime import datetime

from app.models.database import get_db
from app.models import models
from app.schemas import DocumentResponse, DocumentDetailResponse, DocumentUploadRequest
from app.services.ocr_service import OCRService
from app.utils.logger import logger
from app.config import settings

router = APIRouter()
ocr_service = OCRService()


@router.post("/upload", response_model=dict)
async def upload_document(
    file: UploadFile = File(...),
    background_tasks: BackgroundTasks = None,
    db: Session = Depends(get_db)
):
    """
    Upload a document for OCR processing.
    
    Accepts:
    - PDF files
    - Images (PNG, JPG, TIFF)
    - Screenshots
    """
    try:
        # Generate unique document ID
        doc_id = str(uuid.uuid4())
        
        # Save file
        file_path = os.path.join(settings.UPLOAD_DIRECTORY, f"{doc_id}_{file.filename}")
        os.makedirs(settings.UPLOAD_DIRECTORY, exist_ok=True)
        
        with open(file_path, "wb") as f:
            content = await file.read()
            f.write(content)
        
        # Create document record
        document = models.Document(
            id=doc_id,
            filename=file.filename,
            original_filename=file.filename,
            file_path=file_path,
            file_size=len(content),
            status=models.ProcessingStatusEnum.PENDING,
            user_id="default_user"  # TODO: Get from auth
        )
        db.add(document)
        db.commit()
        
        # Schedule background OCR processing
        if background_tasks:
            background_tasks.add_task(process_document_ocr, doc_id, file_path, db)
        
        logger.info(f"Document uploaded: {doc_id}")
        
        return {
            "document_id": doc_id,
            "filename": file.filename,
            "status": "pending",
            "message": "Document uploaded successfully. Processing started."
        }
    
    except Exception as e:
        logger.error(f"Error uploading document: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/{document_id}", response_model=DocumentDetailResponse)
async def get_document(document_id: str, db: Session = Depends(get_db)):
    """Get document details with extraction results"""
    try:
        document = db.query(models.Document).filter(
            models.Document.id == document_id
        ).first()
        
        if not document:
            raise HTTPException(status_code=404, detail="Document not found")
        
        return DocumentDetailResponse.from_orm(document)
    
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error retrieving document: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/")
async def list_documents(db: Session = Depends(get_db), skip: int = 0, limit: int = 10):
    """List all documents for the user"""
    try:
        documents = db.query(models.Document).offset(skip).limit(limit).all()
        return [DocumentResponse.from_orm(doc) for doc in documents]
    
    except Exception as e:
        logger.error(f"Error listing documents: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))


@router.delete("/{document_id}")
async def delete_document(document_id: str, db: Session = Depends(get_db)):
    """Delete a document"""
    try:
        document = db.query(models.Document).filter(
            models.Document.id == document_id
        ).first()
        
        if not document:
            raise HTTPException(status_code=404, detail="Document not found")
        
        # Delete file
        if os.path.exists(document.file_path):
            os.remove(document.file_path)
        
        # Delete from database
        db.delete(document)
        db.commit()
        
        logger.info(f"Document deleted: {document_id}")
        
        return {"message": "Document deleted successfully"}
    
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error deleting document: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))


async def process_document_ocr(document_id: str, file_path: str, db: Session):
    """Background task to process document with OCR"""
    try:
        from app.models.database import SessionLocal
        db = SessionLocal()
        
        # Update status
        document = db.query(models.Document).filter(
            models.Document.id == document_id
        ).first()
        document.status = models.ProcessingStatusEnum.PROCESSING
        db.commit()
        
        logger.info(f"Starting OCR processing for: {document_id}")
        
        # Process document
        start_time = datetime.utcnow()
        ocr_results = await ocr_service.process_document(file_path)
        processing_time = (datetime.utcnow() - start_time).total_seconds()
        
        # Update document with results
        document.raw_text = ocr_results.get("raw_text", "")
        document.ocr_engine_used = ocr_results.get("engine_used", "")
        document.ocr_confidence = ocr_results.get("confidence", 0.0)
        document.processing_time = processing_time
        document.status = models.ProcessingStatusEnum.COMPLETED
        document.processed_at = datetime.utcnow()
        document.processing_details = ocr_results.get("details", {})
        
        db.commit()
        
        logger.info(f"OCR processing completed for: {document_id}")
        
    except Exception as e:
        logger.error(f"Error in OCR processing for {document_id}: {str(e)}")
        document = db.query(models.Document).filter(
            models.Document.id == document_id
        ).first()
        document.status = models.ProcessingStatusEnum.FAILED
        document.error_message = str(e)
        db.commit()
    
    finally:
        db.close()
