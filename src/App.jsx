import React, { useState } from "react";
import "./App.css";
import UserCard from "./UserCard.jsx";

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const API_URL =
    "https://api.freeapi.app/api/v1/public/randomusers/user/random";

  const fetchUser = async () => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch(API_URL);
      const data = await res.json();

      if (data.success) {
        const u = data.data;

        // 🔥 Normalize data (important)
        const formattedUser = {
          name: `${u.name.first} ${u.name.last}`,
          email: u.email,
          phone: u.phone,
          location: `${u.location.city}, ${u.location.country}`,
          age: u.dob.age,
          image: u.picture.large,
        };

        setUser(formattedUser);
      } else {
        setError("Failed to fetch user");
      }
    } catch (err) {
      console.error(err);
      setError("Something went wrong");
    }

    setLoading(false);
  };

  return (
    <div className="container">
      <h1>👤 Random User</h1>

      <UserCard user={user} loading={loading} error={error} />

      <button onClick={fetchUser}>
        {loading ? "Loading..." : "Get User"}
      </button>
    </div>
  );
}

export default App;