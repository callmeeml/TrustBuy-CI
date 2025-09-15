import { useState, useEffect } from "react";
import SplashScreen from "./SplashScreen";
import AuthScreen from "./AuthScreen";
import SignUpScreen from "./SignUpScreen";

function App() {
  const [screen, setScreen] = useState<"splash" | "auth" | "signup">("splash");

  useEffect(() => {
    const timer = setTimeout(() => setScreen("auth"), 3000); // après 3s → auth
    return () => clearTimeout(timer);
  }, []);

  if (screen === "splash") return <SplashScreen />;
  if (screen === "auth") return <AuthScreen goToSignUp={() => setScreen("signup")} />;
  if (screen === "signup") return <SignUpScreen goBack={() => setScreen("auth")} />;

  return null;
}

export default App;
