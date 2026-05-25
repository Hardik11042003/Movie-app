import { useEffect, useState } from "react"
import Navbar from "../components/Navbar"
import MovieCard from "../components/MovieCard"
import { getTrendingMovies, searchMovies } from "../services/api"

function Home(){

const [movies,setMovies] = useState([])
const [searchTerm,setSearchTerm] = useState("")
const [loading,setLoading] = useState(true)

useEffect(()=>{

const fetchData = async () => {
setLoading(true)
try{
if(searchTerm === ""){
const data = await getTrendingMovies()
setMovies(data)
}else{
const data = await searchMovies(searchTerm)
setMovies(data)
}
}catch(error){
console.error("Error fetching movies:",error)
}finally{
setLoading(false)
}
}

fetchData()

},[searchTerm])

return(

<div style={{minHeight:"100vh"}}>

<Navbar setSearchTerm={setSearchTerm}/>

<div style={{maxWidth:"1400px",margin:"0 auto",padding:"32px 24px"}}>

<h2 style={{
margin:"0 0 24px 0",
fontSize:"2rem",
fontWeight:"700",
background:"linear-gradient(135deg,#667eea 0%,#764ba2 100%)",
WebkitBackgroundClip:"text",
WebkitTextFillColor:"transparent",
backgroundClip:"text"
}}>

{searchTerm ? "Search Results" : "Trending Movies"}

</h2>

{loading ? (
<div style={{
display:"flex",
justifyContent:"center",
alignItems:"center",
height:"400px",
color:"rgba(255,255,255,0.5)",
fontSize:"1.2rem"
}}>
Loading movies...
</div>
) : movies.length === 0 ? (
<div style={{
display:"flex",
justifyContent:"center",
alignItems:"center",
height:"400px",
color:"rgba(255,255,255,0.5)",
fontSize:"1.2rem"
}}>
No movies found
</div>
) : (
<div className="movie-grid">

{movies.map(movie => (

<MovieCard key={movie.id} movie={movie}/>

))}

</div>
)}

</div>

</div>

)

}

export default Home
