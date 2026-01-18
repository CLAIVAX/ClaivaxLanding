import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, Construction } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const UnderConstruction = () => {
    return (
        <div className="bg-brand-blue min-h-screen text-white flex flex-col">
            <Navbar />

            <main className="flex-grow flex items-center justify-center relative overflow-hidden">
                {/* Background Gradients */}
                <div className="absolute top-0 left-0 w-96 h-96 bg-accent-magenta/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent-green/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="text-center px-4 max-w-2xl mx-auto relative z-10"
                >
                    <div className="flex justify-center mb-8">
                        <div className="w-24 h-24 bg-white/10 rounded-full flex items-center justify-center animate-pulse">
                            <Construction className="w-12 h-12 text-accent-orange" />
                        </div>
                    </div>

                    <h1 className="text-4xl md:text-6xl font-bold font-heading mb-6 overflow-hidden">
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-accent-orange to-red-500">
                            En Construction
                        </span>
                    </h1>

                    <p className="text-xl text-brand-light/70 mb-10 leading-relaxed">
                        Cette section est actuellement en cours de développement.
                        Nous construisons quelque chose d'extraordinaire pour vous.
                    </p>

                    <Link
                        to="/"
                        className="inline-flex items-center space-x-2 bg-white/10 hover:bg-white/20 text-white px-8 py-3 rounded-full transition-all duration-300 backdrop-blur-sm border border-white/10"
                    >
                        <ArrowLeft size={20} />
                        <span>Retour à l'accueil</span>
                    </Link>
                </motion.div>
            </main>

            <Footer />
        </div>
    );
};

export default UnderConstruction;
