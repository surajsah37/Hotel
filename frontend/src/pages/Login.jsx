import { useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const { data } = await API.post("/auth/login", {
        email,
        password
      });

      localStorage.setItem("userToken", data.token);
      navigate("/");
    } catch {
      alert("Invalid email or password");
    }
  };

  return (
    <>
      <Navbar />
      <div className="max-w-md mx-auto mt-10 p-6 border rounded">
        <h2 className="text-xl font-bold mb-4">Login</h2>

        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <input
            placeholder="Email"
            onChange={(e) => setEmail(e.target.value)}
            className="border p-2 rounded"
          />

          <input
            type="password"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
            className="border p-2 rounded"
          />

          <button className="bg-blue-600 text-white py-2 rounded">
            Login
          </button>
        </form>
      </div>
    </>
  );
};

export default Login;
