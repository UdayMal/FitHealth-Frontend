// import React from "react";
// import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
// import Signup from "./pages/Signup";
// import Login from "./pages/Login";
// import "./App.css";

// const Home = () => {
//   return (
//     <div className="App">
//       {/* Background Video */}
//       <video autoPlay loop muted className="background-video">
//         <source src="./fitness-man.mp4" type="video/mp4" />
//         Your browser does not support the video tag.
//       </video>

//       {/* Overlay */}
//       <div className="overlay">
//         {/* Navbar */}
//         <nav className="navbar">
//           <div className="logo">FitHealth</div>
//           <ul className="nav-links">
//             <li><a href="#about">About Us</a></li>
//             <li><a href="#features">Unique Features</a></li>
//             <li><a href="#form">Fill Form</a></li>
//             <li><a href="#contact">Contact Us</a></li>
//           </ul>

//           <div className="nav-buttons">
//           <Link to="/login" className="btn-login">Login</Link>
//           <Link to="/signup" className="btn-signup">Signup</Link>
//         </div>
//         </nav>

//         {/* Hero Section */}
//         <section className="hero">
//           <h1>Welcome to FitHealth</h1>
//           <p>Your personalized fitness & diet planner with AI-powered recommendations.</p>
//           <a href="#form" className="cta-button">Get Started</a>
//         </section>
//       </div>

//       {/* About Section */}
//       <section id="about" className="section">
//         <h2>About Us</h2>
//         <p>
//           At FitHealth, we combine science and technology to give you a personalized
//           fitness and diet journey. Track your progress, learn exercises with demos, 
//           and get AI-powered recommendations tailored just for you.
//         </p>
//       </section>

//       {/* Features Section */}
//       <section id="features" className="section">
//         <h2>Unique Features</h2>
//         <ul>
//           <li>AI-powered diet and workout recommendations</li>
//           <li>Video demonstrations of exercises</li>
//           <li>Progress tracking dashboard</li>
//           <li>Personalized goal setting</li>
//         </ul>
//       </section>

//       {/* Form Section */}
//       <section id="form" className="section">
//         <h2>Get Started</h2>
//         <form className="form">
//           <input type="number" placeholder="Height (cm)" required />
//           <input type="number" placeholder="Weight (kg)" required />

//           {/* Dropdown for Activity Level */}
//           <select required>
//             <option value="">Select Activity Level</option>
//             <option value="sedentary">Sedentary</option>
//             <option value="light">Light</option>
//             <option value="moderate">Moderate</option>
//             <option value="active">Active</option>
//           </select>

//         {/* Dropdown for Fitness Goal */}
//           <select required>
//             <option value="">Select Fitness Goal</option>
//             <option value="lose">Lose Weight</option>
//             <option value="gain">Gain Muscle</option>
//             <option value="maintain">Maintain Fitness</option>
//           </select>

//     {/* Dropdown for Dietary Preferences */}
//         <select required>
//           <option value="">Select Dietary Preference</option>
//           <option value="vegetarian">Vegetarian</option>
//           <option value="vegan">Vegan</option>
//           <option value="non-veg">Non-Vegetarian</option>
//           <option value="keto">Keto</option>
//           <option value="paleo">Paleo</option>
//         </select>
//           <input type="text" placeholder="Medical Condition (If any)" required />
//           <button type="submit">Submit</button>
//         </form>
//       </section>

//       {/* Contact Section */}
//       <section id="contact" className="section">
//         <h2>Contact Us</h2>
//         <p>Email: support@fithealth.com</p>
//         <p>Phone: +91 98765-43210</p>
//       </section>

//       <footer className="footer">
//         <p>© 2025 FitHealth. All rights reserved.</p>
//       </footer>
//     </div>

//   );
// };

// const App = () => {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/login" element={<Login />} />
//         <Route path="/signup" element={<Signup />} />
//       </Routes>
//     </Router>
//   );
// };

// export default App;

import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import About from "./pages/About";
import Features from "./pages/Features";
import FormPage from "./pages/FormPage";
import Contact from "./pages/Contact";
import Home from "./pages/Home";   
import Layout from "./components/Layout";

import "./App.css";


const App = () => {
  return (
    <Router>
      <Routes>
        {/* GLOBAL LAYOUT (Navbar + BG Video + Overlay) */}
        <Route element={<Layout />}>

          {/* Pages that use the layout */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/features" element={<Features />} />
          <Route path="/formpage" element={<FormPage />} />
          <Route path="/contact" element={<Contact />} />

        </Route>

        {/* Pages WITHOUT layout */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </Router>
  );
};

export default App;
