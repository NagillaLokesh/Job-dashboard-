import { useState } from "react";
import axios from "axios";

function Register() {
  const [formData, setFormData] =
    useState({
      name: "",
      email: "",
      password: "",
      role: "candidate"
    });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://localhost:5001/api/auth/register",
        formData
      );

      alert(
        "Registration Successful"
      );
    } catch (error) {
      alert(
        "Registration Failed"
      );
    }
  };

  return (
    <div className="dashboard">
      <h1>Register</h1>

      <form
        onSubmit={
          handleSubmit
        }
      >
        <input
          type="text"
          name="name"
          placeholder="Name"
          onChange={
            handleChange
          }
        />

        <br />
        <br />

        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={
            handleChange
          }
        />

        <br />
        <br />

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={
            handleChange
          }
        />

        <br />
        <br />

        <select
          name="role"
          onChange={
            handleChange
          }
        >
          <option value="candidate">
            Candidate
          </option>

          <option value="employer">
            Employer
          </option>
        </select>

        <br />
        <br />

        <button
          className="btn"
        >
          Register
        </button>
      </form>
    </div>
  );
}

export default Register;