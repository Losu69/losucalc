import os
import json
from typing import Dict, Any
import logging
from datetime import datetime

logger = logging.getLogger(__name__)


class ExportService:
    """Service for exporting extracted financial data"""
    
    @staticmethod
    def export_to_excel(data: Dict[str, Any], output_dir: str) -> str:
        """Export data to Excel format"""
        try:
            import openpyxl
            from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
            
            os.makedirs(output_dir, exist_ok=True)
            
            # Create workbook
            wb = openpyxl.Workbook()
            ws = wb.active
            ws.title = "Financial Data"
            
            # Style definitions
            header_fill = PatternFill(start_color="366092", end_color="366092", fill_type="solid")
            header_font = Font(bold=True, color="FFFFFF")
            border = Border(
                left=Side(style="thin"),
                right=Side(style="thin"),
                top=Side(style="thin"),
                bottom=Side(style="thin")
            )
            
            # Add headers
            headers = ["Row Name"] + list(data.get("years", []))
            for col, header in enumerate(headers, 1):
                cell = ws.cell(row=1, column=col)
                cell.value = header
                cell.fill = header_fill
                cell.font = header_font
                cell.alignment = Alignment(horizontal="center", vertical="center")
                cell.border = border
            
            # Add data rows
            row_num = 2
            for row_name, row_data in data.items():
                if row_name != "years":
                    ws.cell(row=row_num, column=1).value = row_name
                    
                    for col, year in enumerate(data.get("years", []), 2):
                        value = row_data.get(year, "")
                        cell = ws.cell(row=row_num, column=col)
                        cell.value = value
                        cell.alignment = Alignment(horizontal="right")
                        cell.border = border
                    
                    row_num += 1
            
            # Adjust column widths
            ws.column_dimensions["A"].width = 25
            for col in range(2, len(headers) + 1):
                ws.column_dimensions[chr(64 + col)].width = 15
            
            # Save file
            excel_path = os.path.join(output_dir, "export.xlsx")
            wb.save(excel_path)
            
            logger.info(f"Excel export saved: {excel_path}")
            return excel_path
        
        except Exception as e:
            logger.error(f"Excel export failed: {str(e)}")
            raise
    
    @staticmethod
    def export_to_csv(data: Dict[str, Any], output_dir: str) -> str:
        """Export data to CSV format"""
        try:
            import csv
            
            os.makedirs(output_dir, exist_ok=True)
            
            csv_path = os.path.join(output_dir, "export.csv")
            
            with open(csv_path, "w", newline="") as f:
                headers = ["Row Name"] + list(data.get("years", []))
                writer = csv.writer(f)
                writer.writerow(headers)
                
                for row_name, row_data in data.items():
                    if row_name != "years":
                        row_values = [row_name]
                        for year in data.get("years", []):
                            row_values.append(row_data.get(year, ""))
                        writer.writerow(row_values)
            
            logger.info(f"CSV export saved: {csv_path}")
            return csv_path
        
        except Exception as e:
            logger.error(f"CSV export failed: {str(e)}")
            raise
    
    @staticmethod
    def export_to_pdf(data: Dict[str, Any], output_dir: str, include_confidence: bool = False) -> str:
        """Export data to PDF format"""
        try:
            from reportlab.lib.pagesizes import letter, A4
            from reportlab.lib import colors
            from reportlab.platypus import SimpleDocTemplate, Table, TableStyle, Paragraph, Spacer
            from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
            from reportlab.lib.units import inch
            
            os.makedirs(output_dir, exist_ok=True)
            
            pdf_path = os.path.join(output_dir, "export.pdf")
            
            # Create PDF
            doc = SimpleDocTemplate(pdf_path, pagesize=A4)
            story = []
            
            # Add title
            styles = getSampleStyleSheet()
            title_style = ParagraphStyle(
                "CustomTitle",
                parent=styles["Heading1"],
                fontSize=16,
                textColor=colors.HexColor("#366092"),
                spaceAfter=30,
                alignment=1  # Center
            )
            
            title = Paragraph("Financial Data Extraction", title_style)
            story.append(title)
            story.append(Spacer(1, 0.3*inch))
            
            # Create table data
            table_data = [["Row Name"] + list(data.get("years", []))]
            
            for row_name, row_data in data.items():
                if row_name != "years":
                    row_values = [row_name]
                    for year in data.get("years", []):
                        value = row_data.get(year, "")
                        if include_confidence and isinstance(value, dict):
                            row_values.append(f"{value.get('value', '')} ({value.get('confidence', 0):.0%})")
                        else:
                            row_values.append(str(value))
                    table_data.append(row_values)
            
            # Create and style table
            table = Table(table_data)
            table.setStyle(TableStyle([
                ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#366092")),
                ("TEXTCOLOR", (0, 0), (-1, 0), colors.whitesmoke),
                ("ALIGN", (0, 0), (-1, -1), "CENTER"),
                ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
                ("FONTSIZE", (0, 0), (-1, 0), 12),
                ("BOTTOMPADDING", (0, 0), (-1, 0), 12),
                ("BACKGROUND", (0, 1), (-1, -1), colors.beige),
                ("GRID", (0, 0), (-1, -1), 1, colors.black),
                ("FONTNAME", (0, 1), (-1, -1), "Helvetica"),
                ("FONTSIZE", (0, 1), (-1, -1), 10),
                ("ROWBACKGROUNDS", (0, 1), (-1, -1), [colors.white, colors.HexColor("#f0f0f0")]),
            ]))
            
            story.append(table)
            
            # Add metadata
            story.append(Spacer(1, 0.5*inch))
            metadata = f"<font size=8>Generated on {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}</font>"
            story.append(Paragraph(metadata, styles["Normal"]))
            
            # Build PDF
            doc.build(story)
            
            logger.info(f"PDF export saved: {pdf_path}")
            return pdf_path
        
        except Exception as e:
            logger.error(f"PDF export failed: {str(e)}")
            raise
    
    @staticmethod
    def export_to_png(data: Dict[str, Any], output_dir: str) -> str:
        """Export data as PNG image"""
        try:
            from PIL import Image, ImageDraw, ImageFont
            
            os.makedirs(output_dir, exist_ok=True)
            
            # Image dimensions
            width = 1200
            height = 100 + len(data.get("years", [])) * 50  # Rough estimate
            
            # Create image
            img = Image.new("RGB", (width, height), color="white")
            draw = ImageDraw.Draw(img)
            
            # Try to use a better font, fall back to default
            try:
                font = ImageFont.truetype("arial.ttf", 12)
                header_font = ImageFont.truetype("arial.ttf", 14)
            except:
                font = ImageFont.load_default()
                header_font = font
            
            # Draw title
            title = "Financial Data Extraction"
            draw.text((50, 20), title, fill="black", font=header_font)
            
            # Draw headers
            y = 60
            x_positions = [50, 250, 450, 650, 850]
            headers = ["Row Name"] + list(data.get("years", []))
            for i, header in enumerate(headers[:len(x_positions)]):
                draw.text((x_positions[i], y), str(header), fill="black", font=header_font)
            
            # Draw data
            y += 30
            for row_name, row_data in data.items():
                if row_name != "years":
                    draw.text((50, y), str(row_name)[:20], fill="black", font=font)
                    
                    for i, year in enumerate(data.get("years", [])[:4]):
                        value = row_data.get(year, "")
                        draw.text((x_positions[i+1], y), str(value), fill="black", font=font)
                    
                    y += 30
            
            # Save image
            png_path = os.path.join(output_dir, "export.png")
            img.save(png_path)
            
            logger.info(f"PNG export saved: {png_path}")
            return png_path
        
        except Exception as e:
            logger.error(f"PNG export failed: {str(e)}")
            raise
