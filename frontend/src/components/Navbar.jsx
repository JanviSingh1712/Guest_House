import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const location = useLocation();
  const [showNav, setShowNav] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Rooms", path: "/rooms" },
    { name: "Lawn", path: "/lawn" },
    { name: "Gallery", path: "/gallery" },
    { name: "About", path: "/about" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setShowNav(!(currentScrollY > lastScrollY && currentScrollY > 80));
      setLastScrollY(currentScrollY);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <AnimatePresence>
      {showNav && (
        <motion.nav
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -80, opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed top-0 left-0 right-0 z-50
                     backdrop-blur-md bg-white/80 border-b border-black/5"
        >
          <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex justify-between items-center">
            {/* BRAND */}
            <h1
              className="text-2xl md:text-3xl cursor-pointer"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              <span className="text-emerald-800 font-semibold">Abhinandan</span>{" "}
              <span className="text-slate-600 font-light text-lg md:text-xl">
                Party Lawn
              </span>
            </h1>

            {/* DESKTOP LINKS */}
            <div className="hidden md:flex gap-10">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className="relative group"
                  >
                    <span
                      className={`text-sm uppercase tracking-wide
                        ${
                          isActive
                            ? "text-emerald-700 font-semibold"
                            : "text-slate-700 hover:text-emerald-700"
                        }`}
                    >
                      {link.name}
                    </span>
                    <span
                      className={`absolute left-0 -bottom-1 h-[2px] bg-emerald-600
                        transition-all duration-300
                        ${isActive ? "w-full" : "w-0 group-hover:w-full"}`}
                    />
                  </Link>
                );
              })}
            </div>

            {/* MOBILE MENU BUTTON */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden text-slate-800"
            >
              {menuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>

          {/* MOBILE MENU */}
          <AnimatePresence>
            {menuOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="md:hidden bg-white/95 backdrop-blur border-t"
              >
                <div className="flex flex-col items-center py-6 gap-5">
                  {navLinks.map((link) => (
                    <Link
                      key={link.path}
                      to={link.path}
                      onClick={() => setMenuOpen(false)}
                      className={`text-sm uppercase tracking-wide
                        ${
                          location.pathname === link.path
                            ? "text-emerald-700 font-semibold"
                            : "text-slate-700"
                        }`}
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
