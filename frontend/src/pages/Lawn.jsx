import { motion } from "framer-motion";
import { lawnImages } from "../data/lawn";

export default function Lawn() {
  return (
    <div className="bg-neutral-50 min-h-screen">
      {/* HERO */}
      <div className="relative h-[60vh]">
        <img
          src={lawnImages[0].image}
          alt="Event Lawn"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10 h-full flex items-center justify-center text-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
          >
            <h1 className="text-4xl md:text-6xl font-light text-white mb-4">
              Event <span className="font-semibold text-emerald-400">Lawn</span>
            </h1>
            <p className="text-gray-200 text-lg md:text-xl">
              A beautiful space for weddings & celebrations
            </p>
          </motion.div>
        </div>
      </div>

      {/* CONTENT */}
      <div className="px-6 md:px-24 py-20">
        {/* INTRO */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center mb-20"
        >
          <h2
            className="text-3xl md:text-4xl font-semibold mb-6
                       text-slate-800"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Celebrate Your Special Moments
          </h2>

          <p className="text-slate-600 leading-relaxed">
            Our spacious and beautifully maintained lawn is ideal for weddings,
            receptions, birthdays, and family celebrations. The open layout,
            elegant lighting, and calm surroundings make every event memorable.
          </p>
        </motion.div>

        {/* FEATURES */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-24">
          {[
            { title: "Capacity", desc: "Up to 500 guests" },
            { title: "Event Types", desc: "Weddings, Parties, Receptions" },
            { title: "Ambience", desc: "Elegant & Spacious" },
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl shadow-lg p-8 text-center"
            >
              <h3 className="font-semibold text-lg mb-2 text-slate-800">
                {item.title}
              </h3>
              <p className="text-slate-600">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* LAWN GALLERY */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {lawnImages.map((item) => (
            <motion.div
              key={item.id}
              whileHover={{ scale: 1.04 }}
              transition={{ duration: 0.4 }}
              className="group relative overflow-hidden rounded-3xl shadow-xl bg-white"
            >
              <img
                src={item.image}
                alt={item.label}
                className="w-full h-72 object-cover transition duration-500 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition"></div>

              <div className="absolute bottom-4 left-4 bg-white/85 backdrop-blur px-4 py-1 rounded-full text-xs text-slate-800">
                {item.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
