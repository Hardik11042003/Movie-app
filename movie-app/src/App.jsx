import { Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import MovieDetails from "./pages/MovieDetails"
import Watchlist from "./pages/Watchlist"
import Login from "./pages/Login"
import Signup from "./pages/Signup"
import Profile from "./pages/Profile"
import ProtectedRoute from "./components/ProtectedRoute"

function App(){

return(

<Routes>

<Route path="/" element={<Home />} />
<Route path="/login" element={<Login />} />
<Route path="/signup" element={<Signup />} />
<Route path="/watchlist" element={<Watchlist />} />
<Route path="/moviedetails/:id" element={<MovieDetails />} />
<Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
</Routes>
)

}

export default App