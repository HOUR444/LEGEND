import { useState } from "react";


const nowShowing = [
  { title: "Movie A", img: "/movie1.jpg" },
  { title: "Movie B", img: "/movie2.jpg" },
  { title: "Movie C", img: "/movie3.jpg" },
];
const comingSoon = [
  { title: "Movie X", img: "/movie4.jpg" },
  { title: "Movie Y", img: "/movie5.jpg" },
];

export default function MovieTabs() {
  const [tab, setTab] = useState("now");

  const movies = tab === "now" ? nowShowing : comingSoon;

  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex gap-4 mb-6">
        <button
          onClick={() => setTab("now")}
          className={`px-4 py-2 font-bold ${tab === "now" ? "bg-yellow-400 text-black" : "bg-gray-200"}`}
        >
          Now Showing
        </button>
        <button
          onClick={() => setTab("soon")}
          className={`px-4 py-2 font-bold ${tab === "soon" ? "bg-yellow-400 text-black" : "bg-gray-200"}`}
        >
          Coming Soon
        </button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {movies.map((m, i) => (
          <div key={i} className="bg-white shadow rounded overflow-hidden">
            <img src={m.img} alt={m.title} className="h-64 w-full object-cover" />
            <div className="p-2 font-semibold text-center">{m.title}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
