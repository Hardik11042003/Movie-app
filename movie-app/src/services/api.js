import axios from "axios"

const API_KEY = "254f978f68d875bc5d028c81f339d42b"

const BASE_URL = "https://api.themoviedb.org/3"

const API = axios.create({
  baseURL: "http://localhost:5001/api"
})

API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token")

  if (token) {
    req.headers.Authorization = token
  }

  return req
})

export const getTrendingMovies = async () => {

  const response = await axios.get(
    `${BASE_URL}/trending/movie/week?api_key=${API_KEY}`
  )

  return response.data.results
}

export const searchMovies = async (query) => {

  const response = await axios.get(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}`
  )

  return response.data.results

}

export default API