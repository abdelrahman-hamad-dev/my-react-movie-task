/* eslint-disable react/prop-types */

import { Link } from "react-router-dom";


export default function MovieCard({ cardInfo }) {
  

  return (
    <Link
      to={`/movie/${cardInfo.imdbID}`}
      className="bg-gray-950 text-green-main cursor-pointer rounded shadow-2xl p-2 hover:bg-gray-800 hover:scale-105 group transition-transform duration-300 w-[140px] sm:w-[160px] md:w-[180px] lg:w-[200px]"
    >
      <img
        src={cardInfo.Poster}
        className="w-full h-[120px] sm:h-[140px] md:h-[160px] lg:h-[180px] object-cover object-center rounded"
        fetchPriority="high"
        alt="Descriptive alt text"
      />
      <h2 className="my-2 text-green-main text-sm group-hover:text-orange-main transition-colors">
        {cardInfo.Title.split(" ", 2)}
      </h2>
      <div className="flex justify-end">
        <p className="text-green-main text-xs">
          year : <span className="text-orange-main">{cardInfo.Year}</span>
        </p>
      </div>
    </Link>
  );
}
