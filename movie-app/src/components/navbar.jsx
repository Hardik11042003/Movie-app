import "./Navbar.css"
import { useNavigate } from "react-router-dom"

function Navbar({setSearchTerm}) {

const navigate = useNavigate()

return (

<div className="navbar">

<h2 className="logo" onClick={()=>navigate("/")}>
🎬 MovieHub
</h2>

<input
type="text"
placeholder="Search movies..."
className="search"
onChange={(e)=>setSearchTerm && setSearchTerm(e.target.value)}
/>

<div className="nav-buttons">

<button onClick={()=>navigate("/watchlist")}>
⭐ Watchlist
</button>

<button onClick={()=>navigate("/login")}>
Login
</button>

<button onClick={()=>navigate("/signup")}>
Signup
</button>

</div>

</div>

)

}

export default Navbar