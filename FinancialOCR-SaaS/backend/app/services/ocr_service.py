import logging
import os
from typing import Dict, List, Optional
from app.ocr.engines import (
    OCRResult, PaddleOCREngine, TesseractEngine, 
    EasyOCREngine, GoogleVisionEngine, AzureFormRecognizerEngine
)
from app.preprocessing.preprocessor import ImagePreprocessor
from app.table_detection.detector import TableDetector
from app.config import settings

logger = logging.getLogger(__name__)


class OCRService:
    """Main OCR service coordinating multiple engines"""
    
    def __init__(self):
        self.engines = self._initialize_engines()
        self.preprocessor = ImagePreprocessor()
        self.table_detector = TableDetector()
    
    def _initialize_engines(self) -> Dict:
        """Initialize all available OCR engines"""
        engines = {
            "paddleocr": PaddleOCREngine(),
            "tesseract": TesseractEngine(),
            "easyocr": EasyOCREngine(),
        }
        
        # Initialize optional cloud APIs
        if settings.GOOGLE_CLOUD_KEY_PATH:
            engines["google_vision"] = GoogleVisionEngine(settings.GOOGLE_CLOUD_KEY_PATH)
        
        if settings.AZURE_FORM_RECOGNIZER_ENDPOINT and settings.AZURE_FORM_RECOGNIZER_KEY:
            engines["azure"] = AzureFormRecognizerEngine(
                settings.AZURE_FORM_RECOGNIZER_ENDPOINT,
                settings.AZURE_FORM_RECOGNIZER_KEY
            )
        
        # Log available engines
        available = [name for name, engine in engines.items() if engine.available]
        logger.info(f"Available OCR engines: {available}")
        
        return engines
    
    async def process_document(self, file_path: str) -> Dict:
        """
        Process a document with full pipeline:
        1. Preprocessing
        2. Table detection
        3. Multi-engine OCR
        4. Result comparison
        5. Confidence scoring
        """
        try:
            logger.info(f"Processing document: {file_path}")
            
            # Step 1: Preprocessing
            logger.info("Starting preprocessing...")
            preprocessed_image = self.preprocessor.preprocess_for_ocr(file_path)
            
            # Save preprocessed image for debugging
            preprocessed_path = file_path.replace(".pdf", "_preprocessed.png")
            import cv2
            cv2.imwrite(preprocessed_path, preprocessed_image)
            
            # Step 2: Table detection
            logger.info("Detecting table structure...")
            table_structure = self.table_detector.detect_table_structure(preprocessed_image)
            
            # Step 3: Multi-engine OCR on preprocessed image
            logger.info("Running OCR with multiple engines...")
            ocr_results = self._run_multi_engine_ocr(preprocessed_path)
            
            # Step 4: Aggregate results
            logger.info("Aggregating OCR results...")
            aggregated_text, confidence, engine_used = self._aggregate_ocr_results(ocr_results)
            
            # Step 5: Extract financial table structure
            logger.info("Extracting financial table...")
            financial_data = self._extract_financial_table(ocr_results, table_structure)
            
            result = {
                "raw_text": aggregated_text,
                "confidence": confidence,
                "engine_used": engine_used,
                "financial_data": financial_data,
                "table_structure": {
                    "rows": table_structure.get("rows", 0),
                    "cols": table_structure.get("cols", 0),
                    "horizontal_lines": len(table_structure.get("horizontal_lines", [])),
                    "vertical_lines": len(table_structure.get("vertical_lines", []))
                },
                "details": {
                    "preprocessed_image": preprocessed_path,
                    "engines_used": list(ocr_results.keys())
                }
            }
            
            logger.info("Document processing completed successfully")
            return result
        
        except Exception as e:
            logger.error(f"Error processing document: {str(e)}")
            raise
    
    def _run_multi_engine_ocr(self, image_path: str) -> Dict[str, List[OCRResult]]:
        """Run OCR with all available engines"""
        results = {}
        priority_engines = settings.OCR_ENGINES
        
        for engine_name in priority_engines:
            if engine_name in self.engines:
                engine = self.engines[engine_name]
                if engine.available:
                    try:
                        logger.info(f"Running {engine_name} OCR...")
                        engine_results = engine.extract_text(image_path)
                        results[engine_name] = engine_results
                        logger.info(f"{engine_name} extracted {len(engine_results)} items")
                    except Exception as e:
                        logger.error(f"Error with {engine_name}: {str(e)}")
        
        return results
    
    def _aggregate_ocr_results(self, engine_results: Dict[str, List[OCRResult]]) -> tuple:
        """
        Aggregate results from multiple engines.
        Select highest confidence or consensus result.
        """
        if not engine_results:
            return "", 0.0, "none"
        
        # Combine all texts with confidence
        all_texts = []
        for engine_name, results in engine_results.items():
            text = " ".join([r.text for r in results])
            avg_confidence = sum([r.confidence for r in results]) / len(results) if results else 0
            all_texts.append({
                "engine": engine_name,
                "text": text,
                "confidence": avg_confidence
            })
        
        # Select best result
        best_result = max(all_texts, key=lambda x: x["confidence"])
        
        return best_result["text"], best_result["confidence"], best_result["engine"]
    
    def _extract_financial_table(self, ocr_results: Dict, table_structure: Dict) -> Dict:
        """
        Extract structured financial table from OCR results.
        Maps detected text to financial categories.
        """
        # Financial row keywords to look for
        financial_keywords = {
            "turnover": ["turn over", "turnover", "total revenue", "sales"],
            "net_profit": ["net profit", "net income", "profit after tax"],
            "depreciation": ["depreciation", "depr"],
            "interest_cc": ["interest cc", "interest paid to cc", "interest paid to cc/od"],
            "interest_loan": ["interest loan", "interest paid to loan"],
            "remuneration": ["remuneration", "director remuneration", "salary"],
            "director_interest": ["director interest", "partner interest"]
        }
        
        # Aggregate all text from all engines
        all_text = ""
        for results in ocr_results.values():
            for result in results:
                all_text += result.text + " "
        
        # Initialize financial data structure
        financial_data = {}
        
        # Simple pattern matching for financial rows
        text_lower = all_text.lower()
        for category, keywords in financial_keywords.items():
            for keyword in keywords:
                if keyword in text_lower:
                    financial_data[category] = {
                        "raw_text": keyword,
                        "found": True,
                        "values": {}  # Will be filled by post-processing
                    }
                    break
        
        return financial_data
