// FingerprintScreen.tsx
import React, { useState, useEffect } from "react";
import { FaCheckCircle, FaFingerprint } from "react-icons/fa";

interface FingerprintScreenProps {
  goBack: () => void;
  onComplete: () => void;
}

const FingerprintScreen: React.FC<FingerprintScreenProps> = ({ goBack, onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    if (isComplete) {
      const timer = setTimeout(() => {
        onComplete();
      }, 3000);
      
      return () => clearTimeout(timer);
    }
  }, [isComplete, onComplete]);

  const handleScan = () => {
    // Simulation de la progression du scan
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsComplete(true);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  if (isComplete) {
    return (
      <div className="min-h-screen w-full flex flex-col items-center justify-center bg-white text-gray-900 px-6 py-10">
        <div className="text-center max-w-md">
          <FaCheckCircle className="text-5xl text-green-500 mx-auto mb-6" />
          <h1 className="text-3xl font-bold mb-4">Congratulations!</h1>
          <p className="text-gray-600 mb-6">
            Your account is ready to use. You will be redirected to the Home page in a few seconds.
          </p>
          <div className="w-full bg-gray-200 rounded-full h-2.5 mb-8">
            <div 
              className="bg-green-500 h-2.5 rounded-full transition-all duration-300" 
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-white text-gray-900 px-6 py-10">
      <div className="text-center max-w-md">
        <div className="relative mb-8">
          <div className="w-40 h-40 mx-auto rounded-full bg-gray-100 flex items-center justify-center">
            <FaFingerprint className="text-5xl text-gray-400" />
          </div>
          <div className="w-48 h-48 mx-auto absolute inset-0 -z-10 rounded-full bg-gray-200 blur-md opacity-50"></div>
        </div>

        <h1 className="text-3xl font-bold mb-4">Set Your Fingerprint</h1>
        <p className="text-gray-600 mb-8">
          Add a fingerprint to make your account more secure. Please put your finger on the fingerprint scanner to get started.
        </p>

        <div className="w-full bg-gray-200 rounded-full h-2.5 mb-8">
          <div 
            className="bg-black h-2.5 rounded-full transition-all duration-300" 
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        <div className="flex space-x-4">
          <button
            onClick={goBack}
            className="flex-1 py-3 border border-gray-300 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
          >
            Skip
          </button>
          <button
            onClick={handleScan}
            className="flex-1 bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors"
          >
            {progress > 0 ? "Scanning..." : "Continue"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default FingerprintScreen;