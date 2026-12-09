
import "../css/MovieCard.css";

export default MovieCard


function MovieCard({movie}){ 
function favouritebtn(){
    alert('clicked')
}

return <div className="movie-card" width="50">
    <div className="movie-poster">
        <img src={movie.url} alt={movie.title} />
        <div className="movie-overlay">
            <button onClick={favouritebtn}>♥</button>
        </div>
    </div>
    <div className="movie-info">
        <h3>{movie.title}</h3>
        <p>{movie.releasedate}</p>

    </div>

</div>


















  }