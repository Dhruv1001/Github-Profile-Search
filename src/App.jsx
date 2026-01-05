import { useState } from "react"
import "./App.css"
import SearchBar from "./Components/SearchBar"
import ProfileCard from "./Components/ProfileCard"

function App() {

  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  const fetchUser = async (username) => {
    try {
      setError("");
      const res = await fetch(`https://api.github.com/users/${username}`);
      if (!res.ok) throw new Error("User not found");
      const data = await res.json();
      setUser(data);
    } catch (err) {
      setUser(null);
      setError(err.message);
    }
  }

  return (
    <>
      <div className="app">
      <h1>GitHub Profile Search 🔍</h1>
      <SearchBar onSearch={fetchUser} />
      {error && <p className="error">{error}</p>}
      {user && <ProfileCard user={user} />}
    </div>
    </>
  )
}

export default App
