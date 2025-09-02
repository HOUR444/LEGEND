import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Ticket, Play } from "lucide-react";

const HEROES = [
  {
    id: "h1",
    title: "Feel Every Frame",
    tagline: "Laser projectors • 4DX • Dolby Atmos",
    image: "https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?q=80&w=1960&auto=format&fit=crop",
  },
  {
    id: "h2",
    title: "Blockbusters Are Back",
    tagline: "Grab your tickets for this week's hottest releases",
    image: "https://images.unsplash.com/photo-1517602302552-471fe67acf66?q=80&w=1960&auto=format&fit=crop",
  },
];

export default function Hero() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIndex(i => (i + 1) % HEROES.length), 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative pt-16">
      <div className="h-[60vh] relative overflow-hidden">
        <AnimatePresence initial={false}>
          {HEROES.map((h, i) => i === index && (
            <motion.div key={h.id}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${h.image})` }}
            >
              <div className="absolute inset-0 bg-black/40"></div>
              <div className="relative z-10 max-w-4xl mx-auto p-8 text-white">
                <h1 className="text-3xl md:text-5xl font-bold">{h.title}</h1>
                <p className="mt-2 text-lg">{h.tagline}</p>
                <div className="mt-5 flex gap-3">
                  <button className="flex items-center bg-red-600 px-4 py-2 rounded">
                    <Ticket className="mr-2" /> Book Tickets
                  </button>
                  <button className="flex items-center border px-4 py-2 rounded border-white">
                    <Play className="mr-2" /> Watch Trailer
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}
