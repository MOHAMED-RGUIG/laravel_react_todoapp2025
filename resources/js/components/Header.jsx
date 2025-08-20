import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Home ,Plus,SquarePen,MessageSquareDot} from "lucide-react";
export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  return (
    <div>
  <nav className="bg-white w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center text-2xl font-bold text-indigo-600">
            To do app
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
          <Link to="/"  className={`flex items-center gap-1 transition-colors${
    location.pathname === "/"
      ? "text-black font-bold"  // Style actif
      : "text-gray-500 hover:text-indigo-400"  // Style inactif
  }`}>
          <Home className="h-6 w-6 text-blue-500" />
          <span >Home</span></Link>
            <Link to="/create" className={`flex items-center gap-1 transition-colors${
    location.pathname === "/create"
      ? "text-black font-bold"  // Style actif
      : "text-gray-500 hover:text-indigo-400"  // Style inactif
  }`}>
            <Plus className="h-6 w-6 text-blue-500" />
            <span>Add </span></Link>
            <Link to="/edit/:taskId" className={`flex items-center gap-1 transition-colors${
    location.pathname === "/edit/:taskId"
      ? "text-black font-bold"  // Style actif
      : "text-gray-500 hover:text-indigo-400"  // Style inactif
  }`}>
            <SquarePen className="h-6 w-6 text-blue-500" />
            <span>Edit </span></Link>
            <Link to="/about" className={`flex items-center gap-1 transition-colors${
    location.pathname === "/about"
      ? "text-black font-bold"  // Style actif
      : "text-gray-500 hover:text-indigo-400"  // Style inactif
  }`}>
            <MessageSquareDot className="h-6 w-6 text-blue-500" />
            <span> About </span>
            </Link>
                      <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg shadow hover:bg-indigo-700 transition">
              Login
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-indigo-600 focus:outline-none"
            >
              {isOpen ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none"
                  viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none"
                  viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-md">
          <div className="px-4 py-3 space-y-2">
          <Link to="/"  className={`flex items-center gap-1 transition-colors${
    location.pathname === "/"
      ? "text-black font-bold"  // Style actif
      : "text-gray-500 hover:text-indigo-400"  // Style inactif
  }`}>
          <Home className="h-6 w-6 text-blue-500" />
          <span >Home</span></Link>
            <Link to="/create" className={`flex items-center gap-1 transition-colors${
    location.pathname === "/create"
      ? "text-black font-bold"  // Style actif
      : "text-gray-500 hover:text-indigo-400"  // Style inactif
  }`}>
            <Plus className="h-6 w-6 text-blue-500" />
            <span>Add </span></Link>
            <Link to="/edit/:taskId" className={`flex items-center gap-1 transition-colors${
    location.pathname === "/edit/:taskId"
      ? "text-black font-bold"  // Style actif
      : "text-gray-500 hover:text-indigo-400"  // Style inactif
  }`}>
            <SquarePen className="h-6 w-6 text-blue-500" />
            <span>Edit </span></Link>
            <Link to="/about" className={`flex items-center gap-1 transition-colors${
    location.pathname === "/about"
      ? "text-black font-bold"  // Style actif
      : "text-gray-500 hover:text-indigo-400"  // Style inactif
  }`}>
            <MessageSquareDot className="h-6 w-6 text-blue-500" />
            <span> About </span>
            </Link>           <button className="w-full bg-indigo-600 text-white px-4 py-2 rounded-lg shadow hover:bg-indigo-700 transition">
              Login
            </button>
          </div>
        </div>
      )}
    </nav>
    </div>
  
  );
}
