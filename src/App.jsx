import React from "react";
import { useState } from "react";



const App = () => {
  const [weight, setweight] = useState("");
  const [height, setheight] = useState("");
  const [bmiValue, setBmiValue] = useState(null);

  const bmi = ()=>{
    if(!weight || !height){
      alert("Please enter both weight and height");
      return;
    }
    
    const heightt =height
    const weightt =weight
    const  bmi= weightt/((heightt/100)**2)
    console.log(bmi);
    setBmiValue(bmi);
  }

  const getCategory = () => {
  if (bmiValue < 18.5) return "Underweight";
  if (bmiValue < 25) return "Normal";
  if (bmiValue  < 30) return "Overweight";
  return "Obese";
}

const handleReset = ()=> {
  setweight("");
  setheight("");
  setBmiValue(null);
}
  return (
    <div>
      <h1>BMI Calculator</h1>
      <input
        type="number"
        placeholder="Enter your weight in kg"
        value={weight}
        onChange={(e) => {
          setweight(e.target.value);
        }}
      />
      <input
        type="number"
        placeholder="Enter your height in cm"
        value={height}
        onChange={(e) => {
          setheight(e.target.value);
        }}
      />
      <button onClick={bmi}>Calculate BMI</button>
      {bmiValue !== null && 
        <>
          <h2>Your BMI is: {bmiValue.toFixed(2)}  </h2>
          <h3>You are: {getCategory()}</h3>
        </>
      }
      <button onClick={handleReset}>reset</button>
    </div>
  );
};

export default App;
