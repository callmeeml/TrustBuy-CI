import { FcGoogle } from "react-icons/fc";
import { FaFacebook, FaApple } from "react-icons/fa";

interface AuthScreenProps {
  goToSignUp: () => void;
}

const AuthScreen: React.FC<AuthScreenProps> = ({ goToSignUp }) => {
  return (
    <div className="h-screen w-screen flex flex-col items-center justify-center bg-white text-gray-900 px-6">
      <div className="flex justify-center mb-6">
        <img
          src="/illustration.png"
          alt="Welcome Illustration"
          className="w-56 h-56 object-contain"
        />
      </div>

      <h1 className="text-3xl font-bold mb-6">Let’s you in</h1>

      <div className="w-full max-w-sm flex flex-col gap-4">
        <button className="flex items-center justify-center gap-3 border rounded-xl py-3 font-medium">
          <FaFacebook className="text-blue-600 text-xl" />
          Continue with Facebook
        </button>

        <button className="flex items-center justify-center gap-3 border rounded-xl py-3 font-medium">
          <FcGoogle className="text-xl" />
          Continue with Google
        </button>

        <button className="flex items-center justify-center gap-3 border rounded-xl py-3 font-medium">
          <FaApple className="text-xl" />
          Continue with Apple
        </button>
      </div>

      <div className="flex items-center w-full max-w-sm my-6">
        <div className="flex-grow h-px bg-gray-300"></div>
        <span className="px-4 text-gray-500">or</span>
        <div className="flex-grow h-px bg-gray-300"></div>
      </div>

      <button className="w-full max-w-sm bg-black text-white rounded-full py-3 font-semibold shadow-lg">
        Sign in with password
      </button>

      <p className="mt-6 text-gray-600">
        Don’t have an account?{" "}
        <button onClick={goToSignUp} className="text-blue-500 font-semibold">
          Sign up
        </button>
      </p>
    </div>
  );
};

export default AuthScreen;
