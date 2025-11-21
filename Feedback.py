from transformers import AutoTokenizer, AutoModelForSequenceClassification
from flask import Flask, request
import torch

app = Flask(__name__)

tokenizer = AutoTokenizer.from_pretrained("nlptown/bert-base-multilingual-uncased-sentiment")
model = AutoModelForSequenceClassification.from_pretrained("nlptown/bert-base-multilingual-uncased-sentiment")

@app.post("/feedback")
def feedback():
    text = request.json["text"]
    inputs = tokenizer(text, return_tensors="pt")
    outputs = model(**inputs)
    pred = torch.argmax(outputs.logits).item() + 1
    return {"rating": pred}
