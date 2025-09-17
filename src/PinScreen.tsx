// PinScreen.tsx
import React, { useState } from "react";
import { FaArrowLeft, FaFingerprint } from "react-icons/fa";

interface PinScreenProps {
  goBack: () => void;
  goToFingerprint: () => void;
}

const PinScreen: React.FC<PinScreenProps> = ({ goBack, goToFingerprint }) => {
  const [pin, setPin] = useState<string[]>(Array(4).fill(""));
  const [activeIndex, setActiveIndex] = useState(0);

  const handleNumberClick = (number: string) => {
    if (activeIndex < 4) {
      const newPin = [...pin];
      newPin[activeIndex] = number;
      setPin(newPin);
      
      if (activeIndex < 3) {
        setActiveIndex(activeIndex + 1);
      } else {
        // PIN complet, passer à l'écran suivant après un court délai
        setTimeout(() => {
          goToFingerprint();
        }, 500);
      }
    }
  };

  const handleBackspace = () => {
    if (activeIndex > 0) {
      const newPin = [...pin];
      newPin[activeIndex - 1] = "";
      setPin(newPin);
      setActiveIndex(activeIndex - 1);
    }
  };

  const handleClear = () => {
    setPin(Array(4).fill(""));
    setActiveIndex(0);
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-white text-gray-900 px-6 py-10">
      <button 
        onClick={goBack}
        className="self-start mb-6 flex items-center text-black"
      >
        <FaArrowLeft className="mr-2" /> Back
      </button>

      <div className="text-center mb-8">
        <FaFingerprint className="text-4xl text-black mx-auto mb-4" />
        <h1 className="text-3xl font-bold mb-2">Create New PIN</h1>
        <p className="text-gray-600">Add a PIN number to make your account more secure.</p>
      </div>

      <div className="mb-8">
        <div className="flex justify-center space-x-4 mb-6">
          {pin.map((digit, index) => (
            <div
              key={index}
              className={`w-4 h-4 rounded-full border-2 ${
                index === activeIndex
                  ? "border-black bg-black"
                  : digit
                  ? "border-black bg-black"
                  : "border-gray-300"
              }`}
            ></div>
          ))}
        </div>
        <p className="text-center text-xl font-semibold">{pin.join("")}</p>
      </div>

      <div className="w-full max-w-xs">
        <div className="grid grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((number) => (
            <button
              key={number}
              onClick={() => handleNumberClick(number.toString())}
              className="py-4 rounded-lg text-xl font-semibold bg-gray-100 hover:bg-gray-200 transition-colors"
            >
              {number}
            </button>
          ))}
          <button className="py-4 rounded-lg text-xl font-semibold bg-gray-100 opacity-0" disabled>
            *
          </button>
          <button
            onClick={() => handleNumberClick("0")}
            className="py-4 rounded-lg text-xl font-semibold bg-gray-100 hover:bg-gray-200 transition-colors"
          >
            0
          </button>
          <button
            onClick={handleBackspace}
            className="py-4 rounded-lg text-xl font-semibold bg-gray-100 hover:bg-gray-200 transition-colors flex items-center justify-center"
          >
            ⌫
          </button>
        </div>
      </div>

      <button
        onClick={handleClear}
        className="mt-6 text-black font-semibold underline"
      >
        Clear PIN
      </button>
    </div>
  );
};

export default PinScreen;