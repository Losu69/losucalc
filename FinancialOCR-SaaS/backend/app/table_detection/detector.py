import cv2
import numpy as np
from typing import List, Dict, Tuple
import logging

logger = logging.getLogger(__name__)


class TableDetector:
    """Detect and extract table regions from images"""
    
    @staticmethod
    def detect_table_borders(image: np.ndarray) -> Tuple[List[Tuple[int, int, int, int]], np.ndarray]:
        """Detect table borders using line detection"""
        try:
            gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
            
            # Edge detection
            edges = cv2.Canny(gray, 50, 150)
            
            # Dilate to connect broken lines
            kernel = cv2.getStructuringElement(cv2.MORPH_RECT, (3, 3))
            dilated = cv2.dilate(edges, kernel, iterations=2)
            
            # Find contours
            contours, _ = cv2.findContours(dilated, cv2.RETR_TREE, cv2.CHAIN_APPROX_SIMPLE)
            
            # Get bounding rectangles of all contours
            rectangles = []
            for contour in contours:
                x, y, w, h = cv2.boundingRect(contour)
                area = w * h
                
                # Filter by area (table should have reasonable size)
                if area > 1000:
                    rectangles.append((x, y, w, h))
            
            return rectangles, dilated
        
        except Exception as e:
            logger.error(f"Table border detection failed: {str(e)}")
            return [], np.array([])
    
    @staticmethod
    def detect_grid_lines(image: np.ndarray) -> Dict:
        """Detect horizontal and vertical grid lines"""
        try:
            gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
            
            # Threshold to binary
            _, binary = cv2.threshold(gray, 150, 255, cv2.THRESH_BINARY)
            
            # Detect horizontal lines
            horizontal_kernel = cv2.getStructuringElement(cv2.MORPH_RECT, (25, 1))
            horizontal_lines = cv2.morphologyEx(binary, cv2.MORPH_OPEN, horizontal_kernel, iterations=2)
            
            # Detect vertical lines
            vertical_kernel = cv2.getStructuringElement(cv2.MORPH_RECT, (1, 25))
            vertical_lines = cv2.morphologyEx(binary, cv2.MORPH_OPEN, vertical_kernel, iterations=2)
            
            # Find contours for horizontal and vertical lines
            h_contours, _ = cv2.findContours(horizontal_lines, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
            v_contours, _ = cv2.findContours(vertical_lines, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
            
            # Extract line positions
            horizontal_positions = []
            for contour in h_contours:
                x, y, w, h = cv2.boundingRect(contour)
                if w > 50:  # Minimum line width
                    horizontal_positions.append(y + h // 2)
            
            vertical_positions = []
            for contour in v_contours:
                x, y, w, h = cv2.boundingRect(contour)
                if h > 50:  # Minimum line height
                    vertical_positions.append(x + w // 2)
            
            return {
                "horizontal_lines": sorted(horizontal_positions),
                "vertical_lines": sorted(vertical_positions),
                "horizontal_image": horizontal_lines,
                "vertical_image": vertical_lines
            }
        
        except Exception as e:
            logger.error(f"Grid line detection failed: {str(e)}")
            return {
                "horizontal_lines": [],
                "vertical_lines": [],
                "horizontal_image": np.array([]),
                "vertical_image": np.array([])
            }
    
    @staticmethod
    def extract_cells_from_grid(image: np.ndarray, grid_info: Dict) -> List[Dict]:
        """Extract cell regions based on detected grid"""
        try:
            cells = []
            h_lines = grid_info.get("horizontal_lines", [])
            v_lines = grid_info.get("vertical_lines", [])
            
            if not h_lines or not v_lines:
                return []
            
            # Create cells based on grid intersections
            for i in range(len(h_lines) - 1):
                for j in range(len(v_lines) - 1):
                    y1, y2 = h_lines[i], h_lines[i + 1]
                    x1, x2 = v_lines[j], v_lines[j + 1]
                    
                    cell_image = image[y1:y2, x1:x2]
                    
                    cells.append({
                        "row": i,
                        "col": j,
                        "image": cell_image,
                        "bbox": (x1, y1, x2, y2),
                        "area": (x2 - x1) * (y2 - y1)
                    })
            
            return cells
        
        except Exception as e:
            logger.error(f"Cell extraction failed: {str(e)}")
            return []
    
    @staticmethod
    def detect_table_structure(image: np.ndarray) -> Dict:
        """Detect complete table structure"""
        try:
            grid_info = TableDetector.detect_grid_lines(image)
            cells = TableDetector.extract_cells_from_grid(image, grid_info)
            
            # Calculate rows and columns
            h_lines = grid_info.get("horizontal_lines", [])
            v_lines = grid_info.get("vertical_lines", [])
            
            rows = len(h_lines) - 1
            cols = len(v_lines) - 1
            
            return {
                "rows": rows,
                "cols": cols,
                "horizontal_lines": h_lines,
                "vertical_lines": v_lines,
                "cells": cells,
                "grid_image": grid_info
            }
        
        except Exception as e:
            logger.error(f"Table structure detection failed: {str(e)}")
            return {
                "rows": 0,
                "cols": 0,
                "horizontal_lines": [],
                "vertical_lines": [],
                "cells": []
            }
