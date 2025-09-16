import React, { useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [input, setInput] = useState({
    Age: '',
    Gender: '',
    'Blood Pressure': '',
    'Cholesterol Level': '',
    'Exercise Habits': '',
    Smoking: '',
    'Family Heart Disease': '',
    Diabetes: '',
    BMI: '',
    'High Blood Pressure': '',
    'High LDL Cholesterol': '',
    'Alcohol Consumption': '',
    'Stress Level': '',
    'Sleep Hours': '',
    'Sugar Consumption': '',
    'Triglyceride Level': '',
    'Fasting Blood Sugar': '',
    'CRP Level': '',
    'Homocysteine Level': ''
  });
  const [prediction, setPrediction] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setInput({
      ...input,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post('http://127.0.0.1:5000/predict', input);
      setPrediction(response.data.prediction);
    } catch (error) {
      console.error('Error making prediction:', error);
    }
  };

  return (
    <div className="App">
      <h1>Heart Disease Prediction</h1>
      <form onSubmit={handleSubmit}>
        {/* Render input fields for all required features */}
        {Object.keys(input).map((key) => (
          <div key={key}>
            <label>{key}: </label>
            <input
              type="text"
              name={key}
              value={input[key]}
              onChange={handleChange}
              required
            />
          </div>
        ))}
        <button type="submit">Submit</button>
      </form>
      {prediction && (
        <div>
          <h2>Prediction: {prediction}</h2>
        </div>
      )}
    </div>
  );
}

export default App;
