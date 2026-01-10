import React from 'react';
import { Award, Compass, Heart, Users } from 'lucide-react';

const About = () => {
    return (
        <div className="pt-24 min-h-screen bg-gray-50">
            <section className="bg-gray-900 py-16 text-white text-center">
                <h1 className="text-4xl font-bold uppercase tracking-widest text-blue-500">Our Story</h1>
                <p className="mt-4 text-gray-400">Pioneers in high-precision engineering since 2008.</p>
            </section>

            <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div className="space-y-6">
                        <h2 className="text-3xl font-bold text-gray-900">Precision and Integrity</h2>
                        <p className="text-lg text-gray-600 leading-relaxed">
                            U Tech Engineering was founded with a single mission: to provide the highest quality manufacturing solutions to local and global industries. Starting as a small workshop with just two CNC machines, we have grown into a multi-facility enterprise known for our uncompromising standards.
                        </p>
                        <p className="text-lg text-gray-600 leading-relaxed">
                            Our strength lies in our people and our technology. We invest heavily in training our engineers and maintaining a fleet of modern, efficient machines to ensure every part we ship is a testament to our excellence.
                        </p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="p-8 bg-white shadow-lg rounded-2xl text-center space-y-2">
                            <Compass className="h-10 w-10 text-blue-600 mx-auto" />
                            <h4 className="font-bold">Our Vision</h4>
                            <p className="text-xs text-gray-500 uppercase">To lead engineering innovation globally.</p>
                        </div>
                        <div className="p-8 bg-blue-600 shadow-lg rounded-2xl text-center text-white space-y-2">
                            <Heart className="h-10 w-10 text-white mx-auto" />
                            <h4 className="font-bold">Our Mission</h4>
                            <p className="text-xs text-blue-100 uppercase">Unmatched quality in every part.</p>
                        </div>
                        <div className="p-8 bg-gray-900 shadow-lg rounded-2xl text-center text-white space-y-2">
                            <Users className="h-10 w-10 text-blue-500 mx-auto" />
                            <h4 className="font-bold">Our Team</h4>
                            <p className="text-xs text-gray-400 uppercase">Expertise and Dedication.</p>
                        </div>
                        <div className="p-8 bg-white shadow-lg rounded-2xl text-center space-y-2">
                            <Award className="h-10 w-10 text-blue-600 mx-auto" />
                            <h4 className="font-bold">Our Values</h4>
                            <p className="text-xs text-gray-500 uppercase">Integrity, Precision, Growth.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
