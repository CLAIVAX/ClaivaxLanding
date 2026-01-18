import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Smartphone, TrendingUp } from 'lucide-react';

const Services = () => {
    const services = [
        {
            title: "Innovation IA",
            icon: <Brain className="w-12 h-12 text-accent-magenta" />,
            items: [
                "Workflow IA: Automatisation des processus métier.",
                "Agent IA: Assistants intelligents et Chatbots.",


            ]
        },
        {
            title: "Développement IT",
            icon: <Smartphone className="w-12 h-12 text-blue-400" />,
            items: [
                "App Development: Applications Mobile & Web.",
                "Intégration Systèmes: CRM (Odoo/SuiteCRM), ERP.",
                "Solutions Cloud sur mesure."
            ]
        },
        {
            title: "Stratégie Digitale",
            icon: <TrendingUp className="w-12 h-12 text-accent-green" />,
            items: [



                "Marketing IA: Marketing Automation & Growth.",
                "Maturité IA: Consulting et Audit."
            ]
        }
    ];

    return (
        <section id="services" className="py-24 bg-brand-blue relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold font-heading text-white mb-4">Nos Piliers d'Expertise</h2>
                    <div className="w-24 h-1 bg-accent-orange mx-auto rounded-full"></div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                            className="bg-brand-blue/50 border border-white/10 rounded-2xl p-8 hover:bg-white/5 transition-all duration-300 hover:shadow-2xl hover:border-accent-magenta/30 group"
                        >
                            <div className="mb-6 bg-white/5 w-20 h-20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                {service.icon}
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-6 group-hover:text-accent-orange transition-colors duration-300">{service.title}</h3>
                            <ul className="space-y-3">
                                {service.items.map((item, idx) => (
                                    <li key={idx} className="flex items-start text-brand-light/80">
                                        <span className="mr-2 text-accent-green">•</span>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
