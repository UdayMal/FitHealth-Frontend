import React, { useState } from "react";
import { updateHealthProfile } from "../services/api";
import Layout from "../components/Layout";

const FormPage = () => {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [activity, setActivity] = useState("");
  const [goal, setGoal] = useState("");
  const [diet, setDiet] = useState("");
  const [condition, setCondition] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const healthData = {
      height,
      weight,
      activityLevel: activity,
      fitnessGoal: goal,
      dietaryPreference: diet,
      medicalCondition: condition,
    };

    try {
      const token = localStorage.getItem("token");
      const res = await updateHealthProfile(healthData, token);
      const data = await res.json();

      if (res.ok) {
        alert("Health data saved successfully!");
      } else {
        alert(data.message);
      }
    } catch (error) {
      alert("Something went wrong!");
    }
  };

  return (
    <div className="page-container">
      <h1>Fill Your Details</h1>
      <form className="form" onSubmit={handleSubmit}>
        <input type="number" placeholder="Height (cm)" value={height} onChange={(e) => setHeight(e.target.value)} required />
        <input type="number" placeholder="Weight (kg)" value={weight} onChange={(e) => setWeight(e.target.value)} required />

        <select value={activity} onChange={(e) => setActivity(e.target.value)} required>
          <option value="">Activity Level</option>
          <option value="sedentary">Sedentary</option>
          <option value="light">Light</option>
          <option value="moderate">Moderate</option>
          <option value="active">Active</option>
        </select>

        <select value={goal} onChange={(e) => setGoal(e.target.value)} required>
          <option value="">Fitness Goal</option>
          <option value="lose">Lose Weight</option>
          <option value="gain">Gain Muscle</option>
          <option value="maintain">Maintain Fitness</option>
        </select>

        <select value={diet} onChange={(e) => setDiet(e.target.value)} required>
          <option value="">Dietary Preference</option>
          <option value="vegetarian">Vegetarian</option>
          <option value="vegan">Vegan</option>
          <option value="non-veg">Non-Vegetarian</option>
          <option value="keto">Keto</option>
          <option value="paleo">Paleo</option>
        </select>

        <input type="text" placeholder="Medical Condition (if any)" value={condition} onChange={(e) => setCondition(e.target.value)} />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default FormPage;
