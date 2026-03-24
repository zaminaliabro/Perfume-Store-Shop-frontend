import { useState, useRef } from "react";
import axios from "axios";
import { useNavigate, useLocation, Link } from "react-router-dom";
import Swal from "sweetalert2";
import "./otp.css";

function Otp() {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const inputsRef = useRef([]);

  const navigate = useNavigate();
  const location = useLocation();

  // ✅ Get userId safely (works after refresh too)
  const userId = location.state?.userId || localStorage.getItem("userId");

  // 🔢 Handle input change
  const handleChange = (value, index) => {
    if (!/^[0-9]?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Move forward
    if (value && index < 5) {
      inputsRef.current[index + 1].focus();
    }

    // 🔥 Auto submit when complete
    if (newOtp.join("").length === 6) {
      verifyOtp(newOtp.join(""));
    }
  };

  // ⬅ Backspace support
  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputsRef.current[index - 1].focus();
    }
  };

  // 📋 Paste support
  const handlePaste = (e) => {
    const pasteData = e.clipboardData.getData("text").trim();

    if (!/^\d{6}$/.test(pasteData)) return;

    const newOtp = pasteData.split("");
    setOtp(newOtp);

    inputsRef.current[5].focus();
  };

  // ✅ Verify OTP
  const verifyOtp = async (customOtp) => {
    const finalOtp = customOtp || otp.join("");

    if (finalOtp.length !== 6) {
      Swal.fire("Enter complete OTP");
      return;
    }

    try {
      const res = await axios.post("http://localhost:2000/api/verify-otp", {
        userId,
        otp: finalOtp,
      });

      localStorage.setItem("loggedUser", JSON.stringify(res.data));

      Swal.fire({
        icon: "success",
        title: "Login Successful",
        timer: 2000,
        showConfirmButton: false,
      });

      setTimeout(() => {
        navigate(res.data.role === "admin" ? "/dashboard" : "/store");
      }, 2000);
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: err.response?.data?.message || "Invalid OTP",
      });
    }
  };

  // 🔁 Resend OTP
  const resendOtp = async () => {
    if (!userId) {
      Swal.fire({
        icon: "warning",
        title: "Session expired",
        text: "Please login again",
      });

      navigate("/login");
      return;
    }

    try {
      await axios.post("http://localhost:2000/api/resend-otp", {
        userId,
      });

      // 🔥 SUCCESS ALERT (CENTER BIG)
      Swal.fire({
        icon: "success",
        title: "OTP Sent!",
        text: "A new OTP has been sent to your email",
        confirmButtonColor: "#4a90e2",
      });
    } catch (err) {
      console.error(err);

      Swal.fire({
        icon: "error",
        title: "Failed",
        text: err.response?.data?.message || "Failed to resend OTP",
      });
    }
  };

  return (
    <div className="otp-container">
      <div className="otp-box">
        <h2>Verify OTP</h2>

        {/* 🔢 OTP BOXES */}
        <div className="otp-inputs" onPaste={handlePaste}>
          {otp.map((digit, index) => (
            <input
              key={index}
              type="text"
              maxLength="1"
              value={digit}
              ref={(el) => (inputsRef.current[index] = el)}
              onChange={(e) => handleChange(e.target.value, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
            />
          ))}
        </div>

        <button onClick={() => verifyOtp()}>Verify</button>

        <p onClick={resendOtp} className="resend">
          Resend OTP
        </p>
        <p>
          <Link to="/login">Login</Link>
          <p> if session expired</p>
        </p>
      </div>
    </div>
  );
}

export default Otp;
