import "./MovieCard.css"
import { useNavigate } from "react-router-dom"
import { useState, useEffect } from "react"
import API from "../services/api"

function MovieCard({movie}){

const navigate = useNavigate()
const [saved, setSaved] = useState(false)
const [loading, setLoading] = useState(false)

// Check if movie is already in watchlist
useEffect(() => {
  const checkIfSaved = async () => {
    const token = localStorage.getItem("token")
    if (!token) {
      setSaved(false)
      return
    }
    
    try {
      const res = await API.get("/watchlist")
      const isInWatchlist = res.data.some(m => m.movie_id == movie.id)
      setSaved(isInWatchlist)
    } catch (error) {
      console.error("Error checking watchlist:", error)
      setSaved(false)
    }
  }
  
  if (movie.id) {
    checkIfSaved()
  }
}, [movie.id])

const addToWatchlist = async () => {
  if (loading) return
  
  const token = localStorage.getItem("token")
  if (!token) {
    navigate("/login")
    return
  }
  
  setLoading(true)
  try {
    await API.post("/watchlist/add",{
      movie_id: movie.id,
      title: movie.title,
      poster: movie.poster_path
    })
    
    alert("Added to watchlist")
    setSaved(true)
  } catch (error) {
    console.error("Error adding to watchlist:", error)
    console.error("Error response:", error.response)
    console.error("Error status:", error.response?.status)
    console.error("Error data:", error.response?.data)
    
    if (error.response?.status === 401) {
      navigate("/login")
    } else {
      alert("Failed to add to watchlist: " + (error.response?.data?.message || error.message))
    }
  } finally {
    setLoading(false)
  }
}

const removeFromWatchlist = async () => {
  if (loading) return
  
  const token = localStorage.getItem("token")
  if (!token) {
    navigate("/login")
    return
  }
  
  setLoading(true)
  try {
    await API.post("/watchlist/remove",{
      movie_id: movie.id
    })
    
    setSaved(false)
  } catch (error) {
    console.error("Error removing from watchlist:", error)
    if (error.response?.status === 401) {
      navigate("/login")
    } else {
      alert("Failed to remove from watchlist")
    }
  } finally {
    setLoading(false)
  }
}

const handleWatchlist = async () => {
  if(saved){
    await removeFromWatchlist()
  } else {
    await addToWatchlist()
  }
}

return(

<div className="movie-card">

<img
src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
alt={movie.title}
onClick={()=>navigate(`/moviedetails/${movie.id}`)}
/>

<h3>{movie.title}</h3>

<button onClick={handleWatchlist} disabled={loading}>
{loading ? "Loading..." : (saved ? "❤️ Remove" : "🤍 Add")}
</button>

</div>

)

}

export default MovieCard