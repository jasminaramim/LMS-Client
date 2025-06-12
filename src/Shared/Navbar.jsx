import React from "react";
import { NavLink } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";
import {
  FaGraduationCap,
  FaInfoCircle,
  FaDollarSign,
  FaEnvelope,
} from "react-icons/fa";
import { useState } from "react";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <NavLink to="/">
              <span className="text-2xl font-bold text-gray-900">
                Skill<span className="font-bold text-purple-600">Bridge</span>
              </span>
            </NavLink>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden sm:flex sm:items-center sm:space-x-8">
            <NavLink
              to="/courses"
              className={({ isActive }) =>
                `inline-flex items-center px-1 pt-1 text-sm font-medium ${
                  isActive
                    ? "text-purple-600 border-b-2 border-purple-500/50"
                    : "text-gray-500 hover:text-gray-900 hover:border-b-2 hover:border-gray-300"
                }`
              }
            >
              <FaGraduationCap className="mr-1" />
              Courses
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `inline-flex items-center px-1 pt-1 text-sm font-medium ${
                  isActive
                    ? "text-purple-600 border-b-2 border-purple-500/50"
                    : "text-gray-500 hover:text-gray-900 hover:border-b-2 hover:border-gray-300"
                }`
              }
            >
              <FaInfoCircle className="mr-1" />
              About
            </NavLink>
            <NavLink
              to="/pricing"
              className={({ isActive }) =>
                `inline-flex items-center px-1 pt-1 text-sm font-medium ${
                  isActive
                    ? "text-purple-600 border-b-2 border-purple-500/50"
                    : "text-gray-500 hover:text-gray-900 hover:border-b-2 hover:border-gray-300"
                }`
              }
            >
              <FaDollarSign className="mr-1" />
              Pricing
            </NavLink>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `inline-flex items-center px-1 pt-1 text-sm font-medium ${
                  isActive
                    ? "text-purple-600 border-b-2 border-purple-500/50"
                    : "text-gray-500 hover:text-gray-900 hover:border-b-2 hover:border-gray-300"
                }`
              }
            >
              <FaEnvelope className="mr-1" />
              Contact
            </NavLink>
          </div>

          {/* Auth Buttons - Desktop */}
          <div className="hidden sm:flex sm:items-center sm:space-x-4">
            <NavLink
              to="/login"
              className="text-gray-500 hover:text-gray-900 text-sm font-medium"
            >
              Log In
            </NavLink>
            <NavLink
              to="/signup"
              className="bg-purple-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-purple-700"
            >
              Sign Up
            </NavLink>
          </div>

          {/* Mobile menu button */}
          <div className="sm:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-500 hover:text-gray-900 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-purple-500/50"
            >
              <span className="sr-only">Open main menu</span>
              {isMobileMenuOpen ? (
                <FiX className="h-6 w-6" />
              ) : (
                <FiMenu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="sm:hidden bg-white shadow-lg">
          <div className="pt-2 pb-3 space-y-1 px-4">
            <NavLink
              to="/courses"
              className={({ isActive }) =>
                `flex items-center px-3 py-2 rounded-md text-base font-medium ${
                  isActive
                    ? "bg-purple-50 text-purple-700"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                }`
              }
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <FaGraduationCap className="mr-2" />
              Courses
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `flex items-center px-3 py-2 rounded-md text-base font-medium ${
                  isActive
                    ? "bg-purple-50 text-purple-700"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                }`
              }
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <FaInfoCircle className="mr-2" />
              About
            </NavLink>
            <NavLink
              to="/pricing"
              className={({ isActive }) =>
                `flex items-center px-3 py-2 rounded-md text-base font-medium ${
                  isActive
                    ? "bg-purple-50 text-purple-700"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                }`
              }
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <FaDollarSign className="mr-2" />
              Pricing
            </NavLink>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `flex items-center px-3 py-2 rounded-md text-base font-medium ${
                  isActive
                    ? "bg-purple-50 text-purple-700"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                }`
              }
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <FaEnvelope className="mr-2" />
              Contact
            </NavLink>
            <div className="border-t border-gray-200 pt-2 mt-2">
              <NavLink
                to="/login"
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Log In
              </NavLink>
              <NavLink
                to="/signup"
                className="block w-full text-center bg-purple-600 text-white px-3 py-2 rounded-md text-base font-medium hover:bg-purple-700 mt-1"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Sign Up
              </NavLink>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
