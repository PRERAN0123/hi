from sklearn.ensemble import RandomForestClassifier
from flask import Flask, request
import numpy as np

app = Flask(__name__)
model = RandomForestClassifier().fit(X_train, y_train)

@app.post("/risk")
def risk():
    data = request.json
    inp = np.array([[data["age"], data["bp"], data["sugar"], data["chol"]]])
    pred = model.predict(inp)[0]
    return {"risk": int(pred)}
