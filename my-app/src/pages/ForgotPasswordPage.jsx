import React, { useState } from "react";
import { forgotPassword } from "../api/Users/userApi.js"; 

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState(null);
  const [message, setMessage] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setMessage(null);

    try {
      await forgotPassword(email);
      
      setMessage(
        "If an account with that email exists, we've sent instructions to reset your password."
      );
      setEmail(""); 
    } catch (err) {

      setError("An unexpected error occurred. Please try again.");
      console.error(err);
    }
  };

  return (
    <div>
      <h1>Forgot Password</h1>
      <p>Enter your email address to receive password reset instructions.</p>
      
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

        {error && <p style={{ color: "red" }}>{error}</p>}
        {message && <p style={{ color: "green" }}>{message}</p>}

        <button type="submit">Send Reset Link</button>
      </form>
      
      <p>
        <a href="/login">Back to Login</a>
      </p>
    </div>
  );
};

export default ForgotPasswordPage;