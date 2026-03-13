import { rooms } from "../data/rooms";
import { motion } from "framer-motion";
import RoomCard from "../components/RoomCard";

export default function Rooms() {
  return (
    <div className="bg-stone-50 min-h-screen">
      {/* MINI HERO */}
      <div className="relative h-[38vh]">
        <img
          src="https://images.unsplash.com/photo-1505691938895-1758d7feb511"
          alt="Rooms"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/55"></div>

        <div className="relative z-10 h-full flex items-center justify-center text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-light text-white tracking-wide"
          >
            Our <span className="font-semibold text-emerald-400">Rooms</span>
          </motion.h1>
        </div>
      </div>

      {/* CONTENT */}
      <div className="px-6 md:px-24 pt-14 pb-24">
        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center text-sm uppercase tracking-[0.3em]
                     text-amber-600 mb-16"
        >
          Designed for Comfort & Elegance
        </motion.p>

        {/* ROOM CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {rooms.map((room) => (
            <RoomCard key={room.id} room={room} />
          ))}
        </div>
      </div>
    </div>
  );
}
