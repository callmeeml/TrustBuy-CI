import React, { useState } from "react";
import { FaArrowLeft } from "react-icons/fa";

interface PasswordSignInScreenProps {
  goBack: () => void;
}

const PasswordSignInScreen: React.FC<PasswordSignInScreenProps> = ({ goBack }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle sign in logic here
    console.log("Sign in with:", { email, password, rememberMe });
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-white text-gray-900 px-6 py-10">
      <button 
        onClick={goBack}
        className="self-start mb-6 flex items-center text-black"
      >
        <FaArrowLeft className="mr-2" /> Back
      </button>

      <h1 className="text-3xl font-bold mb-2 text-center">Sign In</h1>
      <p className="text-gray-600 mb-8 text-center">Welcome back</p>

      <form onSubmit={handleSubmit} className="w-full max-w-sm">
        <div className="mb-4">
          <label htmlFor="signin-email" className="block text-sm font-medium mb-2">
            Email
          </label>
          <input
            type="email"
            id="signin-email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
            placeholder="Enter your email"
            required
          />
        </div>

        <div className="mb-4">
          <label htmlFor="signin-password" className="block text-sm font-medium mb-2">
            Password
          </label>
          <input
            type="password"
            id="signin-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
            placeholder="Enter your password"
            required
          />
        </div>

        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <input
              type="checkbox"
              id="remember-signin"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="h-4 w-4 text-black focus:ring-black border-gray-300 rounded"
            />
            <label htmlFor="remember-signin" className="ml-2 block text-sm text-gray-700">
              Remember me
            </label>
          </div>
          <button className="text-sm text-black font-medium hover:underline">
            Forgot password?
          </button>
        </div>

        <button
          type="submit"
          className="w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors mb-6"
        >
          Sign in
        </button>
      </form>

      <p className="text-gray-600">
        Don't have an account?{" "}
        <button onClick={goBack} className="text-black font-semibold underline">
          Sign up
        </button>
      </p>
    </div>
  );
};

export default PasswordSignInScreen;