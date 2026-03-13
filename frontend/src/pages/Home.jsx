import { Hero } from "../components/ui/animated-hero";
import { ExpandingCards } from "../components/ui/expanding-cards";
import { rooms } from "../data/rooms";
import { BedDouble, Sparkles, LampDesk, Hotel, Gem, Stars } from "lucide-react";

export default function Home() {
  const roomIcons = [BedDouble, Sparkles, LampDesk, Hotel, Gem, Stars];

  const roomItems = rooms.map((room, index) => {
    const Icon = roomIcons[index % roomIcons.length];
    return {
      id: room.id,
      title: room.name,
      description: room.description,
      imgSrc: room.image,
      icon: <Icon size={22} />,
      linkHref: `/rooms/${room.id}`,
    };
  });

  return (
    <div className="bg-stone-50">
      {/* Hero Section */}
      <Hero />

      <section className="px-4 py-16 md:px-10 lg:px-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-amber-600">
              Room Collection
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-slate-900 md:text-4xl">
              Choose Your Perfect Room Type
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 md:text-base">
              Hover or tap a card to preview each room type, then open full details and gallery.
            </p>
          </div>

          <div className="flex justify-center">
            <ExpandingCards items={roomItems} defaultActiveIndex={0} />
          </div>
        </div>
      </section>
      
      {/* Original Hero Section - Commented out for now */}
      {/* <div className="h-screen relative overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2000&auto=format&fit=crop)",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 h-full flex items-center justify-center text-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="max-w-4xl"
          >
            <h1
              className="text-4xl md:text-6xl font-semibold text-white mb-4"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              अभिनंदन गेस्ट हाउस
            </h1>
            <h2 className="text-xl md:text-3xl text-emerald-400 mb-6">
              Abhinandan Guest House & Party Lawn
            </h2>
            <p className="text-gray-200 text-base md:text-lg mb-10 leading-relaxed">
              Comfort, elegance, and peaceful stays with thoughtfully designed
              rooms and a beautiful event lawn.
            </p>
            <div className="flex justify-center gap-6 flex-wrap">
              <Link
                to="/rooms"
                className="bg-emerald-600 hover:bg-emerald-700 text-white
                           px-8 py-3 rounded-full text-lg transition shadow-lg"
              >
                Explore Rooms
              </Link>
              <Link
                to="/lawn"
                className="border border-white/70 text-white px-8 py-3
                           rounded-full text-lg hover:bg-white hover:text-black transition"
              >
                View Lawn
              </Link>
            </div>
          </motion.div>
        </div>
      </div> */}
    </div>
  );
}
