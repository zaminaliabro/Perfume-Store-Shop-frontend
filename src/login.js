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

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const login = async () => {
    if (form.email === "" || form.password === "") {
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

    try {
      const res = await axios.post("http://localhost:2000/api/login", form);

      const userId = res.data.userId;

      // 🔥 OTP POPUP
      const { value: otp } = await Swal.fire({
        title: "Enter OTP",
        input: "text",
        inputPlaceholder: "Enter OTP sent to email",
        showCancelButton: true,
      });

      if (!otp) return;

      // ✅ VERIFY OTP
      const verifyRes = await axios.post(
        "http://localhost:2000/api/verify-otp",
        {
          userId,
          otp,
        },
      );

      // ✅ Save user
      localStorage.setItem("loggedUser", JSON.stringify(verifyRes.data));

      Swal.fire({
        icon: "success",
        title: "Login Successful",
        timer: 2000,
        showConfirmButton: false,
      });

      setTimeout(() => {
        if (verifyRes.data.role === "admin") {
          navigate("/dashboard");
        } else {
          navigate("/store");
        }
      }, 2000);
    } catch (err) {
      console.log("FULL ERROR:", err.response);

      Swal.fire({
        icon: "error",
        title: err.response?.data?.message || "Login Failed",
      });
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Login</h2>

        <input name="email" placeholder="Email" onChange={handleChange} />

        <input
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
        />

        <button onClick={login}>Login</button>

        <p>
          Don't have an account?
          <Link to="/signup"> Signup</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
