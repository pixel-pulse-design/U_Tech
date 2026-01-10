import React from 'react';
import { Settings, Wrench, Layers, Cpu, Wrench as JobTool, ShieldCheck, Zap, BarChart } from 'lucide-react';

import cncTurningImg from '../assets/cnc_turning.png';
import cncMillingImg from '../assets/cnc_milling.png';
import vmcMachiningImg from '../assets/vmc_machining.png';
import precisionPartsImg from '../assets/precision_parts.png';
import jobWorkImg from '../assets/job_work.png';

const Services = () => {
    const services = [
        {
            title: 'CNC Turning',
            desc: 'Our high-precision CNC turning centers deliver exceptional accuracy for cylindrical parts. We handle complex geometries, threading, and boring with tolerances as tight as 0.01mm.',
            icon: <Settings className="h-10 w-10" />,
            features: ['Cylindrical components', 'Complex geometries', 'Exceptional surface finish'],
            image: cncTurningImg
        },
        {
            title: 'CNC Milling',
            desc: 'Equipped with 3 and 4-axis milling capabilities, we produce intricate components with high repeatability. Ideal for prismatic parts in various materials from aluminum to specialized alloys.',
            icon: <Wrench className="h-10 w-10" />,
            features: ['3 & 4 Axis capabilities', 'High repeatability', 'Prismatic components'],
            image: cncMillingImg
        },
        {
            title: 'VMC Machining',
            desc: 'Our Vertical Machining Centers (VMC) provide high-speed and high-precision production. Perfect for drilling, tapping, and heavy-duty milling of engineering parts.',
            icon: <Layers className="h-10 w-10" />,
            features: ['High-speed production', 'Heavy-duty milling', 'Precision drilling'],
            image: vmcMachiningImg
        },
        {
            title: 'Precision Parts Manufacturing',
            desc: 'Specialized manufacturing of custom precision parts designed to meet specific industry standards. We serve aerospace, medical device, and defense sectors.',
            icon: <Cpu className="h-10 w-10" />,
            features: ['Custom design support', 'Material traceability', 'Quality certified'],
            image: precisionPartsImg
        },
        {
            title: 'Job Work',
            desc: 'Reliable and cost-effective job work services for various industrial components. Whether it is a prototype or bulk production, we deliver on time.',
            icon: <JobTool className="h-10 w-10" />,
            features: ['Prototype development', 'Bulk production', 'Cost-effective solutions'],
            image: jobWorkImg
        }
    ];

    return (
        <div className="pt-24 min-h-screen bg-gray-50">
            {/* Page Header */}
            <section className="bg-gray-900 py-20 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4 uppercase tracking-wider text-blue-500">Our Services</h1>
                    <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
                    <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                        Comprehensive engineering and manufacturing solutions tailored to your precision requirements.
                    </p>
                </div>
            </section>

            {/* Services Grid */}
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 gap-16">
                        {services.map((service, idx) => (
                            <div
                                key={idx}
                                className={`flex flex-col lg:flex-row gap-12 items-center ${idx % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
                            >
                                {/* Image side */}
                                <div className="w-full lg:w-1/2 group overflow-hidden rounded-2xl shadow-xl">
                                    <img
                                        src={service.image}
                                        alt={service.title}
                                        className="w-full h-[400px] object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                </div>

                                {/* Content side */}
                                <div className="w-full lg:w-1/2 space-y-6">
                                    <div className="flex items-center space-x-4">
                                        <div className="p-3 bg-blue-600 text-white rounded-lg shadow-lg">
                                            {service.icon}
                                        </div>
                                        <h2 className="text-3xl font-bold text-gray-900">{service.title}</h2>
                                    </div>
                                    <p className="text-lg text-gray-600 leading-relaxed">
                                        {service.desc}
                                    </p>
                                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                                        {service.features.map((feature, i) => (
                                            <li key={i} className="flex items-center space-x-2">
                                                <Zap className="h-5 w-5 text-blue-600" />
                                                <span className="font-semibold text-gray-700">{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Quality Standards Section */}
            <section className="bg-white py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-blue-600 rounded-3xl p-12 text-white overflow-hidden relative shadow-2xl">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32"></div>
                        <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
                            <div className="space-y-4">
                                <ShieldCheck className="h-12 w-12 mx-auto" />
                                <h4 className="text-2xl font-bold">100% Quality Assurance</h4>
                                <p className="text-blue-100">Every part undergoes rigorous inspection before delivery.</p>
                            </div>
                            <div className="space-y-4">
                                <BarChart className="h-12 w-12 mx-auto" />
                                <h4 className="text-2xl font-bold">Advanced Metrology</h4>
                                <p className="text-blue-100">Using state-of-the-art measuring equipment for accuracy.</p>
                            </div>
                            <div className="space-y-4">
                                <Settings className="h-12 w-12 mx-auto" />
                                <h4 className="text-2xl font-bold">Material Traceability</h4>
                                <p className="text-blue-100">Full certification provided for all materials used.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Services;
