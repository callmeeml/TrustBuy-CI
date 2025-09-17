// App.tsx (mis à jour)
import { useState, useEffect } from "react";
import SplashScreen from "./SplashScreen";
import AuthScreen from "./AuthScreen";
import SignUpScreen from "./SignUpScreen";
import PasswordSignInScreen from "./PasswordSignInScreen";
import ProfileScreen from "./ProfileScreen";
import PinScreen from "./PinScreen";
import FingerprintScreen from "./FingerprintScreen";

function App() {
  const [screen, setScreen] = useState<"splash" | "auth" | "signup" | "password" | "profile" | "pin" | "fingerprint" | "home">("splash");

  useEffect(() => {
    const timer = setTimeout(() => setScreen("auth"), 3000);
    return () => clearTimeout(timer);
  }, []);

  if (screen === "splash") return <SplashScreen />;
  if (screen === "auth") return (
    <AuthScreen 
      goToSignUp={() => setScreen("signup")} 
      goToPasswordSignIn={() => setScreen("password")} 
    />
  );
  if (screen === "signup") return <SignUpScreen goBack={() => setScreen("auth")} goToProfile={() => setScreen("profile")} />;
  if (screen === "password") return <PasswordSignInScreen goBack={() => setScreen("auth")} />;
  if (screen === "profile") return <ProfileScreen goBack={() => setScreen("signup")} goToPin={() => setScreen("pin")} />;
  if (screen === "pin") return <PinScreen goBack={() => setScreen("profile")} goToFingerprint={() => setScreen("fingerprint")} />;
  if (screen === "fingerprint") return <FingerprintScreen goBack={() => setScreen("pin")} onComplete={() => setScreen("home")} />;
  if (screen === "home") return <div className="min-h-screen flex items-center justify-center bg-white">Home Screen - Welcome!</div>;

  return null;
}

export default App;