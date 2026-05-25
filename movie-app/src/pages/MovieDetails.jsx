import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import axios from "axios"
import API from "../services/api"

function MovieDetails(){

const { id } = useParams()
const navigate = useNavigate()
const [movie,setMovie] = useState(null)
const [loading,setLoading] = useState(true)
const [error,setError] = useState(null)

useEffect(() => {
  const fetchData = async () => {
    setLoading(true)
    try {
      const API_KEY = "254f978f68d875bc5d028c81f339d42b"
      const res = await axios.get(
        `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}`
      )
      setMovie(res.data)
    } catch (err) {
      console.error("Error fetching movie details:", err)
      setError("Failed to load movie details")
    } finally {
      setLoading(false)
    }
  }
  fetchData()
}, [id])

if(loading){
  return (
    <div style={{
      display:"flex",
      justifyContent:"center",
      alignItems:"center",
      height:"100vh",
      color:"rgba(255,255,255,0.5)",
      fontSize:"1.2rem"
    }}>
      Loading movie details...
    </div>
  )
}

if(error){
  return (
    <div style={{
      display:"flex",
      flexDirection:"column",
      justifyContent:"center",
      alignItems:"center",
      height:"100vh",
      color:"rgba(255,255,255,0.7)",
      fontSize:"1.2rem",
      gap:"20px"
    }}>
      <p>{error}</p>
      <button 
        onClick={() => navigate("/")}
        style={{
          padding:"12px 24px",
          border:"1px solid rgba(255,255,255,0.15)",
          borderRadius:"10px",
          background:"rgba(255,255,255,0.05)",
          color:"#ffffff",
          cursor:"pointer",
          transition:"all 0.3s ease"
        }}
        onMouseOver={(e) => {
          e.target.style.background = "linear-gradient(135deg,#667eea 0%,#764ba2 100%)"
          e.target.style.borderColor = "transparent"
        }}
        onMouseOut={(e) => {
          e.target.style.background = "rgba(255,255,255,0.05)"
          e.target.style.borderColor = "rgba(255,255,255,0.15)"
        }}
      >
        Back to Home
      </button>
    </div>
  )
}

if(!movie){
  return (
    <div style={{
      display:"flex",
      flexDirection:"column",
      justifyContent:"center",
      alignItems:"center",
      height:"100vh",
      color:"rgba(255,255,255,0.7)",
      fontSize:"1.2rem",
      gap:"20px"
    }}>
      <p>Movie not found</p>
      <button 
        onClick={() => navigate("/")}
        style={{
          padding:"12px 24px",
          border:"1px solid rgba(255,255,255,0.15)",
          borderRadius:"10px",
          background:"rgba(255,255,255,0.05)",
          color:"#ffffff",
          cursor:"pointer",
          transition:"all 0.3s ease"
        }}
        onMouseOver={(e) => {
          e.target.style.background = "linear-gradient(135deg,#667eea 0%,#764ba2 100%)"
          e.target.style.borderColor = "transparent"
        }}
        onMouseOut={(e) => {
          e.target.style.background = "rgba(255,255,255,0.05)"
          e.target.style.borderColor = "rgba(255,255,255,0.15)"
        }}
      >
        Back to Home
      </button>
    </div>
  )
}

const posterUrl = movie.poster_path 
  ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
  : "https://via.placeholder.com/500x750?text=No+Poster"

const backdropUrl = movie.backdrop_path
  ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
  : null

return(

<div style={{
  minHeight:"100vh",
  position:"relative",
  background:"linear-gradient(135deg,#0a0a0a 0%,#1a1a2e 50%,#16213e 100%)"
}}>

{backdropUrl && (
  <div
    style={{
      position:"absolute",
      top:0,
      left:0,
      right:0,
      height:"60vh",
      backgroundImage:`url(${backdropUrl})`,
      backgroundSize:"cover",
      backgroundPosition:"center",
      opacity:0.2,
      zIndex:0
    }}
  />
)}

<div style={{
  position:"relative",
  zIndex:1,
  maxWidth:"1200px",
  margin:"0 auto",
  padding:"40px 24px"
}}>

<button
  onClick={() => navigate("/")}
  style={{
    padding:"10px 20px",
    border:"1px solid rgba(255,255,255,0.15)",
    borderRadius:"10px",
    background:"rgba(255,255,255,0.05)",
    color:"#ffffff",
    cursor:"pointer",
    transition:"all 0.3s ease",
    marginBottom:"32px",
    backdropFilter:"blur(10px)"
  }}
  onMouseOver={(e) => {
    e.target.style.background = "linear-gradient(135deg,#667eea 0%,#764ba2 100%)"
    e.target.style.borderColor = "transparent"
    e.target.style.transform = "translateY(-2px)"
  }}
  onMouseOut={(e) => {
    e.target.style.background = "rgba(255,255,255,0.05)"
    e.target.style.borderColor = "rgba(255,255,255,0.15)"
    e.target.style.transform = "translateY(0)"
  }}
>
← Back to Home
</button>

<div style={{
  display:"flex",
  gap:"40px",
  flexDirection:"row",
  flexWrap:"wrap"
}}>

<div style={{
  flex:"0 0 auto",
  minWidth:"300px",
  maxWidth:"400px"
}}>

<img
  src={posterUrl}
  alt={movie.title}
  style={{
    width:"100%",
    borderRadius:"16px",
    boxShadow:"0 20px 40px rgba(0,0,0,0.5)",
    objectFit:"cover"
  }}
/>

</div>

<div style={{
  flex:"1",
  minWidth:"300px"
}}>

<h1 style={{
  fontSize:"2.5rem",
  fontWeight:"700",
  marginBottom:"16px",
  background:"linear-gradient(135deg,#667eea 0%,#764ba2 100%)",
  WebkitBackgroundClip:"text",
  WebkitTextFillColor:"transparent",
  backgroundClip:"text",
  lineHeight:1.2
}}>
  {movie.title}
</h1>

{movie.tagline && (
  <p style={{
    fontSize:"1.1rem",
    color:"rgba(255,255,255,0.6)",
    fontStyle:"italic",
    marginBottom:"24px"
  }}>
    "{movie.tagline}"
  </p>
)}

<div style={{
  display:"flex",
  gap:"16px",
  flexWrap:"wrap",
  marginBottom:"24px"
}}>

{movie.vote_average && (
  <div style={{
    padding:"8px 16px",
    borderRadius:"8px",
    background:"rgba(102,126,234,0.2)",
    border:"1px solid rgba(102,126,234,0.3)",
    color:"#667eea",
    fontWeight:"600"
  }}>
    ⭐ {movie.vote_average.toFixed(1)}/10
  </div>
)}

{movie.release_date && (
  <div style={{
    padding:"8px 16px",
    borderRadius:"8px",
    background:"rgba(255,255,255,0.05)",
    border:"1px solid rgba(255,255,255,0.1)",
    color:"rgba(255,255,255,0.8)"
  }}>
    📅 {new Date(movie.release_date).getFullYear()}
  </div>
)}

{movie.runtime && (
  <div style={{
    padding:"8px 16px",
    borderRadius:"8px",
    background:"rgba(255,255,255,0.05)",
    border:"1px solid rgba(255,255,255,0.1)",
    color:"rgba(255,255,255,0.8)"
  }}>
    ⏱️ {movie.runtime} min
  </div>
)}

</div>

{movie.genres && movie.genres.length > 0 && (
  <div style={{
    marginBottom:"24px"
  }}>
    <h3 style={{
      fontSize:"1.1rem",
      fontWeight:"600",
      marginBottom:"12px",
      color:"rgba(255,255,255,0.9)"
    }}>
      Genres
    </h3>
    <div style={{
      display:"flex",
      gap:"8px",
      flexWrap:"wrap"
    }}>
      {movie.genres.map(genre => (
        <span
          key={genre.id}
          style={{
            padding:"6px 14px",
            borderRadius:"20px",
            background:"rgba(118,75,162,0.2)",
            border:"1px solid rgba(118,75,162,0.3)",
            color:"#764ba2",
            fontSize:"0.9rem",
            fontWeight:"500"
          }}
        >
          {genre.name}
        </span>
      ))}
    </div>
  </div>
)}

{movie.overview && (
  <div style={{
    marginBottom:"24px"
  }}>
    <h3 style={{
      fontSize:"1.1rem",
      fontWeight:"600",
      marginBottom:"12px",
      color:"rgba(255,255,255,0.9)"
    }}>
      Overview
    </h3>
    <p style={{
      fontSize:"1rem",
      lineHeight:1.7,
      color:"rgba(255,255,255,0.7)"
    }}>
      {movie.overview}
    </p>
  </div>
)}

{movie.budget && movie.budget > 0 && (
  <div style={{
    marginBottom:"16px"
  }}>
    <span style={{
      color:"rgba(255,255,255,0.6)",
      fontSize:"0.95rem"
    }}>
      Budget: ${movie.budget.toLocaleString()}
    </span>
  </div>
)}

{movie.revenue && movie.revenue > 0 && (
  <div style={{
    marginBottom:"16px"
  }}>
    <span style={{
      color:"rgba(255,255,255,0.6)",
      fontSize:"0.95rem"
    }}>
      Revenue: ${movie.revenue.toLocaleString()}
    </span>
  </div>
)}

</div>

</div>

</div>

</div>

)

}

export default MovieDetails
