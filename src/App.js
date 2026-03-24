import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./login";
import Signup from "./Signup";
import Dashboard from "./Dashboard";
import Store from "./Store";
import Profile from "./profile";
import Otp from "./otp";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route path="/otp" element={<Otp />} />
        <Route path="/signup" element={<Signup />} />

        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/store" element={<Store />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/store" element={<Store />} />
        <Route path="/" element={<Login />} />

        <Route path="/profile" element={<Profile />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
