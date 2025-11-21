from transformers import AutoTokenizer, AutoModelForSequenceClassification
from flask import Flask, request, jsonify
import torch

app = Flask(__name__)

tokenizer = AutoTokenizer.from_pretrained("emilyalsentzer/Bio_ClinicalBERT")
model = AutoModelForSequenceClassification.from_pretrained("./symptom-model")

@app.post("/predict-symptom")
def predict():
    text = request.json["symptoms"]
    inputs = tokenizer(text, return_tensors="pt")
    outputs = model(**inputs)
    pred = torch.argmax(outputs.logits).item()

    classes = ["Flu", "Dengue", "Asthma", "Migraine"]
    return jsonify({"condition": classes[pred]})

app.run(port=5001)
