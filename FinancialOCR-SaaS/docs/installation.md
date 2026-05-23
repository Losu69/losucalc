# Financial OCR SaaS - Installation & Setup Guide

## Prerequisites

- Python 3.11 or higher
- Node.js 18 or higher
- PostgreSQL 15 or higher
- Docker & Docker Compose (optional but recommended)
- Git

## Quick Start with Docker

### 1. Clone Repository
```bash
git clone <repository-url>
cd FinancialOCR-SaaS
```

### 2. Start Services
```bash
docker-compose up -d
```

### 3. Initialize Database
```bash
docker-compose exec backend alembic upgrade head
```

### 4. Create Admin User (Optional)
```bash
docker-compose exec backend python -m scripts.create_admin
```

### 5. Access Applications
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **API Documentation**: http://localhost:8000/docs

## Manual Installation

### Backend Setup

#### 1. Create Python Environment
```bash
cd backend
python3.11 -m venv venv
source venv/bin/activate  # Linux/Mac
# or
venv\Scripts\activate  # Windows
```

#### 2. Install Dependencies
```bash
pip install -r requirements.txt
```

#### 3. Configure Environment
```bash
cp .env.example .env
# Edit .env with your settings
```

#### 4. Initialize Database
First, ensure PostgreSQL is running:
```bash
# Linux/Mac
pg_isready

# Or start if using default postgres
createdb financial_ocr
createuser financeocr with password 'your_password'
```

Then run migrations:
```bash
alembic upgrade head
```

#### 5. Run Backend Server
```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### Frontend Setup

#### 1. Install Dependencies
```bash
cd frontend
npm install
```

#### 2. Configure Environment
```bash
cp .env.local.example .env.local
# Edit .env.local with your API URL
```

#### 3. Run Development Server
```bash
npm run dev
```

## Configuration Guide

### Backend Configuration (.env)

```env
# Debug mode
DEBUG=false

# Server configuration
SERVER_HOST=0.0.0.0
SERVER_PORT=8000

# Database
DATABASE_URL=postgresql://user:password@localhost:5432/financial_ocr

# File paths
UPLOAD_DIR=/tmp/uploads
PROCESSED_DIR=/tmp/processed

# OCR Configuration
OCR_ENGINE_PRIMARY=paddleocr
OCR_ENGINES=paddleocr,easyocr,tesseract
CONFIDENCE_THRESHOLD=0.7
ENABLE_GPU=false
TABLE_DETECTION_MODEL=layoutparser

# Redis
REDIS_URL=redis://localhost:6379

# Security
SECRET_KEY=your-secret-key-change-this
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30

# CORS
CORS_ORIGINS=http://localhost:3000,http://localhost:3001

# Google Cloud (optional)
# GOOGLE_CLOUD_KEY_PATH=/path/to/credentials.json

# Azure (optional)
# AZURE_ENDPOINT=https://resource.cognitiveservices.azure.com/
# AZURE_KEY=your-key
```

### Frontend Configuration (.env.local)

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1
NEXT_PUBLIC_APP_NAME=Financial OCR SaaS
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Database Setup

### Create Database
```bash
createdb financial_ocr
```

### Create User
```bash
createuser financeocr
psql -d financial_ocr -c "ALTER USER financeocr WITH PASSWORD 'secure_password';"
psql -d financial_ocr -c "GRANT ALL PRIVILEGES ON DATABASE financial_ocr TO financeocr;"
```

### Run Migrations
```bash
cd backend
alembic upgrade head
```

### Verify Setup
```bash
psql -U financeocr -d financial_ocr -c "\dt"
```

## Verify Installation

### Backend API
```bash
curl http://localhost:8000/health
```

Expected response:
```json
{
  "status": "healthy",
  "database": "connected",
  "ocr": "ready"
}
```

### Frontend
Visit: http://localhost:3000

### API Documentation
Visit: http://localhost:8000/docs

## Troubleshooting Installation

### PostgreSQL Connection Error
```bash
# Check if PostgreSQL is running
pg_isready

# Check connection string
psql -U financeocr -d financial_ocr -c "SELECT 1"

# View PostgreSQL logs
tail -f /var/log/postgresql/postgresql.log  # Linux
```

### OCR Engine Installation Issues

**PaddleOCR:**
```bash
pip install paddleocr
# If GPU errors, install CPU version:
pip install paddleocr --no-deps
```

**Tesseract:**
```bash
# Linux
sudo apt-get install tesseract-ocr

# Mac
brew install tesseract

# Windows - Download installer from:
# https://github.com/UB-Mannheim/tesseract/wiki
```

**EasyOCR:**
```bash
pip install easyocr
# May require PyTorch installation
pip install torch torchvision
```

### Port Already in Use
```bash
# Find process using port 8000
lsof -i :8000

# Find process using port 3000
lsof -i :3000

# Kill process
kill -9 <PID>
```

### Module Import Errors
```bash
# Reinstall dependencies
pip install --upgrade --force-reinstall -r requirements.txt

# Clear cache
pip cache purge

# Remove virtual environment and recreate
rm -rf venv
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

### Docker Issues
```bash
# View logs
docker-compose logs -f backend
docker-compose logs -f frontend

# Rebuild images
docker-compose build --no-cache

# Remove volumes and restart (WARNING: deletes data)
docker-compose down -v
docker-compose up -d
```

## Development Setup

### Running Tests

**Backend:**
```bash
cd backend
pytest
pytest -v --cov=app
```

**Frontend:**
```bash
cd frontend
npm test
npm run test:coverage
```

### Code Formatting

**Backend:**
```bash
# Format code
black app/

# Check style
flake8 app/
pylint app/
```

**Frontend:**
```bash
# Format code
npm run lint -- --fix

# Type check
npm run type-check
```

### Database Migrations

**Create Migration:**
```bash
alembic revision --autogenerate -m "Describe your changes"
```

**Apply Migration:**
```bash
alembic upgrade head
```

**Rollback:**
```bash
alembic downgrade -1
```

## Production Setup

### Environment Variables
- Set all secrets in secure location (AWS Secrets Manager, HashiCorp Vault, etc.)
- Never commit secrets to version control
- Use strong SECRET_KEY

### Database
- Use managed PostgreSQL service
- Enable SSL connections
- Set up automated backups
- Configure connection pooling

### File Storage
- Move uploads to S3 or similar
- Configure CDN for exports
- Set up lifecycle policies

### Monitoring
- Set up application monitoring
- Configure logging aggregation
- Set up alerts
- Regular backups and restore testing

### HTTPS & Security
- Obtain SSL certificate
- Configure CORS properly
- Enable rate limiting
- Regular security updates

## Deployment Scripts

### Automated Backup
```bash
#!/bin/bash
# backup.sh
BACKUP_DIR="/backups/postgresql"
mkdir -p $BACKUP_DIR
pg_dump financial_ocr | gzip > $BACKUP_DIR/backup_$(date +%Y%m%d_%H%M%S).sql.gz
find $BACKUP_DIR -mtime +30 -delete
```

### Health Check
```bash
#!/bin/bash
# health_check.sh
curl -s http://localhost:8000/health | grep -q "healthy" || systemctl restart financeocr-backend
```

### Environment Verification
```bash
#!/bin/bash
# verify.sh
echo "Checking Python..."
python --version
echo "Checking Node..."
node --version
echo "Checking PostgreSQL..."
pg_isready
echo "Checking Docker..."
docker --version
```

## Getting Help

- Check logs: `docker-compose logs -f service-name`
- Review documentation: `/docs` folder
- Check API docs: http://localhost:8000/docs
- Create an issue on GitHub

## Next Steps

1. Read [Architecture Guide](./deployment.md)
2. Review [API Documentation](./api.md)
3. Check [Development Guide](./development.md)
4. Deploy to production (see [Deployment Guide](./deployment.md))
