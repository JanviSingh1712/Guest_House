import { motion } from "framer-motion";
import Profile from "../assets/Profile.jpeg";

export default function About() {
  return (
    <div className="bg-[#fafafa] min-h-screen px-6 md:px-24 py-20">
      {/* Title */}
      <motion.h1
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center text-3xl md:text-4xl font-light text-slate-800 mb-20"
        style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
      >
        A Note From the Owner
      </motion.h1>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center"
      >
        {/* Image */}
        <div className="flex justify-center">
          <img
            src={Profile}
            alt="Owner"
            className="w-72 h-72 object-cover rounded-full shadow-lg"
          />
        </div>

        {/* Text */}
        <div className="text-slate-700">
          <p className="text-lg mb-6 leading-relaxed">
            Hello, I’m{" "}
            <span className="font-medium text-slate-900">Ravindra Yadav</span>.
          </p>

          <p className="mb-6 leading-relaxed">
            Abhinandan Guest House is something I am personally proud of. I
            started this place with a simple goal — to build a space where
            guests feel relaxed, comfortable, and well taken care of.
          </p>

          <p className="mb-6 leading-relaxed">
            Being young and passionate about growing this business, I focus on
            improving the experience little by little — from room comfort to
            maintaining a pleasant and welcoming environment.
          </p>

          <p className="mb-10 leading-relaxed">
            Whether it’s a family stay, a small getaway, or a celebration on the
            lawn, my aim is to make sure your visit feels smooth and
            stress-free.
          </p>

          {/* Contact */}
          <div className="border-t pt-6 space-y-2 text-sm text-slate-600">
            <p>📞 +91 7355674975</p>
            <p>✉️ abhinandanguesthouse@gmail.com</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
