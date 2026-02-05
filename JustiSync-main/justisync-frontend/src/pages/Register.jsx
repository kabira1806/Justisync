// src/pages/Register.jsx
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../api/auth"; // <--- Import the API function

export default function Register() {
  const navigate = useNavigate();
  
  const [role, setRole] = useState("client");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(""); // State for error messages
  const [loading, setLoading] = useState(false); // State for loading spinner

  const handleRegister = async (e) => { // <--- Made Async
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // 1. Call the Backend API
      await registerUser(name, email, password, role);
      
      // 2. Alert Success
      alert("Registration Successful! Please Login.");

      // 3. Navigate to the correct dashboard
      if (role === "client") navigate("/client");
      else if (role === "judge") navigate("/judge");
      else if (role === "lawyer") navigate("/lawyer");

    } catch (err) {
      // Show error on screen (e.g., "User already exists")
      setError(err.message || "Registration Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div 
      style={{ 
        background: "linear-gradient(135deg, #E0EAFC 0%, #CFDEF3 100%)",
        minHeight: "100vh",
        display: "flex", 
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
      }}
    >
      <div 
        style={{
          background: "rgba(255, 255, 255, 0.65)",
          backdropFilter: "blur(12px)",
          borderRadius: "20px",
          width: "380px",
          padding: "2.5rem",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.15)"
        }}
      >
        
        {/* Header */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: "1.5rem" }}>
          <h1 style={{ fontSize: "1.5rem", fontWeight: "700", color: "#1f2937", textTransform: "uppercase" }}>Justisync</h1>
          <h2 style={{ fontSize: "1.25rem", fontWeight: "bold", color: "#374151", marginTop: "1rem" }}>REGISTER</h2>
        </div>

        {/* Error Message Display */}
        {error && (
          <div style={{ color: "red", fontSize: "0.85rem", marginBottom: "1rem", textAlign: "center", background: "#fee2e2", padding: "8px", borderRadius: "5px", width: "100%" }}>
            {error}
          </div>
        )}

        <form onSubmit={handleRegister} style={{ width: "100%", display: "flex", flexDirection: "column", gap: "1rem" }}>
          
          <input 
            placeholder="FULL NAME" 
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            style={inputStyle}
          />

          <input 
            type="email"
            placeholder="WORK EMAIL" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={inputStyle}
          />

          <div style={{ position: "relative" }}>
            <select 
              value={role} 
              onChange={(e) => setRole(e.target.value)}
              style={{ ...inputStyle, cursor: "pointer" }}
            >
              <option value="client">Register as Client</option>
              <option value="judge">Register as Judge</option>
              <option value="lawyer">Register as Lawyer</option>
            </select>
          </div>
          
          <input 
            type="password" 
            placeholder="SECURE PASSWORD" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={inputStyle}
          />

          <button 
            type="submit"
            disabled={loading}
            style={{ 
              width: "100%", 
              backgroundColor: loading ? "#93c5fd" : "#3b82f6", 
              color: "white", 
              fontWeight: "bold", 
              padding: "0.8rem 1rem", 
              borderRadius: "50px", 
              border: "none", 
              cursor: loading ? "not-allowed" : "pointer", 
              marginTop: "0.5rem" 
            }}
          >
            {loading ? "CREATING..." : "CREATE ACCOUNT"}
          </button>
        </form>

        <div style={{ marginTop: "1.5rem", textAlign: "center" }}>
          <p style={{ fontSize: "0.875rem", color: "#6b7280" }}>
            Already have an account? <Link to="/" style={{ color: "#3b82f6", textDecoration: "none", fontWeight: "600" }}>Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%", 
  backgroundColor: "rgba(255, 255, 255, 0.8)", 
  border: "1px solid #e5e7eb", 
  padding: "0.8rem 1rem", 
  borderRadius: "0.5rem",
  fontSize: "0.875rem",
  outline: "none",
  color: "#374151",
  boxSizing: "border-box"
};