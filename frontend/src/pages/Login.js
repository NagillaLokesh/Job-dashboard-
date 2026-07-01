import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [loading, setLoading] =
    useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const res = await axios.post(
        "http://localhost:5001/api/auth/login",
        formData
      );

      console.log(
        "Login Response:",
        res.data
      );

      localStorage.setItem(
        "token",
        res.data.token
      );

      localStorage.setItem(
        "role",
        res.data.role
      );

      localStorage.setItem(
        "name",
        res.data.name
      );

      alert(
        "Login Successful"
      );

      if (
        res.data.role ===
        "employer"
      ) {
        navigate("/employer");
      } else {
        navigate("/candidate");
      }

    } catch (error) {
      console.log(
        "Login Error:",
        error.response?.data
      );

      alert(
        error.response?.data?.msg ||
        "Login Failed"
      );
    }

    setLoading(false);
  };

  return (
    <div className="dashboard">
      <h1>Login</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <br />
        <br />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
        />

        <br />
        <br />

        <button
          type="submit"
          className="btn"
          disabled={loading}
        >
          {loading
            ? "Logging In..."
            : "Login"}
        </button>
      </form>
    </div>
  );
}

export default Login;