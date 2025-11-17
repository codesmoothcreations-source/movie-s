import "../css/MovieCard.css"
import { useMovieContext } from '../contexts/MovieContext'

function MovieCard({movie}) {

  const {isFavorite, addFavorite, removeFavorite} = useMovieContext()
  const favorite = isFavorite(movie.id)


  function onFavoriteClick(e) {
    e.preventDefault()
    if(favorite) removeFavorite(movie.id)
    else addFavorite(movie)
  }

  return (
    <div className='movie-card'>
      <div className="movie-poster">
        {/* <img src={movie.Poster} alt={movie.Title} /> */}
        <img src={movie.Poster} alt={movie.Title} />
        <div className="movie-overlay">
          <button className={`favorite-btn ${favorite ? "active" : ""}`} onClick={onFavoriteClick}>🤍</button>
        </div>
      </div>
      <div className="movieInfo">
        <h3>{movie.Title}</h3>
        <p>{movie.Year}</p>
      </div>
    </div>
  )
}

export default MovieCard;
