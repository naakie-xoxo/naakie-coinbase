import React from 'react';
import { Link } from 'react-router-dom';
// The WHY: We are importing pre-made SVG icons so we don't have to draw them from scratch.
import { FiSearch, FiGlobe } from 'react-icons/fi';

const Navbar = () => {
  return (
    // The WHY: sticky, top-0, z-50, and bg-white work together to keep it floating at the top.
    <nav className="flex items-center justify-between px-4 lg:px-8 py-4 border-b border-gray-200 bg-white sticky top-0 z-50">
      
      {/* Left: Logo */}
      <div className="flex items-center">
        <Link to="/" className="flex items-center">
          <img 
            src="https://static-assets.coinbase.com/ui-infra/illustration/v1/pictogram/svg/light/coinbaseLogoNavigation-4.svg" 
            alt="Coinbase" 
            className="h-8 w-auto"
          />
        </Link>
      </div>

      {/* Center: The new exact links from your screenshot */}
      <div className="hidden lg:flex space-x-6 font-semibold text-[15px] text-gray-900">
        <Link to="/explore" className="cursor-pointer hover:text-[#0052FF] transition-colors">Cryptocurrencies</Link>
        <span className="cursor-pointer hover:text-[#0052FF] transition-colors">Individuals</span>
        <span className="cursor-pointer hover:text-[#0052FF] transition-colors">Businesses</span>
        <span className="cursor-pointer hover:text-[#0052FF] transition-colors">Institutions</span>
        <span className="cursor-pointer hover:text-[#0052FF] transition-colors">Developers</span>
        <span className="cursor-pointer hover:text-[#0052FF] transition-colors">Company</span>
      </div>

      {/* Right: Icons and Buttons */}
      <div className="flex items-center space-x-4">
        {/* Icons hidden on very small screens to save space */}
        <div className="hidden sm:flex items-center space-x-4 mr-2">
          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors"><FiSearch size={20} /></button>
          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors"><FiGlobe size={20} /></button>
        </div>
        
        <Link to="/signin" className="hidden sm:block text-[15px] font-semibold text-gray-900 hover:text-[#0052FF] px-2">
          Sign in
        </Link>
        <Link to="/signup" className="bg-[#0052FF] text-white px-5 py-2.5 rounded-full text-[15px] font-semibold hover:bg-blue-700 transition-colors">
          Sign up
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;