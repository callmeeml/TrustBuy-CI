import React, { useState } from "react";
import { FaFacebook, FaApple, FaArrowLeft } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import {
  GoogleAuthProvider,
  FacebookAuthProvider,
  OAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import { auth } from "./firebaseConfig";

interface SignUpScreenProps {
  goBack: () => void;
  goToProfile: () => void;
}

const SignUpScreen: React.FC<SignUpScreenProps> = ({ goBack, goToProfile }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  const signInWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      console.log("✅ Google User:", result.user);
      // Redirection vers le profil après connexion réussie
      goToProfile();
    } catch (error) {
      console.error("❌ Google Sign-in error", error);
    }
  };

  const signInWithFacebook = async () => {
    const provider = new FacebookAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      console.log("✅ Facebook User:", result.user);
      // Redirection vers le profil après connexion réussie
      goToProfile();
    } catch (error) {
      console.error("❌ Facebook Sign-in error", error);
    }
  };

  const signInWithApple = async () => {
    const provider = new OAuthProvider("apple.com");
    try {
      const result = await signInWithPopup(auth, provider);
      console.log("✅ Apple User:", result.user);
      // Redirection vers le profil après connexion réussie
      goToProfile();
    } catch (error) {
      console.error("❌ Apple Sign-in error", error);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Ici, vous ajouteriez la logique pour traiter l'inscription
    console.log("Sign up with:", { email, password, rememberMe });
    
    // Après l'inscription réussie, rediriger vers l'écran de profil
    goToProfile();
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-white text-gray-900 px-6 py-10">
      <button 
        onClick={goBack}
        className="self-start mb-6 flex items-center text-black"
      >
        <FaArrowLeft className="mr-2" /> Back
      </button>

      <h1 className="text-3xl font-bold mb-2 text-center">Create Your Account</h1>
      <p className="text-gray-600 mb-8 text-center">Join us today</p>

      <form onSubmit={handleSubmit} className="w-full max-w-sm mb-8">
        <div className="mb-4">
          <label htmlFor="email" className="block text-sm font-medium mb-2">
            Email
          </label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
            placeholder="Enter your email"
            required
          />
        </div>

        <div className="mb-4">
          <label htmlFor="password" className="block text-sm font-medium mb-2">
            Password
          </label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
            placeholder="Create a password"
            required
          />
        </div>

        <div className="flex items-center mb-6">
          <input
            type="checkbox"
            id="remember"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
            className="h-4 w-4 text-black focus:ring-black border-gray-300 rounded"
          />
          <label htmlFor="remember" className="ml-2 block text-sm text-gray-700">
            Remember me
          </label>
        </div>

        <button
          type="submit"
          className="w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors"
        >
          Sign up
        </button>
      </form>

      <div className="flex items-center w-full max-w-sm mb-6">
        <div className="flex-grow h-px bg-gray-300"></div>
        <span className="px-4 text-gray-500 text-sm">or continue with</span>
        <div className="flex-grow h-px bg-gray-300"></div>
      </div>

      <div className="flex gap-4 mb-8">
        <button
          onClick={signInWithFacebook}
          className="p-4 border border-gray-300 rounded-full shadow-sm hover:bg-gray-50 transition-colors"
        >
          <FaFacebook className="text-blue-600 text-2xl" />
        </button>
        <button
          onClick={signInWithGoogle}
          className="p-4 border border-gray-300 rounded-full shadow-sm hover:bg-gray-50 transition-colors"
        >
          <FcGoogle className="text-2xl" />
        </button>
        <button
          onClick={signInWithApple}
          className="p-4 border border-gray-300 rounded-full shadow-sm hover:bg-gray-50 transition-colors"
        >
          <FaApple className="text-2xl" />
        </button>
      </div>

      <p className="text-gray-600">
        Already have an account?{" "}
        <button onClick={goBack} className="text-black font-semibold underline">
          Sign in
        </button>
      </p>
    </div>
  );
};

export default SignUpScreen;