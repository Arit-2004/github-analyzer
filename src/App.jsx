import { use, useState } from "react";
import { fetchUserName, fetchUserRepos } from "./utils/Githubapi.js";
import Searchuser from "./components/Searchuser.jsx";
import ProfileCard from "./components/ProfileCard.jsx";
import RepoStats from "./components/RepoStats.jsx";

function App() {
  
  const [user , setUser] = useState(null);
  const [repos , setRepos] = useState([]);

  const handleSearch = async (username) => {
    try {
      const userData = await fetchUserName(username);
      const userFetchdRepos = await fetchUserRepos(username);
      setUser(userData);
      setRepos(userFetchdRepos)
    } catch (error) {
      console.log("Error in Fetching Data in handleSearch" , error)
    }
  }
  return (
    <>

    <h2>Github Analyzer</h2>
    <Searchuser onSearch={handleSearch}/>
    <ProfileCard user={user}/>
     <RepoStats repos={repos}/> 
    </>
  );
}

export default App;
