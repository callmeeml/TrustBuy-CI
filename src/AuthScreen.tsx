import { FcGoogle } from "react-icons/fc";
import { FaFacebook, FaApple } from "react-icons/fa";

interface AuthScreenProps {
  goToSignUp: () => void;
  goToPasswordSignIn: () => void;
}

const AuthScreen: React.FC<AuthScreenProps> = ({ goToSignUp, goToPasswordSignIn }) => {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-white text-gray-900 px-6 py-10">
      <div className="flex justify-center mb-8">
        <img
          src="/illustration.png"
          alt="Welcome Illustration"
          className="w-56 h-56 object-contain"
        />
      </div>

      <h1 className="text-3xl font-bold mb-8 text-center">Let's you in</h1>

      <div className="w-full max-w-sm flex flex-col gap-4 mb-6">
        <button className="flex items-center justify-center gap-3 border border-gray-300 rounded-xl py-4 font-medium hover:bg-gray-50 transition-colors">
          <FaFacebook className="text-blue-600 text-xl" />
          Continue with Facebook
        </button>

        <button className="flex items-center justify-center gap-3 border border-gray-300 rounded-xl py-4 font-medium hover:bg-gray-50 transition-colors">
          <FcGoogle className="text-xl" />
          Continue with Google
        </button>

        <button className="flex items-center justify-center gap-3 border border-gray-300 rounded-xl py-4 font-medium hover:bg-gray-50 transition-colors">
          <FaApple className="text-xl" />
          Continue with Apple
        </button>
      </div>

      <div className="flex items-center w-full max-w-sm my-6">
        <div className="flex-grow h-px bg-gray-300"></div>
        <span className="px-4 text-gray-500 text-sm">or</span>
        <div className="flex-grow h-px bg-gray-300"></div>
      </div>

      <button 
        onClick={goToPasswordSignIn}
        className="w-full max-w-sm bg-black text-white rounded-full py-4 font-semibold shadow-lg hover:bg-gray-800 transition-colors"
      >
        Sign in with password
      </button>

      <p className="mt-8 text-gray-600">
        Don't have an account?{" "}
        <button onClick={goToSignUp} className="text-black font-semibold underline">
          Sign up
        </button>
      </p>
    </div>
  );
};

export default AuthScreen;