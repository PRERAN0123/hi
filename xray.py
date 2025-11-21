from transformers import ViTForImageClassification, ViTImageProcessor
from flask import Flask, request
from PIL import Image
import torch

app = Flask(__name__)

processor = ViTImageProcessor.from_pretrained("google/vit-base-patch16-224")
model = ViTForImageClassification.from_pretrained("./xray-model")

@app.post("/xray")
def xray_detect():
    file = request.files["image"]
    img = Image.open(file.stream)

    inputs = processor(images=img, return_tensors="pt")
    outputs = model(**inputs)

    pred = torch.argmax(outputs.logits).item()
    return {"prediction": model.config.id2label[pred]}
