import { useState } from 'react';

export default function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <div className="sm:hidden">
      <button
        onClick={() => setOpen(!open)}
        className="text-white p-2 bg-gray-700 rounded"
      >
        {open ? 'Close' : 'Menu'}
      </button>
      {open && (
        <nav className="mt-2 bg-gray-800 p-4 space-y-2">
          <a href="#" className="block text-white">Home</a>
          <a href="#" className="block text-white">Cinemas</a>
          <a href="#" className="block text-white">Offers</a>
        </nav>
      )}
    </div>
  );
}