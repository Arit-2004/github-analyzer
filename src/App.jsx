import { useState } from "react";
import { fetchUserName, fetchUserRepos } from "./utils/Githubapi.js";

function App() {
  const [username, setUsername] = useState("");

  const handleSearch = async () => {
    if (!username) {
      alert("Please enter a GitHub username");
      return;
    }

    try {
      const userData = await fetchUserName(username);
      console.log("User Data:", userData);

      const userRepos = await fetchUserRepos(username);
      console.log("User Repos:", userRepos);
    } catch (error) {
      console.log("Error while fetching data", error);
    }
  };

  return (
    <>
      <h2>Check console for data</h2>

      <input
        type="text"
        placeholder="Enter a GitHub username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <button onClick={handleSearch}>Search</button>
    </>
  );
}

export default App;
