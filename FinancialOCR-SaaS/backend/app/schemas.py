from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any
from datetime import datetime


# ============ Document Schemas ============
class DocumentUploadRequest(BaseModel):
    """Schema for document upload"""
    filename: str
    document_type: str = "pdf"  # pdf, image, screenshot


class DocumentResponse(BaseModel):
    """Schema for document response"""
    id: str
    filename: str
    status: str
    ocr_confidence: Optional[float]
    created_at: datetime
    
    class Config:
        from_attributes = True


class DocumentDetailResponse(DocumentResponse):
    """Detailed document response with extraction data"""
    raw_text: Optional[str]
    ocr_engine_used: Optional[str]
    processing_time: float
    error_message: Optional[str]
    tables: List['FinancialTableResponse'] = []


# ============ Financial Table Schemas ============
class FinancialTableResponse(BaseModel):
    """Schema for financial table response"""
    id: str
    table_name: str
    rows_count: int
    columns_count: int
    column_headers: List[str]
    raw_data: Dict[str, Any]
    table_confidence: float
    is_corrected: bool
    
    class Config:
        from_attributes = True


class TableCorrectionRequest(BaseModel):
    """Schema for table correction request"""
    table_id: str
    corrected_data: Dict[str, Any]
    change_notes: Optional[str] = None


# ============ Extraction Schemas ============
class ExtractionResponse(BaseModel):
    """Schema for extraction response"""
    id: str
    version: int
    extraction_data: Dict[str, Any]
    confidence_scores: Dict[str, float]
    uncertain_cells: List[str]
    source: str
    is_final: bool
    created_at: datetime
    
    class Config:
        from_attributes = True


# ============ Export Schemas ============
class ExportRequest(BaseModel):
    """Schema for export request"""
    extraction_id: str
    export_format: str  # excel, pdf, png, csv
    include_confidence_scores: bool = False
    include_validation_notes: bool = False


class ExportResponse(BaseModel):
    """Schema for export response"""
    export_id: str
    format: str
    download_url: str
    file_size: int
    created_at: datetime


# ============ Validation Schemas ============
class ValidationResponse(BaseModel):
    """Schema for validation response"""
    is_valid: bool
    errors: List[str] = []
    warnings: List[str] = []
    suggestions: List[str] = []


class CellValue(BaseModel):
    """Individual cell value with confidence"""
    value: Any
    confidence: float
    is_uncertain: bool = False
    correction_suggestions: List[str] = []


class FinancialRowData(BaseModel):
    """Financial row with values across years"""
    row_name: str
    values: Dict[str, CellValue]  # year -> CellValue
    financial_category: str  # turnover, profit, deduction, etc.


# ============ Template Schemas ============
class TemplateRequest(BaseModel):
    """Schema for creating/updating templates"""
    name: str
    description: Optional[str] = None
    expected_rows: List[str]
    expected_columns: List[str]
    layout_hints: Optional[Dict[str, Any]] = None


class TemplateResponse(BaseModel):
    """Schema for template response"""
    id: str
    name: str
    description: Optional[str]
    expected_rows: List[str]
    expected_columns: List[str]
    usage_count: int
    accuracy_score: float
    
    class Config:
        from_attributes = True


# Update forward references
DocumentDetailResponse.update_forward_refs()
