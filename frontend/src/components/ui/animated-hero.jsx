import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { MoveRight, PhoneCall } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { SpecialText } from "./special-text";

function Hero() {
  const [titleNumber, setTitleNumber] = useState(0);
  const titles = useMemo(
    () => ["Comfortable", "Elegant", "Peaceful", "Beautiful", "Luxurious"],
    [],
  );

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (titleNumber === titles.length - 1) {
        setTitleNumber(0);
      } else {
        setTitleNumber(titleNumber + 1);
      }
    }, 2000);
    return () => clearTimeout(timeoutId);
  }, [titleNumber, titles]);

  return (
    <div className="h-screen relative overflow-hidden">
      {/* BACKGROUND IMAGE */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2000&auto=format&fit=crop)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/60" />

      {/* CONTENT */}
      <div className="relative z-10 h-full flex items-center justify-center text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="max-w-4xl"
        >
          {/* Animated Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mb-8 flex justify-center"
          >
            <div className="flex items-center text-white text-lg font-medium gap-2">
              Welcome to
              <SpecialText
                className="text-white text-lg font-medium"
                speed={30}
                delay={0.5}
              >
                Abhinandan
              </SpecialText>
              <MoveRight className="w-4 h-4 text-white" />
            </div>
          </motion.div>

          {/* Main Title with Animation */}
          <h1
            className="text-4xl md:text-6xl font-semibold text-white mb-4 text-center"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              अभिनंदन गेस्ट हाउस
            </motion.span>
          </h1>

          {/* Animated Subtitle */}
          <h2 className="text-xl md:text-3xl text-emerald-400 mb-6 text-center">
            <span className="relative flex w-full justify-center overflow-hidden text-center md:pb-2">
              Abhinandan Guest House & Party Lawn -
              <span className="relative flex w-full justify-center overflow-hidden text-center">
                &nbsp;
                {titles.map((title, index) => (
                  <motion.span
                    key={index}
                    className="absolute font-semibold"
                    initial={{ opacity: 0, y: "-100" }}
                    transition={{ type: "spring", stiffness: 50 }}
                    animate={
                      titleNumber === index
                        ? {
                            y: 0,
                            opacity: 1,
                          }
                        : {
                            y: titleNumber > index ? -150 : 150,
                            opacity: 0,
                          }
                    }
                  >
                    {title}
                  </motion.span>
                ))}
              </span>
            </span>
          </h2>

          {/* Description */}
          <motion.p
            className="text-gray-200 text-base md:text-lg mb-10 leading-relaxed text-center max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            Comfort, elegance, and peaceful stays with thoughtfully designed
            rooms and a beautiful event lawn.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            className="flex justify-center gap-6 flex-wrap mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
          >
            <Link
              to="/rooms"
              className="bg-emerald-600 hover:bg-emerald-700 text-white
                         px-8 py-3 rounded-full text-lg transition shadow-lg transform hover:scale-105"
            >
              Explore Rooms
            </Link>

            <Link
              to="/lawn"
              className="border border-white/70 text-white px-8 py-3
                         rounded-full text-lg hover:bg-white hover:text-black transition transform hover:scale-105"
            >
              View Lawn
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

export { Hero };
