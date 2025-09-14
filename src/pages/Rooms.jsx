import React, { useState } from 'react';
import { motion } from 'framer-motion';
import RoomCard from '../components/RoomCard';
import { Sofa, Bed, ChefHat, Car, TreePine, Dumbbell } from 'lucide-react';

const Rooms = () => {
  const [rooms, setRooms] = useState([
    {
      id: 1,
      name: 'Living Room',
      icon: Sofa,
      devices: 4,
      activeDevices: 2,
      temperature: '22°C',
      devices_list: ['Smart TV', 'Sound System', 'Smart Lights', 'Air Purifier']
    },
    {
      id: 2,
      name: 'Bedroom',
      icon: Bed,
      devices: 3,
      activeDevices: 1,
      temperature: '20°C',
      devices_list: ['Smart Fan', 'Bedside Lamp', 'Air Conditioner']
    },
    {
      id: 3,
      name: 'Kitchen',
      icon: ChefHat,
      devices: 5,
      activeDevices: 3,
      temperature: '24°C',
      devices_list: ['Smart Refrigerator', 'Coffee Machine', 'Microwave', 'Dishwasher', 'Smart Lights']
    },
    {
      id: 4,
      name: 'Garage',
      icon: Car,
      devices: 2,
      activeDevices: 0,
      temperature: '18°C',
      devices_list: ['Garage Door', 'Security Camera']
    },
    {
      id: 5,
      name: 'Garden',
      icon: TreePine,
      devices: 3,
      activeDevices: 2,
      temperature: '26°C',
      devices_list: ['Sprinkler System', 'Outdoor Lights', 'Pool Heater']
    },
    {
      id: 6,
      name: 'Home Gym',
      icon: Dumbbell,
      devices: 3,
      activeDevices: 1,
      temperature: '21°C',
      devices_list: ['Smart Mirror', 'Air Conditioner', 'Sound System']
    },
  ]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto"
    >
      {/* Header */}
      <div className="mb-8">
        <motion.h2 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="text-3xl font-bold text-textPrimary mb-2"
        >
          Room Control 🏠
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="text-textSecondary"
        >
          Manage devices in each room of your smart home
        </motion.p>
      </div>

      {/* Summary Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white/70 backdrop-blur-md rounded-2xl p-6 shadow-xl border border-white/20 mb-8"
      >
        <div className="grid grid-cols-3 gap-6">
          <div className="text-center">
            <p className="text-2xl font-bold text-primary">{rooms.length}</p>
            <p className="text-sm text-textSecondary">Total Rooms</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-secondary">
              {rooms.reduce((sum, room) => sum + room.devices, 0)}
            </p>
            <p className="text-sm text-textSecondary">Total Devices</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-success">
              {rooms.reduce((sum, room) => sum + room.activeDevices, 0)}
            </p>
            <p className="text-sm text-textSecondary">Active Now</p>
          </div>
        </div>
      </motion.div>

      {/* Rooms Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {rooms.map((room, index) => (
          <motion.div
            key={room.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + index * 0.1 }}
          >
            <RoomCard room={room} />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default Rooms;