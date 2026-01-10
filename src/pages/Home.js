import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Settings, Wrench, Cpu, Layers, ShieldCheck, Clock, Award, Factory } from 'lucide-react';
import heroImg from '../assets/hero.png';

const Home = () => {
    const highlights = [
        {
            title: 'CNC Turning',
            desc: 'High-precision turning solutions for complex cylindrical components with tight tolerances.',
            icon: <Settings className="h-8 w-8 text-blue-600" />,
        },
        {
            title: 'CNC Milling',
            desc: 'Versatile 3-axis and 4-axis milling for intricate parts across various materials.',
            icon: <Wrench className="h-8 w-8 text-blue-600" />,
        },
        {
            title: 'VMC Machining',
            desc: 'Vertical Machining Centers for high-speed, high-accuracy production of engineering components.',
            icon: <Layers className="h-8 w-8 text-blue-600" />,
        },
        {
            title: 'Precision Parts',
            desc: 'Manufacturing of custom precision components for aerospace, medical, and automotive sectors.',
            icon: <Cpu className="h-8 w-8 text-blue-600" />,
        },
    ];

    return (
        <div className="flex flex-col w-full">
            {/* Hero Section */}
            <section className="relative h-screen flex items-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src={heroImg}
                        alt="Industrial Manufacturing"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/80 to-transparent"></div>
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
                    <div className="max-w-2xl text-white space-y-6 animate-fadeIn">
                        <h2 className="text-blue-500 font-semibold tracking-widest uppercase text-sm">Precision Engineering Solutions</h2>
                        <h1 className="text-5xl md:text-7xl font-bold leading-tight">
                            Manufacturing Excellence with <span className="text-blue-500">U Tech</span>
                        </h1>
                        <p className="text-xl text-gray-300 leading-relaxed">
                            We specialize in high-precision CNC machining and custom engineering solutions, delivering quality components for global industries.
                        </p>
                        <div className="flex flex-wrap gap-4 pt-4">
                            <Link
                                to="/services"
                                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-md font-bold flex items-center transition-all transform hover:scale-105"
                            >
                                Our Services <ArrowRight className="ml-2 h-5 w-5" />
                            </Link>
                            <Link
                                to="/contact"
                                className="bg-transparent border-2 border-white/30 hover:border-white text-white px-8 py-4 rounded-md font-bold transition-all"
                            >
                                Get a Quote
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="bg-gray-100 py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        <div className="space-y-2">
                            <span className="text-4xl font-bold text-gray-900">15+</span>
                            <p className="text-gray-600 uppercase text-xs tracking-widest font-semibold">Years Experience</p>
                        </div>
                        <div className="space-y-2">
                            <span className="text-4xl font-bold text-gray-900">500+</span>
                            <p className="text-gray-600 uppercase text-xs tracking-widest font-semibold">Projects Done</p>
                        </div>
                        <div className="space-y-2">
                            <span className="text-4xl font-bold text-gray-900">50+</span>
                            <p className="text-gray-600 uppercase text-xs tracking-widest font-semibold">Global Clients</p>
                        </div>
                        <div className="space-y-2">
                            <span className="text-4xl font-bold text-gray-900">0.01mm</span>
                            <p className="text-gray-600 uppercase text-xs tracking-widest font-semibold">Precision Level</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Service Highlights */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16 space-y-4">
                        <h2 className="text-blue-600 font-bold uppercase tracking-widest text-sm">What We Do</h2>
                        <h3 className="text-4xl font-bold text-gray-900">Our Core Expertise</h3>
                        <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {highlights.map((item, idx) => (
                            <div
                                key={idx}
                                className="group p-8 border border-gray-100 rounded-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 bg-white"
                            >
                                <div className="mb-6 p-3 bg-blue-50 w-fit rounded-lg group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                    {React.cloneElement(item.icon, { className: "h-8 w-8 group-hover:text-white transition-colors" })}
                                </div>
                                <h4 className="text-xl font-bold text-gray-900 mb-4">{item.title}</h4>
                                <p className="text-gray-600 mb-6 leading-relaxed">{item.desc}</p>
                                <Link to="/services" className="text-blue-600 font-semibold flex items-center hover:text-blue-800 transition-colors">
                                    Learn More <ArrowRight className="ml-1 h-4 w-4" />
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="py-24 bg-gray-900 text-white overflow-hidden relative">
                <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-600/10 skew-x-12 transform translate-x-20"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div className="space-y-8">
                            <div className="space-y-4">
                                <h2 className="text-blue-500 font-bold uppercase tracking-widest text-sm">Why Us</h2>
                                <h3 className="text-4xl font-bold">Uncompromising Quality & Precision</h3>
                                <p className="text-gray-400 text-lg leading-relaxed">
                                    With over 15 years in the industry, U Tech Engineering has built a reputation for delivering excellence. We combine state-of-the-art machinery with expert craftsmanship.
                                </p>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                {[
                                    { title: 'Quality Assurance', icon: <ShieldCheck />, desc: 'ISO certified processes' },
                                    { title: 'Timely Delivery', icon: <Clock />, desc: 'Meet every deadline' },
                                    { title: 'Expert Team', icon: <Award />, desc: 'Skilled engineers' },
                                    { title: 'Advanced Tech', icon: <Settings />, desc: 'Latest CNC machines' },
                                ].map((feature, i) => (
                                    <div key={i} className="flex items-start space-x-4">
                                        <div className="text-blue-500 mt-1">{feature.icon}</div>
                                        <div>
                                            <h5 className="font-bold">{feature.title}</h5>
                                            <p className="text-sm text-gray-500">{feature.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="relative">
                            <div className="aspect-square bg-blue-600/20 rounded-3xl p-8 border border-white/10">
                                <div className="w-full h-full bg-gray-800 rounded-2xl flex items-center justify-center p-12 text-center">
                                    <div className="space-y-6">
                                        <Factory className="h-20 w-20 text-blue-500 mx-auto" />
                                        <h4 className="text-2xl font-bold italic">"Precision is not just our goal, it's our standard."</h4>
                                        <p className="text-gray-400">— Founder, U Tech Engineering</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Call to Action */}
            <section className="py-20 bg-blue-600">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white space-y-8">
                    <h2 className="text-3xl md:text-5xl font-bold">Ready to Start Your Next Project?</h2>
                    <p className="text-xl text-blue-100 max-w-2xl mx-auto">
                        Contact us today for a free consultation and quote on your precision engineering requirements.
                    </p>
                    <Link
                        to="/contact"
                        className="inline-block bg-white text-blue-600 px-10 py-4 rounded-md font-bold text-lg hover:bg-gray-100 transition-all shadow-xl"
                    >
                        Contact Our Experts
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default Home;
