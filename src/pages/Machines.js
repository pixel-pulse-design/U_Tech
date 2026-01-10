import React from 'react';
import { Table, Ruler } from 'lucide-react';

import machineTurningImg from '../assets/machine_turning.png';
import machineVmcImg from '../assets/machine_vmc.png';
import machineMillingImg from '../assets/machine_milling.png';
import machineGrindingImg from '../assets/machine_grinding.png';

const Machines = () => {
    const machines = [
        {
            name: 'CNC Turning Center - Model A',
            type: 'Turning',
            capacity: 'Dia 300mm x 500mm Length',
            accuracy: '0.005mm',
            image: machineTurningImg
        },
        {
            name: 'VMC - 3 Axis Model B',
            type: 'Milling',
            capacity: '800mm x 500mm x 500mm',
            accuracy: '0.01mm',
            image: machineVmcImg
        },
        {
            name: 'CNC Milling Center - Model C',
            type: 'Milling',
            capacity: '1000mm x 600mm x 600mm',
            accuracy: '0.008mm',
            image: machineMillingImg
        },
        {
            name: 'Precision Grinding Machine',
            type: 'Grinding',
            capacity: 'Dia 200mm x 400mm',
            accuracy: '0.002mm',
            image: machineGrindingImg
        }
    ];

    return (
        <div className="pt-24 min-h-screen bg-gray-50">
            <section className="bg-gray-900 py-16 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4 uppercase tracking-wider text-blue-500">Machine List</h1>
                    <p className="text-lg text-gray-400">Our state-of-the-art facility is equipped with high-precision international machinery.</p>
                </div>
            </section>

            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {machines.map((machine, idx) => (
                            <div key={idx} className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-2xl transition-shadow">
                                <div className="h-64 overflow-hidden">
                                    <img src={machine.image} alt={machine.name} className="w-full h-full object-cover" />
                                </div>
                                <div className="p-6 space-y-4">
                                    <div className="flex justify-between items-start">
                                        <h3 className="text-xl font-bold text-gray-900">{machine.name}</h3>
                                        <span className="bg-blue-100 text-blue-800 text-xs font-bold px-2 py-1 rounded uppercase">{machine.type}</span>
                                    </div>
                                    <div className="space-y-3 pt-2">
                                        <div className="flex items-center text-gray-600">
                                            <Table className="h-5 w-5 mr-3 text-blue-600" />
                                            <span className="text-sm font-medium">Capacity: {machine.capacity}</span>
                                        </div>
                                        <div className="flex items-center text-gray-600">
                                            <Ruler className="h-5 w-5 mr-3 text-blue-600" />
                                            <span className="text-sm font-medium">Accuracy: {machine.accuracy}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Machines;
