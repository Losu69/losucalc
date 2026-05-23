import logging
from typing import Dict, List, Any

logger = logging.getLogger(__name__)


class ValidationService:
    """Service for validating financial data"""
    
    # Financial validation rules
    FINANCIAL_ROWS = {
        "turnover": {"min": 0, "max": 1e12},
        "net_profit": {"min": -1e12, "max": 1e12},
        "depreciation": {"min": 0, "max": 1e11},
        "interest_cc": {"min": 0, "max": 1e10},
        "interest_loan": {"min": 0, "max": 1e10},
        "remuneration": {"min": 0, "max": 1e9},
        "director_interest": {"min": 0, "max": 1e9}
    }
    
    # OCR error corrections
    OCR_CORRECTIONS = {
        "8": ["3"],
        "3": ["8"],
        "0": ["O"],
        "O": ["0"],
        "1": ["I", "l"],
        "I": ["1"],
        "l": ["1"],
        "5": ["S"],
        "S": ["5"],
    }
    
    @staticmethod
    def validate_financial_data(data: Dict[str, Any]) -> Dict:
        """Validate financial data structure and values"""
        errors = []
        warnings = []
        suggestions = []
        
        try:
            for row_name, row_data in data.items():
                if isinstance(row_data, dict):
                    # Check if row is a known financial metric
                    is_known = row_name.lower() in [r.lower() for r in ValidationService.FINANCIAL_ROWS.keys()]
                    
                    if not is_known:
                        warnings.append(f"Unknown financial row: {row_name}")
                    
                    # Validate values for each year/column
                    if "values" in row_data:
                        for year, value in row_data["values"].items():
                            # Check if value is numeric
                            try:
                                numeric_value = float(value) if isinstance(value, (int, float, str)) else 0
                                
                                # Check range
                                if is_known:
                                    rules = ValidationService.FINANCIAL_ROWS.get(row_name.lower())
                                    if rules and not (rules["min"] <= numeric_value <= rules["max"]):
                                        suggestions.append(
                                            f"Value for {row_name} ({year}): {value} is outside expected range"
                                        )
                            except (ValueError, TypeError) as e:
                                errors.append(f"Invalid numeric value for {row_name}/{year}: {value}")
        
        except Exception as e:
            logger.error(f"Validation error: {str(e)}")
            errors.append(f"Validation failed: {str(e)}")
        
        return {
            "is_valid": len(errors) == 0,
            "errors": errors,
            "warnings": warnings,
            "suggestions": suggestions
        }
    
    @staticmethod
    def correct_ocr_errors(text: str) -> str:
        """Apply OCR error corrections"""
        corrected = text
        
        # Apply common OCR corrections
        for correct_char, error_chars in ValidationService.OCR_CORRECTIONS.items():
            for error_char in error_chars:
                corrected = corrected.replace(error_char, correct_char)
        
        return corrected
    
    @staticmethod
    def detect_low_confidence_values(
        data: Dict,
        confidence_scores: Dict,
        threshold: float = 0.7
    ) -> List[str]:
        """Detect values with low confidence scores"""
        low_confidence = []
        
        for row_name, row_data in data.items():
            if row_name in confidence_scores:
                conf = confidence_scores[row_name]
                if conf < threshold:
                    low_confidence.append(f"{row_name}: {conf:.2f}")
        
        return low_confidence
    
    @staticmethod
    def suggest_corrections(value: str, category: str) -> List[str]:
        """Suggest corrections for uncertain values"""
        suggestions = []
        
        # Check for common OCR errors
        common_errors = {
            "8": "3",
            "0": "O",
            "1": "I",
            "5": "S"
        }
        
        for error_char, possible_correct in common_errors.items():
            if error_char in value:
                suggestions.append(value.replace(error_char, possible_correct))
        
        return suggestions
