import React, { useState } from "react";
import { registerUser } from "../api/Users/userApi.js"; 

const genderOptions = [
  { value: 0, label: "Male" },
  { value: 1, label: "Female" },
  { value: 2, label: "Other" },
];

const sectorOptions = [
  { value: 0, label: "Religious" },
  { value: 1, label: "Haredi" },
  { value: 2, label: "Secular" },
  { value: 3, label: "Traditional" },
];

const SignupPage = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    bornDate: "",
    gender: 0, //  MALE
    sector: 0, //  RELIGIOUS
    city: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "gender" || name === "sector" ? parseInt(value) : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    try {
      const userData = {
        ...formData,
        role: 1, 
      };

      await registerUser(userData);
      setSuccess(true);
      window.location.href = "/login"; 
    } catch (err) {
      setError("Registration failed. Please check your data and try again.");
      console.error(err);
    }
  };

  if (success) {
    return (
      <div>
        <h1>Registration Successful!</h1>
        <p>You can now <a href="/login">log in</a>.</p>
      </div>
    );
  }

  return (
    <div>
      <h1>Register New User</h1>
      <form onSubmit={handleSubmit}>
        {/* Email and Password */}
        <div>
          <label>Email:</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Password:</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>

        {/* First Name and Last Name */}
        <div>
          <label>First Name:</label>
          <input
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Last Name:</label>
          <input
            type="text"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            required
          />
        </div>

        {/* Born Date */}
        <div>
          <label>Date of Birth:</label>
          <input
            type="date"
            name="bornDate"
            value={formData.bornDate}
            onChange={handleChange}
            required
          />
        </div>

        {/* Gender */}
        <div>
          <label>Gender:</label>
          <select name="gender" value={formData.gender} onChange={handleChange} required>
            {genderOptions.map(option => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
        </div>

        {/* Sector */}
        <div>
          <label>Sector:</label>
          <select name="sector" value={formData.sector} onChange={handleChange} required>
            {sectorOptions.map(option => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
        </div>

        {/* City */}
        <div>
          <label>City:</label>
          <input
            type="text"
            name="city"
            value={formData.city}
            onChange={handleChange}
            required
          />
        </div>

        {error && <p style={{ color: "red" }}>{error}</p>}

        <button type="submit">Register</button>
      </form>
    </div>
  );
};

export default SignupPage;