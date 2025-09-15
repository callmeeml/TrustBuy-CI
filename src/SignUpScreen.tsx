import React from "react";
import { FaFacebook, FaApple } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import {
  GoogleAuthProvider,
  FacebookAuthProvider,
  OAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import { auth } from "./firebaseConfig";

const SignUpScreen: React.FC = () => {
  // Connexion Google
  const signInWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      console.log("✅ Google User:", result.user);
    } catch (error) {
      console.error("❌ Google Sign-in error", error);
    }
  };

  // Connexion Facebook
  const signInWithFacebook = async () => {
    const provider = new FacebookAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      console.log("✅ Facebook User:", result.user);
    } catch (error) {
      console.error("❌ Facebook Sign-in error", error);
    }
  };

  // Connexion Apple
  const signInWithApple = async () => {
    const provider = new OAuthProvider("apple.com");
    try {
      const result = await signInWithPopup(auth, provider);
      console.log("✅ Apple User:", result.user);
    } catch (error) {
      console.error("❌ Apple Sign-in error", error);
    }
  };

  return (
    <div className="h-screen w-screen flex flex-col justify-between bg-white text-gray-900">
      {/* Logo ou titre en haut */}
      <div className="flex justify-center mt-6">
        <h1 className="text-2xl font-bold">Shoea 👟</h1>
      </div>

      {/* Texte central */}
      <div className="text-center px-6">
        <h2 className="text-3xl font-extrabold mb-4">Create your account</h2>
        <p className="text-gray-600 mb-6">
          Join Shoea and start shopping the best sneakers & shoes now!
        </p>

        {/* Boutons sociaux */}
        <div className="flex justify-center gap-6 mb-8">
          <button
            onClick={signInWithFacebook}
            className="p-4 border rounded-full shadow hover:bg-gray-100"
          >
            <FaFacebook className="text-blue-600 text-2xl" />
          </button>
          <button
            onClick={signInWithGoogle}
            className="p-4 border rounded-full shadow hover:bg-gray-100"
          >
            <FcGoogle className="text-2xl" />
          </button>
          <button
            onClick={signInWithApple}
            className="p-4 border rounded-full shadow hover:bg-gray-100"
          >
            <FaApple className="text-2xl" />
          </button>
        </div>

        {/* Lien de création manuelle */}
        <p className="text-gray-500">
          Or{" "}
          <a href="/signup" className="text-blue-600 font-semibold">
            sign up with email
          </a>
        </p>
      </div>

      {/* Bas de page */}
      <div className="text-center mb-6 text-gray-500 text-sm">
        Already have an account?{" "}
        <a href="/login" className="text-blue-600 font-semibold">
          Log in
        </a>
      </div>
    </div>
  );
};

export default SignUpScreen;
