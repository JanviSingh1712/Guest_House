import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useParams } from "react-router-dom";
import { rooms } from "../data/rooms";
import { ProductImageCard } from "../components/ui/product-image-card";

export default function RoomDetails() {
  const { id } = useParams();
  const room = rooms.find((item) => item.id === Number(id));

  if (!room) {
    return (
      <div className="min-h-screen bg-stone-50 flex items-center justify-center px-6">
        <div className="bg-white rounded-3xl shadow-xl max-w-md w-full p-8 text-center">
          <h1 className="text-2xl font-semibold text-slate-800">Room not found</h1>
          <p className="text-slate-600 mt-3">The selected room does not exist.</p>
          <Link
            to="/rooms"
            className="inline-block mt-6 bg-emerald-700 hover:bg-emerald-800 text-white py-2 px-6 rounded-full"
          >
            Back to Rooms
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-50 px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="max-w-6xl mx-auto"
      >
        <ProductImageCard title={room.name} images={room.images} initialIndex={0} />

        <div className="bg-white rounded-3xl shadow-xl p-8 mt-8 text-center max-w-3xl mx-auto">
          <h2 className="text-2xl font-light text-slate-800 mb-4">Interested in this room?</h2>
          <p className="text-slate-600 mb-3 leading-relaxed">{room.description}</p>
          <p className="text-slate-600 mb-8 leading-relaxed">
            For availability, pricing, and personalized assistance, please contact the owner directly.
          </p>

          <Link
            to="/about"
            className="inline-block w-full bg-emerald-700
                     hover:bg-emerald-800 text-white
                     py-3 rounded-full font-medium transition"
          >
            Contact the Owner
          </Link>

          <p className="mt-6 text-sm text-slate-500">You will be redirected to the About page</p>
        </div>
      </motion.div>
    </div>
  );
}
