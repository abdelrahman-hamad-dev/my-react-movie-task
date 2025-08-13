import axios from "axios";
import { useEffect as useMovieEffect, useState as useMovieState } from "react";
import { Link as MovieLink, useParams as useMovieParams } from "react-router-dom";
import { FaArrowLeft as MovieArrowLeft } from "react-icons/fa";
import Loader from "../Components/Loader";

export default function FilmDetails() {
  const { id: movieIdParam } = useMovieParams();
  const [filmInfo, setFilmInfo] = useMovieState(null);
  const [loadingFilm, setLoadingFilm] = useMovieState(false);
  const [filmError, setFilmError] = useMovieState("");

  const fetchFilmById = (uniqueId) => {
    setLoadingFilm(true);
    axios
      .get(`https://www.omdbapi.com/?i=${uniqueId}&apikey=287df63`)
      .then((response) => {
        console.log(response);
        setFilmInfo(response.data);
        setTimeout(() => {
          setLoadingFilm(false);
        }, 1000);
      })
      .catch((err) => {
        console.log(err);
        setFilmError(err.message || "Something went wrong");
        setTimeout(() => {
          setLoadingFilm(false);
        }, 1000);
      });
  };

  useMovieEffect(() => {
    fetchFilmById(movieIdParam);
  }, [movieIdParam]);

  return (
    <div className="px-3 py-2 min-h-screen details font-[Poppins]">
      <MovieLink
        to="/"
        className="text-gold-main shadow-lg shadow-blue-dark/40 p-2 hover:bg-blue-dark bg-blue-main flex items-center justify-center rounded w-fit text-4xl "
      >
        <MovieArrowLeft size={15} />
      </MovieLink>

      <div className="title text-center ">
        <h1 className="text-blue-main sm:text-2xl mb-2 font-bold  ">
          Details Movie Page
        </h1>
      </div>
      {filmInfo && !loadingFilm && (
        <div className=" flex flex-col my-4  sm:flex-row  items-center lg:items-start ">
          <div className="Poster w-full md:w-[40%] p-4">
            <img
              src={filmInfo.Poster}
              className="w-full h-auto sm:h-[300px] md:h-[480px] object-cover object-center rounded"
              alt={filmInfo.Title || "Movie Poster"}
              loading="lazy"
            />
          </div>
          <div className="info w-full  md:w-[85%]  mt-10 text-blue-main">
            <h2 className="text-xl md:text-2xl font-semibold">
              Title :{" "}
              <span className="text-gold-main">{filmInfo.Title}.</span>
            </h2>
            <p className=" my-2">
              Description :{" "}
              <span className="text-gold-main">{filmInfo.Plot}</span>
            </p>
            <p className="my-2">
              Writer :{" "}
              <span className="text-gold-main">{filmInfo.Writer}.</span>
            </p>
            <p className="my-2">
              Actors :{" "}
              <span className="text-gold-main">{filmInfo.Actors}.</span>
            </p>
            <p className="my-2">
              Awards :{" "}
              <span className="text-gold-main">{filmInfo.Awards}.</span>
            </p>
            <p className="my-2">
              Genre :{" "}
              <span className="text-gold-main">{filmInfo.Genre}.</span>
            </p>
            <span className="block">
              imdbRating :{" "}
              <span className="text-gold-main ">{filmInfo.imdbRating}</span>
            </span>
            <a
              href={`https://www.imdb.com/title/${filmInfo.imdbID}/`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-6 bg-gold-main hover:bg-gold-dark text-blue-dark font-semibold px-4 py-2 rounded transition duration-200"
            >
              🎬 View on IMDb
            </a>
          </div>
        </div>
      )}
      {loadingFilm && (
        <div className="h-[400px] flex items-center justify-center">
          <Loader />
        </div>
      )}
      {filmError && <p className="text-red-600 text-center text-2xl">{filmError}</p>}
    </div>
  );
}
