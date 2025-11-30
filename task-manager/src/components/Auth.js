import React, { useState } from "react";
import axios from "axios";
import "./Auth.css";

function Auth({ setUser }) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password) return alert("Enter email and password");

    try {
      if (isLogin) {
        // Login API call
        const response = await axios.post("http://localhost:8080/api/auth/login", {
          email,
          password,
        });

        if (response.data) {
          // response.data contains full user object: {id, email, password}
          setUser({ id: response.data.id, email: response.data.email });
        } else {
          alert("Invalid credentials");
        }
      } else {
        // Signup API call
        const response = await axios.post("http://localhost:8080/api/auth/signup", {
          email,
          password,
        });

        if (response.data) {
          alert("Signup successful! Please login.");
          setIsLogin(true);
        } else {
          alert("User already exists");
        }
      }
    } catch (error) {
      console.error(error);
      alert("Server error, try again");
    }

    setEmail("");
    setPassword("");
  };

  return (
    <div className="auth-container">
      <h2>{isLogin ? "Login" : "Sign Up"}</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">{isLogin ? "Login" : "Sign Up"}</button>
      </form>
      <p onClick={() => setIsLogin(!isLogin)} style={{ cursor: "pointer" }}>
        {isLogin
          ? "Don't have an account? Sign Up"
          : "Already have an account? Login"}
      </p>
    </div>
  );
}

export default Auth;
