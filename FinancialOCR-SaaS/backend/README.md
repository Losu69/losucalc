# Financial OCR SaaS - Backend
# FastAPI-based backend for document OCR processing

## Features
- Multi-engine OCR (PaddleOCR, Tesseract, EasyOCR)
- Advanced image preprocessing
- Table structure detection
- Financial data extraction
- Validation and correction
- Multi-format export (Excel, PDF, PNG, CSV)
- PostgreSQL database

## Installation

```bash
# Install dependencies
pip install -r requirements.txt

# Create .env file
cp .env.example .env

# Initialize database
alembic upgrade head

# Run development server
python -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

## API Endpoints

### Documents
- `POST /api/v1/documents/upload` - Upload document
- `GET /api/v1/documents/` - List documents
- `GET /api/v1/documents/{document_id}` - Get document details
- `DELETE /api/v1/documents/{document_id}` - Delete document

### Tables
- `GET /api/v1/tables/{table_id}` - Get table details
- `GET /api/v1/tables/document/{document_id}` - Get document tables
- `POST /api/v1/tables/{table_id}/correct` - Correct table data
- `POST /api/v1/tables/{table_id}/validate` - Validate table
- `PUT /api/v1/tables/{table_id}/cell/{row_name}/{column_name}` - Update cell

### Exports

- `POST /api/v1/exports/export` - Export data
- `GET /api/v1/exports/download/{export_id}` - Download export

### Admin
- `GET /api/v1/admin/stats` - System statistics
- `GET /api/v1/admin/health` - Health check

## Configuration

See `.env.example` for environment variables.

## Database

Uses PostgreSQL with SQLAlchemy ORM. Migrations managed by Alembic.
