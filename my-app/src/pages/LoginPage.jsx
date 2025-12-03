import React, { useState } from "react";
import { login } from "../api/auth/authApi.js"; 

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      await login(email, password);
      alert("Login successful!");
      window.location.href = "/"; 
    } catch (err) {
      setError("Email or password is incorrect");
    }
  };

  return (
    <div>
      <h1>Login</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Email:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Password:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {error && <p style={{ color: "red" }}>{error}</p>}

        <button type="submit">Login</button>
      </form>

      <div style={{ marginTop: '15px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <a href="/forgot-password" style={{ fontSize: '0.9em' }}>
          Forgot Password?
        </a>
        <a href="/signup" style={{ fontSize: '0.9em' }}>
          Need an account? Register here.
        </a>
      </div>
    </div>
  );
};

export default LoginPage;