from flask import Flask, request, jsonify
import joblib
import numpy as np

# Load the trained model and scaler
model = joblib.load(r'C:\Users\Administrator\heart-disease-app\heart_disease_model.pkl')
scaler = joblib.load(r'C:\Users\Administrator\heart-disease-app\heart_disease_scaler.pkl')

app = Flask(__name__)

# Define a route for predictions
@app.route('/predict', methods=['POST'])
def predict():
    # Get data from POST request
    data = request.get_json()

    # Extract features from the input data
    features = np.array([[ 
        data['Age'], data['Gender'], data['Blood Pressure'], data['Cholesterol Level'],
        data['Exercise Habits'], data['Smoking'], data['Family Heart Disease'], 
        data['Diabetes'], data['BMI'], data['High Blood Pressure'],
        data['High LDL Cholesterol'], data['Alcohol Consumption'], data['Stress Level'], 
        data['Sleep Hours'], data['Sugar Consumption'], data['Triglyceride Level'],
        data['Fasting Blood Sugar'], data['CRP Level'], data['Homocysteine Level']
    ]])

    # Scale the features
    scaled_features = scaler.transform(features)

    # Predict using the trained model
    prediction = model.predict(scaled_features)

    # Return the prediction as JSON
    return jsonify({'prediction': 'Yes' if prediction[0] == 1 else 'No'})

if __name__ == '__main__':
    app.run(debug=True)
