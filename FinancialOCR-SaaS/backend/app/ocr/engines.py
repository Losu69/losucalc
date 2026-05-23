import logging
from typing import Dict, List, Optional
import numpy as np
import cv2

logger = logging.getLogger(__name__)


class OCRResult:
    """Container for OCR results"""
    def __init__(self, text: str, confidence: float, engine: str, bbox: Optional[List] = None, details: Optional[Dict] = None):
        self.text = text
        self.confidence = confidence
        self.engine = engine
        self.bbox = bbox
        self.details = details or {}


class PaddleOCREngine:
    """PaddleOCR Engine wrapper"""
    def __init__(self):
        try:
            from paddleocr import PaddleOCR
            self.ocr = PaddleOCR(use_angle_cls=True, lang="en")
            self.available = True
        except Exception as e:
            logger.warning(f"PaddleOCR not available: {str(e)}")
            self.available = False
    
    def extract_text(self, image_path: str) -> List[OCRResult]:
        """Extract text using PaddleOCR"""
        if not self.available:
            return []
        
        try:
            results = self.ocr.ocr(image_path, cls=True)
            ocr_results = []
            
            for line in results:
                for word_info in line:
                    bbox, (text, confidence) = word_info
                    ocr_results.append(OCRResult(
                        text=text,
                        confidence=confidence,
                        engine="paddleocr",
                        bbox=bbox
                    ))
            
            return ocr_results
        except Exception as e:
            logger.error(f"PaddleOCR extraction failed: {str(e)}")
            return []


class TesseractEngine:
    """Tesseract OCR Engine wrapper"""
    def __init__(self):
        try:
            import pytesseract
            self.pytesseract = pytesseract
            self.available = True
        except Exception as e:
            logger.warning(f"Tesseract not available: {str(e)}")
            self.available = False
    
    def extract_text(self, image_path: str) -> List[OCRResult]:
        """Extract text using Tesseract"""
        if not self.available:
            return []
        
        try:
            image = cv2.imread(image_path)
            data = self.pytesseract.image_to_data(image, output_type=self.pytesseract.Output.DICT)
            
            ocr_results = []
            for i in range(len(data["text"])):
                if data["text"][i].strip():
                    # Tesseract confidence is 0-100
                    confidence = int(data["conf"][i]) / 100.0
                    ocr_results.append(OCRResult(
                        text=data["text"][i],
                        confidence=confidence,
                        engine="tesseract",
                        bbox=[
                            [data["left"][i], data["top"][i]],
                            [data["left"][i] + data["width"][i], data["top"][i] + data["height"][i]]
                        ]
                    ))
            
            return ocr_results
        except Exception as e:
            logger.error(f"Tesseract extraction failed: {str(e)}")
            return []


class EasyOCREngine:
    """EasyOCR Engine wrapper"""
    def __init__(self):
        try:
            import easyocr
            self.reader = easyocr.Reader(["en"], gpu=False)
            self.available = True
        except Exception as e:
            logger.warning(f"EasyOCR not available: {str(e)}")
            self.available = False
    
    def extract_text(self, image_path: str) -> List[OCRResult]:
        """Extract text using EasyOCR"""
        if not self.available:
            return []
        
        try:
            results = self.reader.readtext(image_path)
            ocr_results = []
            
            for bbox, text, confidence in results:
                ocr_results.append(OCRResult(
                    text=text,
                    confidence=confidence,
                    engine="easyocr",
                    bbox=bbox
                ))
            
            return ocr_results
        except Exception as e:
            logger.error(f"EasyOCR extraction failed: {str(e)}")
            return []


class GoogleVisionEngine:
    """Google Vision API wrapper"""
    def __init__(self, credentials_path: Optional[str] = None):
        try:
            from google.cloud import vision
            if credentials_path:
                import os
                os.environ["GOOGLE_APPLICATION_CREDENTIALS"] = credentials_path
            self.client = vision.ImageAnnotatorClient()
            self.available = True
        except Exception as e:
            logger.warning(f"Google Vision not available: {str(e)}")
            self.available = False
    
    def extract_text(self, image_path: str) -> List[OCRResult]:
        """Extract text using Google Vision API"""
        if not self.available:
            return []
        
        try:
            from google.cloud import vision
            
            with open(image_path, "rb") as f:
                content = f.read()
            
            image = vision.Image(content=content)
            response = self.client.document_text_detection(image=image)
            
            ocr_results = []
            for page in response.full_text_annotation.pages:
                for block in page.blocks:
                    for para in block.paragraphs:
                        for word in para.words:
                            text = "".join([symbol.text for symbol in word.symbols])
                            confidence = word.confidence if hasattr(word, "confidence") else 0.9
                            ocr_results.append(OCRResult(
                                text=text,
                                confidence=confidence,
                                engine="google_vision"
                            ))
            
            return ocr_results
        except Exception as e:
            logger.error(f"Google Vision extraction failed: {str(e)}")
            return []


class AzureFormRecognizerEngine:
    """Azure Form Recognizer wrapper"""
    def __init__(self, endpoint: Optional[str] = None, key: Optional[str] = None):
        try:
            from azure.ai.formrecognizer import DocumentAnalysisClient
            from azure.core.credentials import AzureKeyCredential
            
            if endpoint and key:
                self.client = DocumentAnalysisClient(
                    endpoint=endpoint,
                    credential=AzureKeyCredential(key)
                )
                self.available = True
            else:
                self.available = False
        except Exception as e:
            logger.warning(f"Azure Form Recognizer not available: {str(e)}")
            self.available = False
    
    def extract_text(self, image_path: str) -> List[OCRResult]:
        """Extract text using Azure Form Recognizer"""
        if not self.available:
            return []
        
        try:
            with open(image_path, "rb") as f:
                poller = self.client.begin_analyze_document("prebuilt-read", f)
            
            result = poller.result()
            ocr_results = []
            
            for page in result.pages:
                for line in page.lines:
                    ocr_results.append(OCRResult(
                        text=line.content,
                        confidence=0.9,
                        engine="azure"
                    ))
            
            return ocr_results
        except Exception as e:
            logger.error(f"Azure Form Recognizer extraction failed: {str(e)}")
            return []
