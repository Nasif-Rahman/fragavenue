// src/components/Navbar.tsx

import { Link } from "react-router-dom"
// Assuming you have an icon for the cart/basket
// For this example, we'll use a simple SVG path or a Unicode character

export default function Navbar() {
  // Define accent colors matching the Home component
  const ACCENT_TEXT_CLASS = "text-amber-800"
  const BASE_TEXT_CLASS = "text-gray-900"

  return (
    // Navbar stays on a clean white background with a subtle shadow
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-10 shadow-sm">
      <div className="max-w-screen-xl mx-auto px-6">
        <div className="flex items-center justify-between h-20"> {/* Slightly taller height for a premium feel */}
          
          {/* LEFT SIDE: Logo (Frag Avenue) */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-1.5 group">
              {/* Using a sleek, bold font for the main shop name */}
              <div className={`text-2xl font-serif font-extrabold ${BASE_TEXT_CLASS}`}>
                FRAG
              </div>
              {/* Highlight the second word with the accent color */}
              <div className={`text-2xl font-serif font-extrabold ${ACCENT_TEXT_CLASS} transition-colors duration-300 group-hover:text-amber-900`}>
                AVENUE
              </div>
              {/* Optional tag line for mobile, hidden on larger screens */}
              <div className="hidden lg:block text-xs text-gray-400 ml-4 border-l pl-4 font-light italic">
                Decants & Discovery
              </div>
            </Link>
          </div>

          {/* RIGHT SIDE: Navigation and Icons */}
          <div className="flex items-center gap-6">
            
            {/* Main Navigation Links */}
            <div className="hidden sm:flex items-center gap-6">
              <Link 
                to="/" 
                className={`text-sm font-medium ${BASE_TEXT_CLASS} tracking-wide hover:${ACCENT_TEXT_CLASS} transition duration-150`}
              >
                Home
              </Link>
              <Link 
                to="/shop" 
                className={`text-sm font-medium ${BASE_TEXT_CLASS} tracking-wide hover:${ACCENT_TEXT_CLASS} transition duration-150`}
              >
                Shop All
              </Link>
              <Link 
                to="/brands" 
                className={`text-sm font-medium ${BASE_TEXT_CLASS} tracking-wide hover:${ACCENT_TEXT_CLASS} transition duration-150`}
              >
                Brands
              </Link>
              <Link 
                to="/about" 
                className={`text-sm font-medium ${BASE_TEXT_CLASS} tracking-wide hover:${ACCENT_TEXT_CLASS} transition duration-150`}
              >
                About
              </Link>
            </div>
            
            {/* Utility Icons (Cart, Search) */}
            <div className="flex items-center gap-4 pl-4 border-l border-gray-100">
              
              {/* Search Icon */}
              <button 
                className={`text-gray-600 hover:${ACCENT_TEXT_CLASS} transition-colors duration-150 p-1`}
                aria-label="Search"
              >
                {/* Search SVG */}
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                </svg>
              </button>

              {/* Cart Icon */}
              <Link 
                to="/cart" 
                className={`relative text-gray-600 hover:${ACCENT_TEXT_CLASS} transition-colors duration-150 p-1`}
                aria-label="Shopping Cart"
              >
                {/* Cart SVG */}
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path>
                </svg>
                {/* Cart Item Count (Badge - example showing 2 items) */}
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-0.5 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-amber-800 rounded-full">
                  2
                </span>
              </Link>
              
              {/* Mobile Menu Button (Hamburger - hidden on larger screens) */}
              <button className="sm:hidden text-gray-600 hover:text-gray-900 p-1" aria-label="Open menu">
                {/* Menu SVG */}
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16m-7 6h7"></path>
                </svg>
              </button>
            </div>

          </div>
        </div>
      </div>
    </nav>
  )
}