import React from "react";

// Definição das tipagens estendendo os atributos nativos do input HTML
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input: React.FC<InputProps> = (props) => {
  return (
    <>
      <input
        {...props}
            className="w-[350px] rounded-md bg-white px-2 py-[11px] text-xs text-[#32343E] placeholder-[#32343E] outline-none"
      />
    </>
  );
};

export default Input;
