import React, { useState } from "react";
import "../styles/Landing.css";

const Landing = () => {
  const [isRegister, setIsRegister] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState("Employee"); // Default role

  const handleAuth = async () => {
    const endpoint = isRegister ? "register.php" : "login.php";
    const payload = isRegister 
      ? { name, username, password, role } 
      : { username, password };

    try {
      const res = await fetch(`http://localhost/timelogger/api/${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (data.status === "success") {
        if (isRegister) {
          alert("Registration successful! Please login.");
          setIsRegister(false);
        } else {
          localStorage.setItem("user", JSON.stringify(data.user));
          alert("Login successful!");
          window.location.href = "/dashboard";
        }
      } else {
        alert(data.message);
      }
    } catch (error) {
      alert("Error connecting to server");
    }
  };

  return (
    <div className="landing-container">
      <div className="login-card">
        <h1>TimeLogger</h1>
        <p className="subtitle">{isRegister ? "Create an account" : "Sign in to continue"}</p>

        {isRegister && (
          <>
            <input type="text" placeholder="Full Name" onChange={(e) => setName(e.target.value)} />
            <select className="role-select" onChange={(e) => setRole(e.target.value)}>
              <option value="Employee">Employee</option>
              <option value="Admin">Admin</option>
            </select>
          </>
        )}

        <input type="text" placeholder="Username" onChange={(e) => setUsername(e.target.value)} />
        <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />

        <button onClick={handleAuth}>{isRegister ? "Register" : "Login"}</button>

        <p className="toggle-text">
          {isRegister ? "Already have an account?" : "Don't have an account?"} 
          <span onClick={() => setIsRegister(!isRegister)}>
            {isRegister ? " Login here" : " Register here"}
          </span>
        </p>
      </div>
    </div>
  );
};

export default Landing;