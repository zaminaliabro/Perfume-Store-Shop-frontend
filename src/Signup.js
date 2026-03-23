import { useState } from "react";
import "./signup.css";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import Swal from "sweetalert2";

function Signup() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const signup = async () => {

    if (name === "" || email === "" || password === "") {

      Swal.fire({
        toast: true,
        position: "top-end",
        icon: "warning",
        title: "Please fill all fields",
        showConfirmButton: false,
        timer: 2000,
      });

      return;
    }

    try {

      await axios.post(
        "http://localhost:2000/api/signup",
        {
          email,
          password,
          name,
        }
      );

      // ✅ SUCCESS POPUP
      Swal.fire({
        toast: true,
        position: "top-end",
        icon: "success",
        title: "Signup Successful",
        showConfirmButton: false,
        timer: 2000,
      });

      setTimeout(() => {
        navigate("/");
      }, 2000);

    } catch (err) {

      Swal.fire({
        toast: true,
        position: "top-end",
        icon: "error",
        title: "Signup Failed",
        showConfirmButton: false,
        timer: 2000,
      });

    }

  };

  return (
    <div className="signup-page">

      <div className="signup-form">

        <h2>Admin Signup</h2>

        <input
          placeholder="Name"
          onChange={(e) => setName(e.target.value)}
        />

        <input
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={signup}>Signup</button>

        <p>
          Already have an account?
          <Link to="/"> Login</Link>
        </p>

      </div>

    </div>
  );
}

export default Signup;