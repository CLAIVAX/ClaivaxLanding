import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import logoWhite from '../../assets/Logo2 White.svg';
import logoColor from '../../assets/Logo Color.svg';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Services', path: '/#services' },
        { name: 'Approche', path: '/#approach' },
        { name: 'Contact', path: '/contact-us' },
    ];

    // Logic: Transparent on Home when at top, Solid otherwise (or on other pages)
    const isHome = location.pathname === '/';
    const navbarBg = isHome && !isScrolled ? 'bg-transparent' : 'bg-brand-blue shadow-lg';

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${navbarBg}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">

                    {/* Logo */}
                    <Link to="/" className="flex-shrink-0 flex items-center">
                        <img src={logoWhite} alt="Claivax Logo" className="h-10 w-auto" />
                        <span className="ml-2 text-white font-heading font-bold text-xl tracking-wide">CLAIVAX</span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.path}
                                className="text-white hover:text-accent-orange transition-colors duration-200 font-medium text-sm uppercase tracking-wider"
                            >
                                {link.name}
                            </a>
                        ))}
                        <Link
                            to="/under-construction"
                            className="bg-accent-orange hover:bg-orange-600 text-white font-bold py-2 px-6 rounded-full transition-all duration-300 transform hover:scale-105 shadow-md"
                        >
                            Démarrer un projet
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="text-white focus:outline-none"
                        >
                            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            {isMobileMenuOpen && (
                <div className="md:hidden bg-brand-blue absolute w-full px-4 pt-2 pb-6 shadow-xl border-t border-brand-light/10">
                    <div className="flex flex-col space-y-4 mt-2">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.path}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="text-white hover:text-accent-orange font-medium text-lg"
                            >
                                {link.name}
                            </a>
                        ))}
                        <Link
                            to="/under-construction"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="bg-accent-orange text-center text-white font-bold py-3 px-6 rounded-lg shadow-md"
                        >
                            Démarrer un projet
                        </Link>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
