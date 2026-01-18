import React from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, MessageSquare, Rocket } from 'lucide-react';

const Approach = () => {
    const steps = [
        {
            id: 1,
            title: "Vous avez un défi ?",
            desc: "Chaque projet commence par une problématique ou une opportunité.",
            icon: <Lightbulb className="w-8 h-8" />
        },
        {
            id: 2,
            title: "Partagez votre vision",
            desc: "Nous analysons vos besoins et définissons la stratégie optimale et développons rapidement un prototype.",
            icon: <MessageSquare className="w-8 h-8" />
        },
        {
            id: 3,
            title: "Nous réalisons votre solution",
            desc: "Développement rapide et itératif pour valider et lancer votre solution.",
            icon: <Rocket className="w-8 h-8" />
        }
    ];

    return (
        <section id="approach" className="py-24 bg-gradient-to-b from-brand-blue to-black text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold font-heading mb-4">De l'Idée au Prototype</h2>
                    <p className="text-xl text-brand-light/80">Notre méthodologie pour une exécution rapide.</p>
                </motion.div>

                <div className="relative">
                    {/* Connector Line (Desktop) */}
                    <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-white/10 -translate-y-1/2 z-0"></div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
                        {steps.map((step, index) => (
                            <motion.div
                                key={step.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.3 }}
                                className="flex flex-col items-center text-center bg-brand-blue md:bg-transparent p-6 rounded-xl border border-white/5 md:border-none"
                            >
                                <div className="w-20 h-20 rounded-full bg-accent-orange flex items-center justify-center text-white mb-6 shadow-lg shadow-orange-500/20 relative">
                                    {step.icon}
                                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-white text-brand-blue rounded-full flex items-center justify-center font-bold font-heading">
                                        {step.id}
                                    </div>
                                </div>
                                <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                                <p className="text-brand-light/70">{step.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Approach;
