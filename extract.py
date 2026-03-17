import sys
import subprocess

def install(package):
    subprocess.check_call([sys.executable, "-m", "pip", "install", package])

try:
    from pptx import Presentation
except ImportError:
    install('python-pptx')
    from pptx import Presentation

try:
    import PyPDF2
except ImportError:
    install('PyPDF2')
    import PyPDF2

pdf_text = ""
try:
    with open("Formato Plan de trabajo (1).pdf", "rb") as f:
        reader = PyPDF2.PdfReader(f)
        for page in reader.pages:
            if page.extract_text():
                pdf_text += page.extract_text() + "\n"
except Exception as e:
    pdf_text = f"Error reading PDF: {e}"

pptx_text = ""
try:
    prs = Presentation("Sesion1_AdultoMayor_Usaquen_v2.pptx")
    for slide in prs.slides:
        for shape in slide.shapes:
            if hasattr(shape, "text"):
                pptx_text += shape.text + "\n"
except Exception as e:
    pptx_text = f"Error reading PPTX: {e}"

with open("extracted_content.txt", "w", encoding="utf-8") as f:
    f.write("--- PDF CONTENT ---\n")
    f.write(pdf_text)
    f.write("\n--- PPTX CONTENT ---\n")
    f.write(pptx_text)

print("Extraction complete.")
