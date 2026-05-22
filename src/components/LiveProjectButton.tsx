import React from 'react';

interface LiveProjectButtonProps {
  className?: string;
}

const LiveProjectButton: React.FC<LiveProjectButtonProps> = ({ className }) => {
  return (
    <button
      className={`rounded-full font-medium uppercase tracking-widest cursor-pointer
        border-2 border-[#D7E2EA] text-[#D7E2EA]
        px-8 py-3 sm:px-10 sm:py-3.5
        text-sm sm:text-base
        transition-colors duration-200 hover:bg-[#D7E2EA]/10
        ${className ?? ''}`}
    >
      Live Project
    </button>
  );
};

export default LiveProjectButton;
