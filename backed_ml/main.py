from flask import Flask, request, jsonify
from flask_cors import CORS
import pandas as pd
import joblib


from requie_funtion import clean_and_clip, feature_engineer

preprocessor = joblib.load("preprocessing_pipeline.joblib")
model = joblib.load("best_model_LGBMClassifier.joblib")
mlb = joblib.load("MLB.joblib")

app = Flask(__name__)
CORS(app)

@app.route("/api/prediction", methods=['POST'])
def home():
    data = [request.json]
    features = pd.DataFrame(data)
    transform_data = preprocessor.transform(features)
    prediction = model.predict(transform_data)
    prediction = mlb.inverse_transform(prediction)
    prediction = list(prediction) 
    return jsonify({"status":"success", "prediction":prediction}), 201

if __name__ == '__main__':
    app.run(debug=True)