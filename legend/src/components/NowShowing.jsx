export default function Hero() {
  return (
    <section className="relative h-[60vh] min-h-[400px] bg-black">
      <img
        src="https://images.unsplash.com/photo-1497032628192-86f99bcd76bc"
        alt="hero"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-6">
        <div className="text-white max-w-lg">
          <h1 className="text-4xl font-bold">Feel Every Frame</h1>
          <p className="mt-3 text-lg">Laser projectors • 4DX • Dolby Atmos</p>
          <div className="mt-5 flex gap-3">
            <button className="bg-red-600 px-4 py-2 rounded">Book Tickets</button>
            <button className="border border-white px-4 py-2 rounded">Watch Trailer</button>
          </div>
        </div>
      </div>
    </section>
  );
}