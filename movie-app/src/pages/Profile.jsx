import { useState, useEffect } from "react"
import API from "../services/api"

function Profile() {
  const [user, setUser] = useState(null)

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token")
        const res = await API.get("/dashboard")
        setUser(res.data)
      } catch (error) {
        console.error("Failed to fetch profile:", error)
      }
    }

    fetchProfile()
  }, [])

  if (!user) {
    return <div>Loading profile...</div>
  }

  return (
    <div>
      <h2>Profile</h2>
      <p>Welcome to your dashboard!</p>
      <p>User ID: {user.user_id}</p>
      <p>{user.message}</p>
    </div>
  )
}

export default Profile
