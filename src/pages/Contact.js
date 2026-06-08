import React, { useState } from 'react';
import { Mail, Phone, MapPin, Upload, Send, CheckCircle } from 'lucide-react';

const Contact = () => {
    const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
    const [submitted, setSubmitted] = useState(false);
    const [errors, setErrors] = useState({});

    const validate = () => {
        let newErrors = {};
        if (!formData.name) newErrors.name = 'Name is required';
        if (!formData.email) newErrors.email = 'Email is required';
        else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
        if (!formData.message) newErrors.message = 'Message is required';
        return newErrors;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const newErrors = validate();
        if (Object.keys(newErrors).length === 0) {
            setSubmitted(true);
            setFormData({ name: '', email: '', phone: '', message: '' });
        } else {
            setErrors(newErrors);
        }
    };

    return (
        <div className="pt-24 min-h-screen bg-gray-50 pb-20">
            <section className="bg-gray-900 py-16 text-white text-center">
                <h1 className="text-4xl font-bold uppercase tracking-widest text-blue-500">Get In Touch</h1>
                <p className="mt-4 text-gray-400">Request a quote or ask any technical query.</p>
            </section>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-white rounded-3xl overflow-hidden shadow-2xl">
                    {/* Contact Details */}
                    <div className="p-12 bg-blue-600 text-white space-y-8">
                        <h2 className="text-3xl font-bold">Contact Information</h2>
                        <p className="text-blue-100">Our team will get back to you within 24 hours.</p>

                        <div className="space-y-6 pt-6">
                            <div className="flex items-center space-x-4">
                                <div className="bg-white/10 p-4 rounded-xl text-white"><Phone /></div>
                                <div><p className="text-blue-100 text-sm">Call Us</p><p className="font-bold">+91 98765 43210</p></div>
                            </div>
                            <div className="flex items-center space-x-4">
                                <div className="bg-white/10 p-4 rounded-xl text-white"><Mail /></div>
                                <div><p className="text-blue-100 text-sm">Email Us</p><p className="font-bold">info@utech-engineering.com</p></div>
                            </div>
                            <div className="flex items-center space-x-4">
                                <div className="bg-white/10 p-4 rounded-xl text-white"><MapPin /></div>
                                <div><p className="text-blue-100 text-sm">Location</p><p className="font-bold">99 Neptun Ind. Park, S.P. Ring Road, Odhav, Ahmedabad-382415</p></div>
                            </div>
                        </div>
                    </div>

                    {/* Form */}
                    <div className="p-12">
                        {submitted ? (
                            <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                                <CheckCircle className="h-16 w-16 text-green-500" />
                                <h3 className="text-2xl font-bold text-gray-900">Message Sent!</h3>
                                <p className="text-gray-600">Thank you for reaching out. We will contact you soon.</p>
                                <button onClick={() => setSubmitted(false)} className="text-blue-600 font-bold hover:underline">Send another message</button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <div className="space-y-1">
                                        <label className="text-sm font-bold text-gray-700">Full Name</label>
                                        <input
                                            type="text"
                                            placeholder="John Doe"
                                            className={`w-full p-3 rounded-lg border ${errors.name ? 'border-red-500' : 'border-gray-200'} focus:ring-2 focus:ring-blue-500 outline-none`}
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-sm font-bold text-gray-700">Email Address</label>
                                        <input
                                            type="email"
                                            placeholder="john@example.com"
                                            className={`w-full p-3 rounded-lg border ${errors.email ? 'border-red-500' : 'border-gray-200'} focus:ring-2 focus:ring-blue-500 outline-none`}
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <div className="space-y-1">
                                    <label className="text-sm font-bold text-gray-700">Drawing/File (Optional)</label>
                                    <div className="border-2 border-dashed border-gray-200 rounded-lg p-6 text-center cursor-pointer hover:bg-gray-50 transition-colors">
                                        <Upload className="h-8 w-8 text-blue-500 mx-auto mb-2" />
                                        <p className="text-sm text-gray-500">Upload your parts drawing (PDF, STEP, SolidWorks)</p>
                                    </div>
                                </div>

                                <div className="space-y-1">
                                    <label className="text-sm font-bold text-gray-700">Message</label>
                                    <textarea
                                        rows="4"
                                        placeholder="Tell us about your project..."
                                        className={`w-full p-3 rounded-lg border ${errors.message ? 'border-red-500' : 'border-gray-200'} focus:ring-2 focus:ring-blue-500 outline-none`}
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    ></textarea>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full bg-blue-600 text-white font-bold py-4 rounded-lg flex items-center justify-center space-x-2 hover:bg-blue-700 active:scale-95 transition-all shadow-lg"
                                >
                                    <Send className="h-5 w-5" /> <span>Submit Request</span>
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
