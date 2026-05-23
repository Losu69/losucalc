from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
import json

from app.models.database import get_db
from app.models import models
from app.schemas import FinancialTableResponse, TableCorrectionRequest, ValidationResponse
from app.services.validation_service import ValidationService
from app.utils.logger import logger

router = APIRouter()
validation_service = ValidationService()


@router.get("/{table_id}", response_model=FinancialTableResponse)
async def get_table(table_id: str, db: Session = Depends(get_db)):
    """Get financial table details"""
    try:
        table = db.query(models.FinancialTable).filter(
            models.FinancialTable.id == table_id
        ).first()
        
        if not table:
            raise HTTPException(status_code=404, detail="Table not found")
        
        return FinancialTableResponse.from_orm(table)
    
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error retrieving table: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/document/{document_id}")
async def get_document_tables(document_id: str, db: Session = Depends(get_db)):
    """Get all tables from a document"""
    try:
        tables = db.query(models.FinancialTable).filter(
            models.FinancialTable.document_id == document_id
        ).all()
        
        if not tables:
            raise HTTPException(status_code=404, detail="No tables found for document")
        
        return [FinancialTableResponse.from_orm(t) for t in tables]
    
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error retrieving tables: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/{table_id}/correct", response_model=dict)
async def correct_table(
    table_id: str,
    request: TableCorrectionRequest,
    db: Session = Depends(get_db)
):
    """Save corrections to a financial table"""
    try:
        table = db.query(models.FinancialTable).filter(
            models.FinancialTable.id == table_id
        ).first()
        
        if not table:
            raise HTTPException(status_code=404, detail="Table not found")
        
        # Save corrected data
        table.corrected_data = request.corrected_data
        table.is_corrected = True
        
        # Validate corrected data
        validation_result = validation_service.validate_financial_data(
            request.corrected_data
        )
        table.validation_errors = validation_result.get("errors", {})
        
        db.commit()
        
        logger.info(f"Table corrected: {table_id}")
        
        return {
            "message": "Table corrected successfully",
            "validation": validation_result
        }
    
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error correcting table: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/{table_id}/validate", response_model=ValidationResponse)
async def validate_table(table_id: str, db: Session = Depends(get_db)):
    """Validate a financial table"""
    try:
        table = db.query(models.FinancialTable).filter(
            models.FinancialTable.id == table_id
        ).first()
        
        if not table:
            raise HTTPException(status_code=404, detail="Table not found")
        
        # Use corrected data if available, otherwise raw data
        data_to_validate = table.corrected_data if table.is_corrected else table.raw_data
        
        errors = []
        warnings = []
        suggestions = []
        
        # Validate financial data
        validation_result = validation_service.validate_financial_data(data_to_validate)
        
        return ValidationResponse(
            is_valid=validation_result["is_valid"],
            errors=validation_result.get("errors", []),
            warnings=validation_result.get("warnings", []),
            suggestions=validation_result.get("suggestions", [])
        )
    
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error validating table: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))


@router.put("/{table_id}/cell/{row_name}/{column_name}", response_model=dict)
async def update_cell(
    table_id: str,
    row_name: str,
    column_name: str,
    value: dict,  # { "value": new_value }
    db: Session = Depends(get_db)
):
    """Update a single cell in the table"""
    try:
        table = db.query(models.FinancialTable).filter(
            models.FinancialTable.id == table_id
        ).first()
        
        if not table:
            raise HTTPException(status_code=404, detail="Table not found")
        
        # Initialize corrected_data if not exists
        if table.corrected_data is None:
            table.corrected_data = table.raw_data.copy()
        
        # Update cell value
        if row_name not in table.corrected_data:
            table.corrected_data[row_name] = {}
        
        table.corrected_data[row_name][column_name] = value.get("value")
        table.is_corrected = True
        
        db.commit()
        
        return {
            "message": "Cell updated successfully",
            "row": row_name,
            "column": column_name,
            "value": value.get("value")
        }
    
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error updating cell: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))
