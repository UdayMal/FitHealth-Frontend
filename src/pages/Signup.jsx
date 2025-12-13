import React, { useState } from "react";
import { registerUser } from "../services/api";
import { Link, useNavigate } from "react-router-dom";
import "./Auth.css";

const Signup = () => {
  const navigate = useNavigate();

  // ⭐ Add States Here
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");

  // ⭐ Add Submit Handler
  const handleSignup = async (e) => {
    e.preventDefault();

    const userData = { name, email, password, phone, age, gender };

    try {
      const res = await registerUser(userData);
      const data = await res.json();

      if (res.ok) {
        // Save email for OTP
        localStorage.setItem("email", email);

        alert("Signup successful! Please verify OTP.");
        navigate("/otp"); // If OTP page exists
      } else {
        alert(data.message);
      }
    } catch (error) {
      alert("Something went wrong!");
    }
  };

  return (
    <div className="auth-container">
      <h2>Sign Up</h2>

      <form className="auth-form" onSubmit={handleSignup}>
        <input type="text" placeholder="Full Name" required value={name} onChange={(e) => setName(e.target.value)}/>

        <input type="email" placeholder="Email" required value={email} 
        onChange={(e) => setEmail(e.target.value)}/>

        <input type="password" placeholder="Password" required 
          value={password}
          onChange={(e) => setPassword(e.target.value)} />

        <input type="tel" placeholder="Phone Number" required  value={phone}
          onChange={(e) => setPhone(e.target.value)} />
        
        <input type="number" placeholder="Age" required value={age} onChange={(e) => setAge(e.target.value)} />

        <select required value={gender}
          onChange={(e) => setGender(e.target.value)}>
          <option value="">Select Gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </select>

        <button type="submit">Sign Up</button>
      </form>
      
      <p>Already have an account? <Link to="/login">Login</Link></p>
    </div>
  );
};

export default Signup;
