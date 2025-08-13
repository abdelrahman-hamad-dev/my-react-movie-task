import axios from "axios";
import { useEffect, useState } from "react";
import SearchBar from "../Components/SearchBar";
import MovieList from "../Components/MovieList";
import Loader from "../Components/Loader";

export default function Home() {
  const [Title, setTitle] = useState("");
  const [isLoading, setisLoading] = useState(false);
  const [movieList, setmovieList] = useState(null);
  const [error, seterror] = useState("");
  const fetchData = (title) => {
    setisLoading(true);
      axios
        .get(`https://www.omdbapi.com/?s=${title}&apikey=287df63`)
        .then((res) => {
          console.log(res);
          setmovieList(res.data.Search);
          localStorage.setItem("title", title);
          setTimeout(() => {
            setisLoading(false)
          }, 2500);
        })
        .catch((error) => {
          console.log(error);
           seterror(error.message || "Something went wrong");
           setTimeout(() => {
             setisLoading(false);
           }, 2500);
        });
    };
  useEffect(() => {
  
    if (Title!== "") {
        fetchData(Title);
    }
    
  }, [Title]);
  useEffect(() => {
    const title = localStorage.getItem("title");
    if (title) {
      fetchData(title);
      setTitle(title)
    }
  },[])
  return (
    <div className="Home min-h-screen font-[Poppins]">
      <div className="title text-center py-4">
        <h1 className="text-blue-main text-3xl font-bold mb-2"> Search</h1>
      </div>
      <SearchBar setTitle={setTitle} />
      {isLoading && (
        <div className="h-[400px] flex items-center justify-center">
          <Loader />
        </div>
      )}
      {error && <p className="text-red-600 text-center text-2xl">{error}</p>}
      {movieList && (
        <MovieList movieList={movieList} />
      )}
    </div>
  );
}
