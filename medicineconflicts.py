from sentence_transformers import SentenceTransformer, util
from flask import Flask, request

app = Flask(__name__)
model = SentenceTransformer("pritamdeka/S-BiomedRoBERTa-snli-multinli-stsb")

@app.post("/interaction")
def interaction():
    med1 = request.json["med1"]
    med2 = request.json["med2"]

    emb1 = model.encode(med1)
    emb2 = model.encode(med2)

    sim = util.cos_sim(emb1, emb2).item()
    return {"interaction_score": sim}
