import React from 'react';
import { Link } from 'react-router-dom';
import logoWhite from '../../assets/Logo2 White.svg';
import { Linkedin, Facebook, Instagram } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-black text-white py-12 border-t border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-center bg-black/50 p-6 rounded-2xl border border-white/5">

                    {/* Brand */}
                    <div className="flex items-center mb-6 md:mb-0">
                        <img src={logoWhite} alt="Claivax Logo" className="h-8 w-auto opacity-90" />
                        <span className="ml-2 font-heading font-bold text-lg tracking-wider">CLAIVAX</span>
                    </div>

                    {/* Links */}
                    <div className="flex space-x-8 mb-6 md:mb-0">
                        <Link to="/" className="text-gray-400 hover:text-white transition-colors">Home</Link>
                        <Link to="/contact-us" className="text-gray-400 hover:text-white transition-colors">Contact</Link>
                        <Link to="/privacy" className="text-gray-400 hover:text-white transition-colors">Privacy</Link>
                    </div>

                    {/* Socials */}
                    <div className="flex space-x-4">
                        <a href="#" className="text-gray-400 hover:text-accent-blue transition-colors"><Linkedin size={20} /></a>
                        <a href="#" className="text-gray-400 hover:text-blue-500 transition-colors"><Facebook size={20} /></a>
                        <a href="#" className="text-gray-400 hover:text-pink-500 transition-colors"><Instagram size={20} /></a>
                    </div>

                </div>

                <div className="text-center mt-8 text-sm text-gray-500">
                    &copy; {new Date().getFullYear()} CLAIVAX. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
