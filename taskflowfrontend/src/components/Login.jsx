import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      await axios.post("http://localhost:8080/api/user", user);
      setUser({ name: "", email: "", password: "" });
      navigate("/user-list");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-secondary-subtle">
      <div
        className="card shadow-lg border-0 rounded-5 p-4"
        style={{ width: "400px" }}
      >
        <h3 className="text-center text-primary fw-bold mb-2">
          Welcome Back 👋
        </h3>
        <p className="text-center text-muted mb-4">
          Login to continue
        </p>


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

        <div className="mb-4">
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

        <div className="d-flex justify-content-center mb-3">
          <button
            className="btn btn-success rounded-pill px-4"
            onClick={handleSubmit}
          >
            Login
          </button>

        </div>

        {/* Register Section */}
        <div className="text-center">
          <span className="text-muted">Don’t have an account?</span>
          <button
            className="btn btn-link text-primary fw-semibold ms-1 p-0"
            onClick={() => navigate("/register")}
          >
            Register
          </button>
        </div>
      </div>
    </div>
  );
}

export default Login;
