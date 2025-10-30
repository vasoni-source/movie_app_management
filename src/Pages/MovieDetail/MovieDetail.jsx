// import React, { useEffect } from 'react'
// import { useParams } from 'react-router-dom';
// import { useSelector,useDispatch } from 'react-redux';
// import { getSingleMovie } from '../../features/Movies/movieSlice';
// import "./MovieDetail.css"
// export default function MovieDetail() {
//   const dispatch = useDispatch();
//   const allMovies = useSelector((state)=>state.movie?.movies);
//   const movie = useSelector((state)=>state.movie.singleMovie);
//   console.log("all movies from detail",allMovies);
//   console.log("single movies from detail",movie);

//   const { id } = useParams();
//   let result = allMovies.find((movie)=>movie.id===id)
//   useEffect(()=>{
//     dispatch(getSingleMovie(result))
//   },[result])
//   return (
//     <div>
//         <div className="max-w-sm rounded overflow-hidden shadow-lg" >
//         <img
//           className="w-full"
//           src={movie?.poster[0]}
//           alt={movie?.title}
//         />
//         <div className="px-6 py-4">
//           <div className="font-bold text-xl mb-2">{movie?.title}</div>
//           <p className="text-gray-700 text-base" >{movie?.description}</p>
//         </div>
//       </div>
//     </div>
//   )
// }
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { getSingleMovie } from '../../features/Movies/movieSlice';
import { ChevronLeft, ChevronRight, Clock, Globe, Star } from 'lucide-react';

export default function MovieDetail() {
  const dispatch = useDispatch();
  const allMovies = useSelector((state) => state.movie?.movies);
  const movie = useSelector((state) => state.movie.singleMovie);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  console.log("all movies from movie detail", allMovies.results);
  
  const { id } = useParams();
  let result = allMovies.results.find((movie) => movie.id === Number(id));
  console.log("result from movie detail", result);
  
  useEffect(() => {
    dispatch(getSingleMovie(result));
  }, [result]);

  useEffect(() => {
    setCurrentImageIndex(0);
  }, [movie]);

  // Combine backdrop and poster for carousel
  const images = movie ? [
    `https://image.tmdb.org/t/p/w500${movie.backdrop_path}`,
    `https://image.tmdb.org/t/p/w500${movie.poster_path}`
  ] : [];

  const nextImage = () => {
    if (images.length > 0) {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }
  };

  const prevImage = () => {
    if (images.length > 0) {
      setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
    }
  };

  const goToImage = (index) => {
    setCurrentImageIndex(index);
  };

  if (!movie) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl dark:text-gray-300">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen  py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className=" rounded-2xl shadow-lg dark:shadow-2xl overflow-hidden border border-gray-200 dark:border-slate-700/50 backdrop-blur-sm">
          <div className="grid lg:grid-cols-2 gap-8 p-8">
            <div className="space-y-4">
              <div className="relative group rounded-xl overflow-hidden shadow-xl dark:shadow-2xl">
                <img
                  src={images[currentImageIndex]}
                  alt={`${movie.title} - Image ${currentImageIndex + 1}`}
                  className="w-full h-[600px] object-cover transition-transform duration-300 group-hover:scale-105"
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 dark:from-black/60 via-transparent to-transparent"></div>

                {images.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white dark:bg-black/50 dark:hover:bg-black/70 text-gray-800 dark:text-white p-3 rounded-full transition-all duration-200 opacity-0 group-hover:opacity-100 shadow-lg backdrop-blur-sm"
                      aria-label="Previous image"
                    >
                      <ChevronLeft className="w-6 h-6" />
                    </button>
                    <button
                      onClick={nextImage}
                      className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white dark:bg-black/50 dark:hover:bg-black/70 text-gray-800 dark:text-white p-3 rounded-full transition-all duration-200 opacity-0 group-hover:opacity-100 shadow-lg backdrop-blur-sm"
                      aria-label="Next image"
                    >
                      <ChevronRight className="w-6 h-6" />
                    </button>
                  </>
                )}

                <div className="absolute top-4 right-4 bg-white/90 dark:bg-black/60 backdrop-blur-sm text-gray-800 dark:text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg">
                  {currentImageIndex + 1} / {images.length}
                </div>
              </div>

              {images.length > 1 && (
                <div className="flex gap-3 justify-center">
                  {images.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => goToImage(index)}
                      className={`relative w-24 h-24 rounded-lg overflow-hidden transition-all duration-200 ${
                        currentImageIndex === index
                          ? 'ring-4 ring-blue-500 scale-105'
                          : 'ring-2 ring-gray-300 dark:ring-slate-600 hover:ring-gray-400 dark:hover:ring-slate-400 opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={img}
                        alt={`Thumbnail ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="flex flex-col justify-between space-y-6">
              <div>
                <h1 className="text-5xl font-bold text-blue-500 dark:text-white mb-4 leading-tight">
                  {movie.title || movie.original_title}
                </h1>
                <div className="flex items-center gap-2 mb-6">
                  <div className="flex items-center bg-amber-100 dark:bg-yellow-500/20 text-amber-700 dark:text-yellow-400 px-4 py-2 rounded-full border border-amber-200 dark:border-yellow-500/30">
                    <Star className="w-5 h-5 fill-current mr-2" />
                    <span className="text-lg font-bold">{movie.vote_average?.toFixed(1)}</span>
                    <span className="text-sm ml-1">/10</span>
                  </div>
                  <span className="text-gray-600 dark:text-slate-400 text-lg font-medium">
                    {movie.release_date?.split('-')[0]}
                  </span>
                </div>

                {movie.genre_ids && movie.genre_ids.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-6">
                    {movie.genre_ids.map((genreId, index) => (
                      <span
                        key={index}
                        className="px-4 py-2 bg-blue-50 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 rounded-full text-sm font-medium border border-blue-200 dark:border-blue-500/30"
                      >
                        Genre {genreId}
                      </span>
                    ))}
                  </div>
                )}

                <p className="text-blue-500 dark:text-blue-500 text-lg leading-relaxed mb-8">
                  {movie.overview}
                </p>
              </div>
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-white dark:bg-slate-700/30 rounded-xl p-4 border border-gray-200 dark:border-slate-600/30 shadow-sm">
                    <div className="flex items-center gap-3 text-gray-600 dark:text-slate-400 mb-1">
                      <Clock className="w-5 h-5" />
                      <span className="text-sm font-medium">Popularity</span>
                    </div>
                    <p className="text-gray-900 dark:text-white text-lg font-semibold ml-8">
                      {movie.popularity?.toFixed(0)}
                    </p>
                  </div>

                  <div className="bg-white dark:bg-slate-700/30 rounded-xl p-4 border border-gray-200 dark:border-slate-600/30 shadow-sm">
                    <div className="flex items-center gap-3 text-gray-600 dark:text-slate-400 mb-1">
                      <Globe className="w-5 h-5" />
                      <span className="text-sm font-medium">Language</span>
                    </div>
                    <p className="text-gray-900 dark:text-white text-lg font-semibold ml-8 uppercase">
                      {movie.original_language}
                    </p>
                  </div>
                </div>

                <div className="bg-white dark:bg-slate-700/30 rounded-xl p-4 border border-gray-200 dark:border-slate-600/30 shadow-sm">
                  <p className="text-gray-600 dark:text-slate-400 text-sm font-medium mb-1">Release Date</p>
                  <p className="text-gray-900 dark:text-white text-lg font-semibold">{movie.release_date}</p>
                </div>

                <div className="bg-white dark:bg-slate-700/30 rounded-xl p-4 border border-gray-200 dark:border-slate-600/30 shadow-sm">
                  <p className="text-gray-600 dark:text-slate-400 text-sm font-medium mb-1">Vote Count</p>
                  <p className="text-gray-900 dark:text-white text-lg font-semibold">
                    {movie.vote_count} votes
                  </p>
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <button className="px-8 bg-blue-600 hover:bg-blue-700 dark:bg-slate-700 dark:hover:bg-slate-600 text-white font-semibold py-4 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg dark:border dark:border-slate-600">
                  Add to Watch-List
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}