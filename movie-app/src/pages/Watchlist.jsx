import { useState, useEffect } from "react"
import API from "../services/api"
import MovieCard from "../components/MovieCard"
import Navbar from "../components/Navbar"

function Watchlist(){

const [movies, setMovies] = useState([])

useEffect(()=>{

const loadWatchlist = async ()=>{

const res = await API.get("/watchlist")

setMovies(res.data)

}

loadWatchlist()

},[])

return(

<div>

<Navbar/>

<h2 style={{margin:"20px"}}>⭐ My Watchlist</h2>

<div className="movie-grid">

{movies.length === 0 ? (
<p style={{margin:"20px"}}>No movies added yet.</p>
) : (
movies.map(movie => (
<MovieCard key={movie.movie_id} movie={{
  id: movie.movie_id,
  title: movie.title,
  poster_path: movie.poster
}}/>
))
)}

</div>

</div>

)

}

export default Watchlist