import React from "react";
import { AiOutlineCheckCircle } from "react-icons/ai";

const NavBar: React.FC = () => {
  return (
    <nav className="bg-white-600 text-black px-9 py-4 flex items-center justify-between shadow-md">
      <div className="flex items-center gap-2">
        <AiOutlineCheckCircle className="text-green-400 w-6 h-6" />
        <h1 className="text-2xl font-bold">TaskBoard</h1>
      </div>
    </nav>
  );
};

export default NavBar;
