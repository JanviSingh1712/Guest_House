import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function RoomCard({ room }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      whileHover={{ y: -8 }}
      className="rounded-2xl shadow-xl overflow-hidden bg-white border border-slate-200"
    >
      <Link to={`/rooms/${room.id}`} className="relative block group">
        <img src={room.image} alt={room.name} className="h-60 w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent" />
        <span className="absolute top-3 right-3 text-[11px] sm:text-xs font-medium tracking-wide bg-white/90 text-slate-900 px-3 py-1 rounded-full">
          Click to see more images
        </span>
      </Link>

      <div className="p-5">
        <h2 className="text-xl font-semibold">{room.name}</h2>
        <p className="text-slate-600 mt-2 leading-relaxed text-sm">{room.description}</p>

        <Link
          to={`/rooms/${room.id}`}
          className="inline-block mt-4 text-white bg-green-600 px-4 py-2 rounded-full hover:bg-green-700 transition"
        >
          View Gallery
        </Link>
      </div>
    </motion.div>
  );
}
