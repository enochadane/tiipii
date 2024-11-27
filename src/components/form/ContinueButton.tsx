"use client";

import React from "react";

interface ContinueButtonProps {
  onClick: () => void;
  text: string;
  disabled?: boolean;
}

const ContinueButton: React.FC<ContinueButtonProps> = ({
  onClick,
  text,
  disabled,
}) => {
  return (
    <button
      disabled={disabled}
      className={`${
        disabled ? "bg-blue-300" : "bg-primary"
      } w-full text-white text-lg py-2 px-4 mt-8 rounded-full`}
      onClick={onClick}
      type="button"
    >
      {text}
    </button>
  );
};

export default ContinueButton;
