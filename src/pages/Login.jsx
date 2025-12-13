import React, { useState } from "react";
import { loginUser } from "../services/api";
import { Link, useNavigate } from "react-router-dom";
import "./Auth.css";

const Login = () => {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async (e) => {
      e.preventDefault();
      const loginData = { email, password };

      try {
        const res = await loginUser(loginData);
        const data = await res.json();

        if (res.ok) {
          localStorage.setItem("token", data.token); // store JWT
          alert("Login Successful!");
          navigate("/formpage"); // redirect
        } else {
          alert(data.message);
        }
      } catch (error) {
        alert("Something went wrong!");
      }
    };

  return (
    <div className="auth-container">
      <h2>Login</h2>
      <form className="auth-form" onSubmit={handleLogin}>
        <input type="email" placeholder="Email" required value={email}
          onChange={(e) => setEmail(e.target.value)} />

        <input type="password" placeholder="Password" required value={password}
          onChange={(e) => setPassword(e.target.value)} />
        
        <button type="submit">Login</button>
      </form>
      <p>Don't have an account? <Link to="/signup">Sign up</Link></p>
    </div>
  );
};

export default Login;
