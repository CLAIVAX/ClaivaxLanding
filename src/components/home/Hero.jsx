import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
    const rotatingWords = ["Marhaba", "Ansuf Yis-wen", "Bienvenue"];
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prevIndex) => (prevIndex + 1) % rotatingWords.length);
        }, 3000);
        return () => clearInterval(interval);
    }, [rotatingWords.length]);

    return (
        <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-brand-blue">
            {/* CSS Background (Deep Tech Aesthetic) */}
            <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
                {/* Dark Gradient Base */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#051025] via-brand-blue to-[#0A1F40]"></div>

                {/* Hex/Grid Pattern Overlay */}
                <div
                    className="absolute inset-0 opacity-10"
                    style={{
                        backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
                        backgroundSize: '40px 40px'
                    }}
                ></div>

                {/* Glowing Orbs */}
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-blue/20 rounded-full blur-[128px] animate-pulse"></div>
                <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-accent-magenta/10 rounded-full blur-[128px]"></div>
            </div>

            {/* Content */}
            <div className="relative z-20 text-center px-4 max-w-5xl mx-auto mt-16">

                {/* Rotating Cultural Text */}
                <div className="h-8 mb-4 overflow-hidden">
                    <AnimatePresence mode="wait">
                        <motion.p
                            key={rotatingWords[index]}
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: -20, opacity: 0 }}
                            transition={{ duration: 0.5 }}
                            className="text-accent-magenta font-medium text-lg tracking-[0.2em] uppercase"
                        >
                            {rotatingWords[index]}
                        </motion.p>
                    </AnimatePresence>
                </div>

                {/* Headlines */}
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-4xl md:text-6xl lg:text-7xl font-bold font-heading text-white leading-tight mb-6"
                >
                    L'Intelligence au service de<br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-green to-blue-400">
                        votre croissance.
                    </span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="text-lg md:text-xl text-brand-light/90 max-w-3xl mx-auto mb-10 font-light"
                >
                    Des solutions technologiques avancées et des stratégies sur mesure pour transformer vos défis en opportunités de réussite.
                </motion.p>

                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                >
                    <Link
                        to="/contact-us"
                        className="inline-flex items-center gap-3 bg-accent-orange hover:bg-orange-600 text-white font-bold py-4 px-10 rounded-full text-lg shadow-lg hover:shadow-orange-500/30 transition-all duration-300 transform hover:-translate-y-1"
                    >
                        Discutons de votre vision
                        <ArrowRight className="w-5 h-5" />
                    </Link>
                </motion.div>

            </div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20 animate-bounce"
            >
                <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center pt-2">
                    <div className="w-1 h-3 bg-white rounded-full" />
                </div>
            </motion.div>

        </section>
    );
};

export default Hero;
