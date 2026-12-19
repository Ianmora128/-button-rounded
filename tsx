import React from 'react';

// Props del botón: rounded es opcional por el signo ?
interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  rounded?: boolean;
}

function Button({ children, onClick, rounded = false }: ButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`bg-blue-500 hover:bg-blue-600 text-white font-semibold px-6 py-2 transition ${
        rounded ? 'rounded-full' : 'rounded-md'
      }`}
    >
      {children}
    </button>
  );
}

export default Button;
