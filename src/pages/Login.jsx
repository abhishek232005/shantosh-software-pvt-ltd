import React, { useState } from "react";
import API from "../services/api";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

 function Login() {
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [loading, setLoading] = useState(false);
const navigate = useNavigate()

const handleLogin = async (e) => {
e.preventDefault();
setLoading(true);


try {
  const res = await API.post("/login", { email, password });

  // Save Token
  localStorage.setItem("token", res.data.token);

  toast.success(res.data?.success)
  navigate("/dashboard")
} catch (err) {
  alert("Invalid Credentials!");
  console.log(err);
}
setLoading(false);

};

return ( <div className="flex justify-center items-center h-screen bg-gray-100"> <form
     onSubmit={handleLogin}
     className="bg-white shadow-xl p-8 rounded-xl w-full max-w-md"
   > <h2 className="text-2xl font-bold text-center mb-6 text-blue-600">
Admin Login </h2>


    <label className="block mb-2 text-gray-700">Email</label>
    <input
      type="email"
      className="w-full p-3 border rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
      placeholder="Enter email"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
    />

    <label className="block mb-2 text-gray-700">Password</label>
    <input
      type="password"
      className="w-full p-3 border rounded-lg mb-6 focus:outline-none focus:ring-2 focus:ring-blue-400"
      placeholder="Enter password"
      value={password}
      onChange={(e) => setPassword(e.target.value)}
    />

    <button
      type="submit"
      className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition"
      disabled={loading}
    >
      {loading ? "Logging in..." : "Login"}
    </button>
  </form>
</div>


);
}


export default Login