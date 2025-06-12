import React from 'react';
import { NavLink } from 'react-router-dom';
import { CiTwitter } from "react-icons/ci";
import { FaBook, FaInfoCircle, FaBriefcase, FaEnvelope, FaBlog, FaQuestionCircle, FaFileAlt, FaLock, FaPaperPlane } from 'react-icons/fa';
import { SiX, SiFacebook, SiLinkedin, SiInstagram } from 'react-icons/si';

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-gray-300 pt-12 pb-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* Brand Info */}
                    <div className="space-y-4">
                        <h2 className="text-2xl font-bold text-purple-400">SkillBridge</h2>
                        <p className="text-gray-400">
                            Empowering the next generation of developers through quality education
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">
                                <CiTwitter className="h-5 w-5" />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">
                                <SiFacebook className="h-5 w-5" />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">
                                <SiLinkedin className="h-5 w-5" />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">
                                <SiInstagram className="h-5 w-5" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold text-white">Quick Links</h3>
                        <ul className="space-y-2">
                            <li>
                                <NavLink 
                                    to="/courses" 
                                    className="flex items-center text-gray-400 hover:text-purple-400 transition-colors"
                                >
                                    <FaBook className="mr-2" />
                                    Courses
                                </NavLink>
                            </li>
                            <li>
                                <NavLink 
                                    to="/about" 
                                    className="flex items-center text-gray-400 hover:text-purple-400 transition-colors"
                                >
                                    <FaInfoCircle className="mr-2" />
                                    About Us
                                </NavLink>
                            </li>
                            <li>
                                <NavLink 
                                    to="/career" 
                                    className="flex items-center text-gray-400 hover:text-purple-400 transition-colors"
                                >
                                    <FaBriefcase className="mr-2" />
                                    Career
                                </NavLink>
                            </li>
                            <li>
                                <NavLink 
                                    to="/contact" 
                                    className="flex items-center text-gray-400 hover:text-purple-400 transition-colors"
                                >
                                    <FaEnvelope className="mr-2" />
                                    Contact
                                </NavLink>
                            </li>
                        </ul>
                    </div>

                    {/* Resources */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold text-white">Resources</h3>
                        <ul className="space-y-2">
                            <li>
                                <NavLink 
                                    to="/blog" 
                                    className="flex items-center text-gray-400 hover:text-purple-400 transition-colors"
                                >
                                    <FaBlog className="mr-2" />
                                    Blog
                                </NavLink>
                            </li>
                            <li>
                                <NavLink 
                                    to="/help" 
                                    className="flex items-center text-gray-400 hover:text-purple-400 transition-colors"
                                >
                                    <FaQuestionCircle className="mr-2" />
                                    Help Center
                                </NavLink>
                            </li>
                            <li>
                                <NavLink 
                                    to="/terms" 
                                    className="flex items-center text-gray-400 hover:text-purple-400 transition-colors"
                                >
                                    <FaFileAlt className="mr-2" />
                                    Terms
                                </NavLink>
                            </li>
                            <li>
                                <NavLink 
                                    to="/privacy" 
                                    className="flex items-center text-gray-400 hover:text-purple-400 transition-colors"
                                >
                                    <FaLock className="mr-2" />
                                    Privacy
                                </NavLink>
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold text-white">Newsletter</h3>
                        <p className="text-gray-400">
                            Subscribe to get updates on new courses and features
                        </p>
                        <form className="flex flex-col space-y-3">
                            <input 
                                type="email" 
                                placeholder="Enter your email" 
                                className="px-4 py-2 rounded-md bg-gray-800 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                required
                            />
                            <button 
                                type="submit" 
                                className="flex items-center justify-center bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-md transition-colors"
                            >
                                <FaPaperPlane className="mr-2" />
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>

                {/* Copyright */}
                <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-500">
                    <p>© {new Date().getFullYear()} SkillBridge. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;