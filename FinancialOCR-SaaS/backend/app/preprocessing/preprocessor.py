import cv2
import numpy as np
from PIL import Image, ImageEnhance
from typing import Tuple
import logging

logger = logging.getLogger(__name__)


class ImagePreprocessor:
    """Advanced image preprocessing for OCR"""
    
    @staticmethod
    def load_image(image_path: str) -> np.ndarray:
        """Load image from file"""
        image = cv2.imread(image_path)
        if image is None:
            raise ValueError(f"Cannot load image from {image_path}")
        return image
    
    @staticmethod
    def auto_rotation(image: np.ndarray) -> np.ndarray:
        """Detect and correct image rotation"""
        try:
            # Convert to grayscale
            gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
            
            # Detect edges
            edges = cv2.Canny(gray, 50, 150)
            
            # Detect lines using Hough transform
            lines = cv2.HoughLines(edges, 1, np.pi/180, 100)
            
            if lines is None:
                return image
            
            # Calculate rotation angle
            angles = []
            for r_theta in lines:
                arr = np.array(r_theta[0])
                x_1 = r_theta[0][0]
                theta = r_theta[0][1]
                
                if theta < np.pi/4 or theta > 7*np.pi/4:
                    angle = np.degrees(theta - 0)
                else:
                    angle = np.degrees(theta - np.pi/2)
                
                angles.append(angle)
            
            if angles:
                median_angle = np.median(angles)
                # Correct rotation
                rows, cols = image.shape[:2]
                rotation_matrix = cv2.getRotationMatrix2D(
                    (cols/2, rows/2), median_angle, 1
                )
                corrected = cv2.warpAffine(
                    image, rotation_matrix, (cols, rows),
                    borderMode=cv2.BORDER_REFLECT
                )
                return corrected
        
        except Exception as e:
            logger.warning(f"Auto rotation failed: {str(e)}")
        
        return image
    
    @staticmethod
    def perspective_correction(image: np.ndarray) -> np.ndarray:
        """Correct perspective distortion"""
        try:
            gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
            
            # Detect corners using Harris corner detection
            corners = cv2.goodFeaturesToTrack(
                gray, 4, 0.01, 10, blockSize=3
            )
            
            if corners is None or len(corners) < 4:
                return image
            
            # Get the perspective transformation matrix
            pts_src = corners.reshape(4, 2)
            
            # Sort points to get correct order
            s = pts_src.sum(axis=1)
            pts_src = pts_src[np.argsort(s)]
            
            # Define destination points
            h, w = image.shape[:2]
            pts_dst = np.array([
                [0, 0],
                [w, 0],
                [w, h],
                [0, h]
            ], dtype="float32")
            
            # Get transformation matrix
            M = cv2.getPerspectiveTransform(pts_src.astype("float32"), pts_dst)
            corrected = cv2.warpPerspective(image, M, (w, h))
            
            return corrected
        
        except Exception as e:
            logger.warning(f"Perspective correction failed: {str(e)}")
        
        return image
    
    @staticmethod
    def noise_removal(image: np.ndarray) -> np.ndarray:
        """Remove noise from image"""
        # Try multiple denoising methods
        denoised = cv2.fastNlMeansDenoisingColored(
            image,
            h=10,
            hForColorComponents=10,
            templateWindowSize=7,
            searchWindowSize=21
        )
        return denoised
    
    @staticmethod
    def contrast_enhancement(image: np.ndarray, scale: float = 1.5) -> np.ndarray:
        """Enhance image contrast"""
        pil_image = Image.fromarray(cv2.cvtColor(image, cv2.COLOR_BGR2RGB))
        enhancer = ImageEnhance.Contrast(pil_image)
        enhanced = enhancer.enhance(scale)
        return cv2.cvtColor(np.array(enhanced), cv2.COLOR_RGB2BGR)
    
    @staticmethod
    def brightness_adjustment(image: np.ndarray, scale: float = 1.1) -> np.ndarray:
        """Adjust image brightness"""
        pil_image = Image.fromarray(cv2.cvtColor(image, cv2.COLOR_BGR2RGB))
        enhancer = ImageEnhance.Brightness(pil_image)
        enhanced = enhancer.enhance(scale)
        return cv2.cvtColor(np.array(enhanced), cv2.COLOR_RGB2BGR)
    
    @staticmethod
    def sharpening(image: np.ndarray) -> np.ndarray:
        """Sharpen image"""
        kernel = np.array([[-1, -1, -1],
                          [-1,  9, -1],
                          [-1, -1, -1]])
        sharpened = cv2.filter2D(image, -1, kernel)
        return sharpened
    
    @staticmethod
    def adaptive_thresholding(image: np.ndarray) -> np.ndarray:
        """Apply adaptive thresholding"""
        gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
        thresholded = cv2.adaptiveThreshold(
            gray, 255,
            cv2.ADAPTIVE_THRESH_GAUSSIAN_C,
            cv2.THRESH_BINARY,
            11, 2
        )
        return cv2.cvtColor(thresholded, cv2.COLOR_GRAY2BGR)
    
    @staticmethod
    def auto_crop_to_table(image: np.ndarray) -> np.ndarray:
        """Automatically crop to table region"""
        try:
            gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
            
            # Detect edges
            edges = cv2.Canny(gray, 50, 150)
            
            # Dilate to connect broken lines
            kernel = cv2.getStructuringElement(cv2.MORPH_RECT, (3, 3))
            dilated = cv2.dilate(edges, kernel, iterations=2)
            
            # Find contours
            contours, _ = cv2.findContours(dilated, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
            
            if not contours:
                return image
            
            # Get largest contour (likely the table)
            largest_contour = max(contours, key=cv2.contourArea)
            x, y, w, h = cv2.boundingRect(largest_contour)
            
            # Add padding
            padding = 10
            x = max(0, x - padding)
            y = max(0, y - padding)
            w = min(image.shape[1] - x, w + 2 * padding)
            h = min(image.shape[0] - y, h + 2 * padding)
            
            cropped = image[y:y+h, x:x+w]
            return cropped
        
        except Exception as e:
            logger.warning(f"Auto crop failed: {str(e)}")
        
        return image
    
    @staticmethod
    def table_border_enhancement(image: np.ndarray) -> np.ndarray:
        """Enhance table borders for better detection"""
        gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
        
        # Detect lines
        edges = cv2.Canny(gray, 30, 100)
        
        # Dilate to make borders thicker
        kernel = cv2.getStructuringElement(cv2.MORPH_RECT, (2, 2))
        enhanced = cv2.dilate(edges, kernel, iterations=1)
        
        # Convert back to BGR
        enhanced_bgr = cv2.cvtColor(enhanced, cv2.COLOR_GRAY2BGR)
        
        # Blend with original
        result = cv2.addWeighted(image, 0.7, enhanced_bgr, 0.3, 0)
        
        return result
    
    @staticmethod
    def shadow_removal(image: np.ndarray) -> np.ndarray:
        """Remove shadows and improve visibility"""
        # Apply morphological operations
        kernel = cv2.getStructuringElement(cv2.MORPH_RECT, (5, 5))
        
        # Top-hat transform to remove shadows
        tophat = cv2.morphologyEx(image, cv2.MORPH_TOPHAT, kernel)
        
        # Subtract shadows
        result = cv2.subtract(image, tophat)
        
        return result
    
    @staticmethod
    def preprocess_for_ocr(image_path: str) -> np.ndarray:
        """Complete preprocessing pipeline"""
        try:
            logger.info(f"Starting preprocessing for: {image_path}")
            
            # Load image
            image = ImagePreprocessor.load_image(image_path)
            
            # 1. Auto rotation
            image = ImagePreprocessor.auto_rotation(image)
            logger.info("Applied auto rotation")
            
            # 2. Perspective correction
            image = ImagePreprocessor.perspective_correction(image)
            logger.info("Applied perspective correction")
            
            # 3. Noise removal
            image = ImagePreprocessor.noise_removal(image)
            logger.info("Applied noise removal")
            
            # 4. Shadow removal
            image = ImagePreprocessor.shadow_removal(image)
            logger.info("Applied shadow removal")
            
            # 5. Contrast enhancement
            image = ImagePreprocessor.contrast_enhancement(image, scale=1.5)
            logger.info("Applied contrast enhancement")
            
            # 6. Brightness adjustment
            image = ImagePreprocessor.brightness_adjustment(image, scale=1.1)
            logger.info("Applied brightness adjustment")
            
            # 7. Sharpening
            image = ImagePreprocessor.sharpening(image)
            logger.info("Applied sharpening")
            
            # 8. Table border enhancement
            image = ImagePreprocessor.table_border_enhancement(image)
            logger.info("Applied table border enhancement")
            
            # 9. Auto crop
            image = ImagePreprocessor.auto_crop_to_table(image)
            logger.info("Applied auto cropping")
            
            logger.info("Preprocessing completed successfully")
            return image
        
        except Exception as e:
            logger.error(f"Preprocessing failed: {str(e)}")
            raise
