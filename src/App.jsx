import { useState } from 'react'
import './App.css'
import api from './config/axios';
import ProfileCard from './components/ProfileCard';
import Navbar from './components/Navbar';

function App() {

  const [username, setUsername] = useState("");
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false)

  const handleSearch = async () => {
    setLoading(true)
    try {
      const res = await api.get(`/users/${username}`);
      console.log(res.data)
      setUser(res.data)
      setLoading(false)
      setError(null)
    } catch (error) {
      console.log(error)
      setLoading(false)
      setUser(null);
      setError("User not found 🚫");
    }
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-linear-to-br from-gray-100 to-gray-300 flex flex-col items-center pt-10 px-4">

        <h1 className="text-4xl font-bold mb-4 text-center">
          Discover GitHub Profiles Instantly
        </h1>

        <p className="text-gray-600 mb-10 text-center max-w-md">
          Search any GitHub username and explore their profile, followers, and repositories in seconds.
        </p>

        <div className="flex gap-3 bg-white p-4 rounded-2xl shadow-xl">
          <input
            type="text"
            placeholder="Search GitHub username..."
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="px-4 py-2 w-72 border rounded-xl focus:outline-none focus:ring-2 focus:ring-black"
          />
          <button
            onClick={handleSearch}
            className="px-6 py-2 bg-black text-white rounded-xl hover:bg-gray-800 transition-all"
          >
            Search
          </button>
        </div>

        {loading && <div className="mt-6 bg-red-100 text-red-700 px-4 py-3 rounded-xl shadow-md">
          Loading...
        </div>}
        <div className="w-full max-w-md mt-6">
          <ProfileCard user={user} />
        </div>
        {error && (
          <div className="mt-6 bg-red-100 text-red-700 px-4 py-3 rounded-xl shadow-md">
            {error}
          </div>
        )}

      </div>

    </>
  )
}

export default App
