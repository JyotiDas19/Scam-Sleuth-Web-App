import React from "react";

const Navbar = () => {
  return (
    <header className="w-full">
      <nav className="container mx-auto flex items-center justify-between py-4 px-6">
        <div className="text-xl font-bold text-[#008B8B]">Scam Sleuth</div>
        <div className="flex flex-wrap justify-center sm:justify-end space-y-2 sm:space-y-0">
          {/* <button className="bg-gray-800 text-white px-4 py-2 mx-1 rounded-md">
            About Us
          </button>
          <button className="bg-gray-800 text-white px-4 py-2 mx-1 rounded-md">
            Contact Us
          </button> */}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
