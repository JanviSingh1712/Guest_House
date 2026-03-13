import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import Room1 from "../assets/Room1.png";
import Room2 from "../assets/Room2.png";
import Room3 from "../assets/Room3.png";
import Room4 from "../assets/Room4.png";
import Room5 from "../assets/Room5.png";
import Room6 from "../assets/Room6.png";

// EXISTING IMAGES
import Extra1 from "../assets/Extra1.png";
import Extra2 from "../assets/Extra2.png";
import Extra3 from "../assets/Extra3.png";
import Extra4 from "../assets/Extra4.jpeg";
import Extra5 from "../assets/Extra5.jpeg";
import Extra6 from "../assets/Extra6.jpeg";

// NEW IMAGES
import Extra7 from "../assets/Extra7.jpeg";
import Extra8 from "../assets/Extra8.jpeg";
import Extra9 from "../assets/Extra9.jpeg";
import Extra10 from "../assets/Extra10.jpeg";

const images = [
  Room1,
  Extra7,
  Room2,
  Extra8,
  Room3,
  Extra9,
  Room4,
  Extra10,
  Room5,
  Room6,
  Extra4,
  Extra5,
  Extra6,
  Extra1,
  Extra2,
  Extra3,
];

export default function Gallery() {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((prev) => (prev + 1) % images.length);
  const prev = () =>
    setIndex((prev) => (prev - 1 + images.length) % images.length);

  return (
    <div className="bg-neutral-50 min-h-screen">
      {/* GALLERY HEADER */}
      <div
        className="relative h-[30vh] flex items-center justify-center"
        style={{
          backgroundImage: `url(${Extra4})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50"></div>

        {/* Text */}
        <h1
          className="relative z-10 text-3xl md:text-4xl font-light text-white tracking-wide"
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          Gallery
        </h1>
      </div>

      {/* CONTENT */}
      <div
        className="max-w-7xl mx-auto px-6 md:px-20 py-12
                grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
      >
        {/* IMAGE CAROUSEL */}
        <div className="relative">
          <motion.img
            key={index}
            src={images[index]}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="w-full h-[420px] object-cover rounded-3xl shadow-2xl"
          />

          {/* CONTROLS */}
          <button
            onClick={prev}
            className="absolute left-4 top-1/2 -translate-y-1/2
             w-11 h-11 rounded-full
             bg-white/70 backdrop-blur
             flex items-center justify-center
             text-slate-700 text-xl
             shadow-md hover:bg-white hover:scale-105
             transition"
          >
            ‹
          </button>

          <button
            onClick={next}
            className="absolute right-4 top-1/2 -translate-y-1/2
             w-11 h-11 rounded-full
             bg-white/70 backdrop-blur
             flex items-center justify-center
             text-slate-700 text-xl
             shadow-md hover:bg-white hover:scale-105
             transition"
          >
            ›
          </button>
        </div>

        {/* CREATIVE TEXT SIDE */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <h2
            className="text-3xl md:text-4xl font-light text-slate-800"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Moments That Feel Like Home
          </h2>

          <p className="text-slate-600 leading-relaxed">
            Every corner of Abhinandan Guest House is designed to feel calm,
            welcoming, and thoughtfully crafted. From peaceful rooms to warm
            interiors and open spaces, each image reflects comfort without
            excess.
          </p>

          <p className="text-slate-600 leading-relaxed">
            Whether it’s a quiet morning, a family stay, or a celebration under
            open skies, these spaces are meant to be experienced slowly and
            remembered fondly.
          </p>

          <p className="text-sm uppercase tracking-widest text-emerald-600">
            Comfort • Simplicity • Elegance
          </p>
        </motion.div>
      </div>
    </div>
  );
}
