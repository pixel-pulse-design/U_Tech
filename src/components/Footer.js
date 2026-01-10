import React from 'react';
import { Link } from 'react-router-dom';
import { Factory, Phone, Mail, MapPin, Linkedin, Facebook, Twitter } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-gray-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Company Info */}
                    <div className="space-y-4">
                        <div className="flex items-center space-x-2">
                            <Factory className="h-8 w-8 text-blue-500" />
                            <span className="text-xl font-bold uppercase tracking-wider text-white">
                                U Tech Engineering
                            </span>
                        </div>
                        <p className="text-sm leading-relaxed">
                            Leading provider of high-precision CNC machining and manufacturing solutions. Committed to quality, precision, and timely delivery.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="text-gray-400 hover:text-white transition-colors"><Linkedin className="h-5 w-5" /></a>
                            <a href="#" className="text-gray-400 hover:text-white transition-colors"><Facebook className="h-5 w-5" /></a>
                            <a href="#" className="text-gray-400 hover:text-white transition-colors"><Twitter className="h-5 w-5" /></a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-white font-semibold mb-4 uppercase tracking-wider">Quick Links</h3>
                        <ul className="space-y-2 text-sm">
                            <li><Link to="/" className="hover:text-blue-400 transition-colors">Home</Link></li>
                            <li><Link to="/about" className="hover:text-blue-400 transition-colors">About Us</Link></li>
                            <li><Link to="/services" className="hover:text-blue-400 transition-colors">Our Services</Link></li>
                            <li><Link to="/machines" className="hover:text-blue-400 transition-colors">Machine List</Link></li>
                            <li><Link to="/contact" className="hover:text-blue-400 transition-colors">Contact Us</Link></li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h3 className="text-white font-semibold mb-4 uppercase tracking-wider">Our Services</h3>
                        <ul className="space-y-2 text-sm">
                            <li><Link to="/services" className="hover:text-blue-400 transition-colors">CNC Turning</Link></li>
                            <li><Link to="/services" className="hover:text-blue-400 transition-colors">CNC Milling</Link></li>
                            <li><Link to="/services" className="hover:text-blue-400 transition-colors">VMC Machining</Link></li>
                            <li><Link to="/services" className="hover:text-blue-400 transition-colors">Precision Parts</Link></li>
                            <li><Link to="/services" className="hover:text-blue-400 transition-colors">Job Work</Link></li>
                        </ul>
                    </div>

                    {/* Contact Details */}
                    <div>
                        <h3 className="text-white font-semibold mb-4 uppercase tracking-wider">Contact Info</h3>
                        <ul className="space-y-4 text-sm">
                            <li className="flex items-start space-x-3">
                                <MapPin className="h-5 w-5 text-blue-500 shrink-0" />
                                <span>Plot No. 123, Industrial Area Phase II, Mohali, Punjab 160062</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <Phone className="h-5 w-5 text-blue-500 shrink-0" />
                                <span>+91 98765 43210</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <Mail className="h-5 w-5 text-blue-500 shrink-0" />
                                <span>info@utech-engineering.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-800 mt-12 pt-8 text-center text-xs">
                    <p>© {new Date().getFullYear()} U Tech Engineering. All rights reserved. Designed for Excellence.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
