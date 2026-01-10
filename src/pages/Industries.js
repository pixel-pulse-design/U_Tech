import React from 'react';
import { Car, Plane, Droplets, HardHat, Zap, Container } from 'lucide-react';

const Industries = () => {
    const industries = [
        { name: 'Automotive', icon: <Car />, desc: 'Manufacturing precision engine components, transmission parts, and structural assemblies.' },
        { name: 'Aerospace', icon: <Plane />, desc: 'High-tolerance components in aircraft alloys, strictly adhering to safety standards.' },
        { name: 'Oil & Gas', icon: <Droplets />, desc: 'Heavy-duty parts for extraction and refining equipment that withstand extreme environments.' },
        { name: 'Infrastructure', icon: <HardHat />, desc: 'Structural components and specialized fasteners for large-scale engineering projects.' },
        { name: 'Renewable Energy', icon: <Zap />, desc: 'Precision parts for wind turbines, solar trackers, and energy storage systems.' },
        { name: 'Logistics', icon: <Container />, desc: 'Components for automated warehouse systems and heavy transport machinery.' }
    ];

    return (
        <div className="pt-24 min-h-screen bg-white">
            <section className="bg-gray-900 py-16 text-white text-center">
                <h1 className="text-4xl font-bold uppercase tracking-widest text-blue-500">Industries Served</h1>
                <p className="mt-4 text-gray-400">Delivering precision across diverse sectors worldwide.</p>
            </section>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 text-center">
                    {industries.map((industry, i) => (
                        <div key={i} className="group p-10 border border-gray-100 rounded-2xl hover:bg-blue-600 hover:text-white transition-all transform hover:-translate-y-2 shadow-sm hover:shadow-2xl">
                            <div className="inline-block p-4 bg-blue-50 rounded-xl text-blue-600 group-hover:bg-white/20 group-hover:text-white mb-6">
                                {React.cloneElement(industry.icon, { className: "h-12 w-12" })}
                            </div>
                            <h3 className="text-2xl font-bold mb-4">{industry.name}</h3>
                            <p className="text-gray-600 group-hover:text-blue-50">
                                {industry.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Industries;
