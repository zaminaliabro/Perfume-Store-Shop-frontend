import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import Swal from "sweetalert2";
import "./login.css";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false); // ✅ ADD THIS

  // ✅ Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ✅ Login function
  const login = async () => {
    if (!form.email || !form.password) {
      Swal.fire({
        toast: true,
        position: "top-end",
        icon: "warning",
        title: "Please fill all fields",
        timer: 2000,
        showConfirmButton: false,
      });
      return;
    }

    setLoading(true); // 🔄 start loading

    try {
      const res = await axios.post("http://localhost:2000/api/login", form);

      // ✅ Save userId (important for OTP page)
      localStorage.setItem("userId", res.data.userId);

      navigate("/otp", {
        state: { userId: res.data.userId },
      });
    } catch (err) {
      console.error("Login Error:", err);

      Swal.fire({
        icon: "error",
        title: err.response?.data?.message || "Login Failed",
      });
    } finally {
      setLoading(false); // 🔄 stop loading
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Login</h2>

        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          disabled={loading}
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          disabled={loading}
        />

        <button onClick={login} disabled={loading}>
          {loading ? <span className="loader"></span> : "Login"}
        </button>

        <p>
          Don't have an account?
          <Link to="/signup"> Signup</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
