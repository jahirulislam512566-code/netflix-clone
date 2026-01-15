import React, { useState } from "react";
import logo from "../../assets/logo.png";
import { signup, login } from "../../Firebase";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Login = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [signState, setSignState] = useState("Sign In");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (signState === "Sign Up") {
        if (!name) {
          toast.error("Please enter your name");
          return;
        }
        if (password.length < 6) {
          toast.error("Password must be at least 6 characters");
          return;
        }

        await signup(name, email, password);
        toast.success("Account created successfully 🎉");
      } else {
        await login(email, password);
        toast.success("Logged in successfully 🎉");
      }
    } catch (error) {
      toast.error(error.message || "Something went wrong");
    }
  };

  return (
    <div className="bg-[url('/background_banner.jpg')] bg-cover bg-center min-h-screen flex items-center justify-center text-white">
      <div className="bg-black bg-opacity-75 p-6 rounded-md w-full max-w-md flex flex-col items-center">
        <img src={logo} alt="Logo" className="w-40 mb-4" />

        <h1 className="text-2xl font-bold mb-4">{signState}</h1>

        <form onSubmit={handleSubmit} className="space-y-4 w-full">
          {signState === "Sign Up" && (
            <input
              type="text"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-3 rounded bg-gray-800 text-white"
            />
          )}

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value.trim())}
            className="w-full p-3 rounded bg-gray-800 text-white"
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 rounded bg-gray-800 text-white"
            required
          />

          <button
            type="submit"
            className="w-full bg-red-600 hover:bg-red-700 py-3 rounded font-semibold"
          >
            {signState}
          </button>
        </form>

        <p
          onClick={() =>
            setSignState(signState === "Sign In" ? "Sign Up" : "Sign In")
          }
          className="text-sm text-gray-400 mt-4 cursor-pointer"
        >
          {signState === "Sign In"
            ? "New here? Sign Up"
            : "Already have an account? Sign In"}
        </p>
      </div>
    </div>
  );
};

export default Login;
