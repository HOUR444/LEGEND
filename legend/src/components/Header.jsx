import { Menu, X, MapPin, Ticket, User } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full bg-white shadow z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4 h-16">
        <div className="flex items-center gap-4">
          <button className="md:hidden" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X /> : <Menu />}
          </button>
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-red-600 to-rose-400"></div>
            <span className="font-bold text-xl">Legend Cinema</span>
          </div>
        </div>

        <nav className="hidden md:flex gap-6 text-sm font-medium">
          <a href="#now" className="hover:text-red-600">Now Showing</a>
          <a href="#soon" className="hover:text-red-600">Coming Soon</a>
          <a href="#showtimes" className="hover:text-red-600">Showtimes</a>
          <a href="#promos" className="hover:text-red-600">Promotions</a>
        </nav>

        <div className="flex gap-2">
          <button className="hidden sm:flex items-center border px-3 py-1 rounded">
            <User className="mr-2 w-4 h-4"/> Sign in
          </button>
          <button className="flex items-center bg-red-600 text-white px-3 py-1 rounded">
            <Ticket className="mr-2 w-4 h-4"/> Book
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden absolute top-16 left-0 bg-white w-full shadow">
          <nav className="flex flex-col p-4 gap-3">
            <a href="#now" onClick={() => setMobileOpen(false)}>Now Showing</a>
            <a href="#soon" onClick={() => setMobileOpen(false)}>Coming Soon</a>
            <a href="#showtimes" onClick={() => setMobileOpen(false)}>Showtimes</a>
            <a href="#promos" onClick={() => setMobileOpen(false)}>Promotions</a>
          </nav>
        </div>
      )}
    </header>
  );
}
