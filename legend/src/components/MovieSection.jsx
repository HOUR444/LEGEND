import { useState } from "react";
import MovieCard from "./MovieCard";

const MOVIES = [
  { 
    id: "m1", 
    title: "Super Man", 
    poster: "https://www.cleveland.com/resizer/v2/EJXKZ7HVHFAYDKN55DU5NRSOQY.jpg?auth=a6466efc90943b58ae3cdc0e62e0f372ba3740fef6ff1a2e74e285aef0482741&width=1280&quality=90", 
    rating: "PG-13", 
    duration: 128, 
    score: 8.2, 
    status: "now" 
  },
  { 
    id: "m2", 
    title: "Mission Impossible", 
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgv-OTRxSMknRaiNsP1rN97cnmNM1nKeabTA&s", 
    rating: "PG-13", 
    duration: 176, 
    score: 8.5, 
    status: "now" 
  },
  { 
    id: "m3", 
    title: "Fantastic 4", 
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdMTt0bmlciIOKlDdnZRbXDsdw9LieMvCopg&s", 
    rating: "PG-13", 
    duration: 192, 
    score: 8.0, 
    status: "now" 
  },
  { 
    id: "m4", 
    title: "Avatar: Fire and Ash", 
    poster: "https://m.media-amazon.com/images/M/MV5BZDY0MDA5ZWUtZWZjYS00ZDBkLWI0NGEtZDc2YzE3NDBkZmZkXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg", 
    rating: "PG", 
    duration: 106, 
    score: 7.9, 
    status: "soon" 
  },
  { 
    id: "m5", 
    title: "F1", 
    poster: "https://unsw-prod.s3.amazonaws.com/media/images/9781595911506.width-1000.jpg", 
    rating: "PG-13", 
    duration: 181, 
    score: 8.4, 
    status: "now" 
  },
  { 
    id: "m6", 
    title: "The Batman Part II", 
    poster: "https://m.media-amazon.com/images/M/MV5BOTkwOTZlNWEtN2YxMS00MzY0LWExMzItN2RjMzYzZjFkZGJlXkEyXkFqcGc@._V1_.jpg", 
    rating: "PG-13", 
    duration: 141, 
    score: 7.1, 
    status: "soon" 
  },
  { 
    id: "m7", 
    title: "Tron: Ares", 
    poster: "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/f452aa2c-0c64-4bbf-b065-942b8dbda8bb/dhyql08-0aa15ad0-1a26-4a35-9e14-bf702f6195e0.png/v1/fill/w_1280,h_1929,q_80,strp/tron__ares__tron_3__starring_jared_leto_by_diamonddead_art_dhyql08-fullview.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9MTkyOSIsInBhdGgiOiJcL2ZcL2Y0NTJhYTJjLTBjNjQtNGJiZi1iMDY1LTk0MmI4ZGJkYThiYlwvZGh5cWwwOC0wYWExNWFkMC0xYTI2LTRhMzUtOWUxNC1iZjcwMmY2MTk1ZTAucG5nIiwid2lkdGgiOiI8PTEyODAifV1dLCJhdWQiOlsidXJuOnNlcnZpY2U6aW1hZ2Uub3BlcmF0aW9ucyJdfQ.zkDamli5ZvNrxQnHpo_Rryo0FXuezq7VgbVU9M7Lr8g", 
    rating: "PG-13", 
    duration: 126, 
    score: 7.5, 
    status: "soon" 
  }
];

export default function MoviesSection() {
  const [tab, setTab] = useState("now");
  const filtered = MOVIES.filter(m => m.status === tab);

  return (
    <section className="max-w-7xl mx-auto px-4 py-12" id="now">
      <div className="flex gap-4 mb-6">
        <button 
          onClick={() => setTab("now")} 
          className={`${tab === "now" ? "bg-red-600 text-white" : "border"} px-4 py-2 rounded`}
        >
          Now Showing
        </button>
        <button 
          onClick={() => setTab("soon")} 
          className={`${tab === "soon" ? "bg-red-600 text-white" : "border"} px-4 py-2 rounded`}
        >
          Coming Soon
        </button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {filtered.map(m => <MovieCard key={m.id} movie={m} />)}
      </div>
    </section>
  );
}
