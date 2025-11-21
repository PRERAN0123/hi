from transformers import TrOCRProcessor, VisionEncoderDecoderModel
from PIL import Image
from flask import Flask, request

app = Flask(__name__)

processor = TrOCRProcessor.from_pretrained("microsoft/trocr-large-handwritten")
model = VisionEncoderDecoderModel.from_pretrained("microsoft/trocr-large-handwritten")

@app.post("/ocr-prescription")
def ocr():
    img = Image.open(request.files["image"].stream)
    pixel_values = processor(images=img, return_tensors="pt").pixel_values
    ids = model.generate(pixel_values)
    text = processor.batch_decode(ids, skip_special_tokens=True)[0]
    return {"text": text}
