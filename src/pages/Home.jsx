import React from 'react';
import Hero from '../components/home/Hero';
import Services from '../components/home/Services';
import Approach from '../components/home/Approach';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const Home = () => {
    return (
        <div className="bg-brand-blue min-h-screen text-white">
            <Navbar />
            <Hero />
            <Services />
            <Approach />
            <Footer />
        </div>
    );
};

export default Home;
