import { useContext } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./assets/component/home.jsx";
import Login from "./assets/component/login.jsx";
import Signup from "./assets/component/signup.jsx";
import Dashboard from "./assets/component/dashboard.jsx";
import { Create } from "./assets/context/context.jsx";

export default function App() {
  const { user } = useContext(Create);

  return (
    <Routes>
            <Route path="/" element={<Home />} />

      <Route path="/home" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/dashboard" element={user ? <Dashboard /> : <Navigate to="/login" replace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};
