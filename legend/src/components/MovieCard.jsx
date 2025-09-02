import { Clock, Star } from "lucide-react";

export default function MovieCard({ movie }) {
  return (
    <div className="bg-white rounded shadow hover:shadow-md overflow-hidden">
      <div className="relative">
        <img src={movie.poster} alt={movie.title} className="h-64 w-full object-cover" />
        <span className="absolute top-2 left-2 bg-black text-white text-xs px-2 py-1 rounded">{movie.rating}</span>
      </div>
      <div className="p-3">
        <h3 className="font-bold text-lg">{movie.title}</h3>
        <div className="flex justify-between text-sm text-gray-600 mt-2">
          <span className="flex items-center"><Clock className="w-4 h-4 mr-1"/> {movie.duration}m</span>
          <span className="flex items-center"><Star className="w-4 h-4 mr-1"/> {movie.score}</span>
        </div>
        <button className="mt-3 w-full bg-red-600 text-white py-1 rounded">Book</button>
      </div>
    </div>
  );
}
