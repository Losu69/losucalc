from sqlalchemy import Column, String, Integer, Float, DateTime, Boolean, Text, JSON, ForeignKey, Enum as SQLEnum
from sqlalchemy.orm import relationship
from datetime import datetime
import enum
from app.models.database import Base


class ProcessingStatusEnum(str, enum.Enum):
    PENDING = "pending"
    PROCESSING = "processing"
    COMPLETED = "completed"
    FAILED = "failed"


class DocumentType(str, enum.Enum):
    PDF = "pdf"
    IMAGE = "image"
    SCREENSHOT = "screenshot"


class Document(Base):
    """Document model - represents uploaded files"""
    __tablename__ = "documents"
    
    id = Column(String, primary_key=True, index=True)
    user_id = Column(String, index=True)
    filename = Column(String, index=True)
    original_filename = Column(String)
    file_path = Column(String)
    file_size = Column(Integer)
    document_type = Column(SQLEnum(DocumentType), default=DocumentType.PDF)
    status = Column(SQLEnum(ProcessingStatusEnum), default=ProcessingStatusEnum.PENDING)
    
    # OCR Results
    raw_text = Column(Text)
    ocr_engine_used = Column(String)
    ocr_confidence = Column(Float)
    processing_time = Column(Float, default=0.0)
    
    # Processing logs
    error_message = Column(Text, nullable=True)
    processing_details = Column(JSON, default={})
    
    # Timestamps
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    processed_at = Column(DateTime, nullable=True)
    
    # Relationships
    tables = relationship("FinancialTable", back_populates="document", cascade="all, delete-orphan")
    extractions = relationship("Extraction", back_populates="document", cascade="all, delete-orphan")
    
    def __repr__(self):
        return f"<Document {self.id}: {self.filename}>"


class FinancialTable(Base):
    """Financial table model - represents extracted tables from documents"""
    __tablename__ = "financial_tables"
    
    id = Column(String, primary_key=True, index=True)
    document_id = Column(String, ForeignKey("documents.id"), index=True)
    
    # Table structure
    table_name = Column(String)
    rows_count = Column(Integer)
    columns_count = Column(Integer)
    column_headers = Column(JSON)  # List of column names (Years, etc.)
    
    # Table data - structured as nested JSON
    # Format: {
    #   "Turn Over": {"2024-25": 1000000, "2025-26": 1200000},
    #   "Net Profit": {"2024-25": 100000, "2025-26": 120000},
    #   ...
    # }
    raw_data = Column(JSON)
    
    # Confidence scores
    table_confidence = Column(Float)
    cell_confidences = Column(JSON)  # Confidence per cell
    
    # Corrections and validation
    corrected_data = Column(JSON, nullable=True)
    is_corrected = Column(Boolean, default=False)
    validation_errors = Column(JSON, default={})
    
    # Metadata
    position = Column(JSON)  # Bounding box on original document
    page_number = Column(Integer, nullable=True)
    
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Relationships
    document = relationship("Document", back_populates="tables")
    
    def __repr__(self):
        return f"<FinancialTable {self.id}: {self.table_name}>"


class Extraction(Base):
    """Extraction history - tracks all extraction attempts and edits"""
    __tablename__ = "extractions"
    
    id = Column(String, primary_key=True, index=True)
    document_id = Column(String, ForeignKey("documents.id"), index=True)
    
    # Extraction details
    version = Column(Integer, default=1)
    extraction_data = Column(JSON)  # Complete extracted data
    confidence_scores = Column(JSON)  # Confidence per row/cell
    uncertain_cells = Column(JSON, default=[])  # Cells with low confidence
    
    # Changes from previous version
    changes = Column(JSON, nullable=True)
    change_summary = Column(String, nullable=True)
    
    # Source
    source = Column(String)  # "ocr", "manual_edit", "template"
    edited_by = Column(String, nullable=True)
    
    # Status
    is_final = Column(Boolean, default=False)
    validation_status = Column(String, default="pending")  # pending, valid, invalid
    
    created_at = Column(DateTime, default=datetime.utcnow)
    
    # Relationships
    document = relationship("Document", back_populates="extractions")
    
    def __repr__(self):
        return f"<Extraction {self.id}: v{self.version}>"


class Template(Base):
    """Template model - saved templates for similar documents"""
    __tablename__ = "templates"
    
    id = Column(String, primary_key=True, index=True)
    user_id = Column(String, index=True)
    
    # Template definition
    name = Column(String, index=True)
    description = Column(Text, nullable=True)
    
    # Expected row names
    expected_rows = Column(JSON)  # List of expected financial metrics
    expected_columns = Column(JSON)  # List of expected year columns
    
    # Layout hints
    layout_hints = Column(JSON, default={})
    
    # Statistics
    usage_count = Column(Integer, default=0)
    accuracy_score = Column(Float, default=0.0)
    
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    def __repr__(self):
        return f"<Template {self.id}: {self.name}>"


class User(Base):
    """User model - for authentication and tracking"""
    __tablename__ = "users"
    
    id = Column(String, primary_key=True, index=True)
    email = Column(String, unique=True, index=True)
    password_hash = Column(String)
    full_name = Column(String, nullable=True)
    
    # Subscription
    subscription_tier = Column(String, default="free")  # free, pro, enterprise
    documents_quota = Column(Integer, default=10)
    documents_used = Column(Integer, default=0)
    
    # Preferences
    preferred_export_format = Column(String, default="excel")
    preferences = Column(JSON, default={})
    
    is_active = Column(Boolean, default=True)
    
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    def __repr__(self):
        return f"<User {self.email}>"
