import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (user.password !== user.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      await axios.post("http://localhost:8080/api/register", {
        name: user.name,
        email: user.email,
        password: user.password,
      });

      setUser({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
      });

      navigate("/login");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-secondary-subtle">
      <div
        className="card shadow-lg border-0 rounded-5 p-4"
        style={{ width: "420px" }}
      >
        <h3 className="text-center text-primary fw-bold mb-2">
          Create Account ✨
        </h3>
        <p className="text-center text-muted mb-4">
          Register to get started
        </p>

        <div className="mb-3">
          <label className="form-label">User Name</label>
          <input
            type="text"
            className="form-control rounded-pill"
            name="name"
            placeholder="Enter name"
            value={user.name}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            className="form-control rounded-pill"
            name="email"
            placeholder="Enter email"
            value={user.email}
            onChange={handleChange}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Password</label>
          <input
            type="password"
            className="form-control rounded-pill"
            name="password"
            placeholder="Enter password"
            value={user.password}
            onChange={handleChange}
          />
        </div>

        <div className="mb-4">
          <label className="form-label">Confirm Password</label>
          <input
            type="password"
            className="form-control rounded-pill"
            name="confirmPassword"
            placeholder="Confirm password"
            value={user.confirmPassword}
            onChange={handleChange}
          />
        </div>

        <div className="d-flex justify-content-between mb-3">
          <button
            className="btn btn-success rounded-pill px-4"
            onClick={handleSubmit}
          >
            Register
          </button>

          <button
            className="btn btn-outline-secondary rounded-pill px-4"
            onClick={() => navigate("/")}
          >
            Cancel
          </button>
        </div>

        <div className="text-center">
          <span className="text-muted">Already have an account?</span>
          <button
            className="btn btn-link text-primary fw-semibold ms-1 p-0"
            onClick={() => navigate("/")}
          >
            Login
          </button>
        </div>
      </div>
    </div>
  );
}

export default Register;
