import { useState } from "react";
import { fetchUserName, fetchUserRepos } from "./utils/Githubapi.js";
import Searchuser from "./components/Searchuser.jsx";
import ProfileCard from "./components/ProfileCard.jsx";
import RepoStats from "./components/RepoStats.jsx";
import { githubAnalyzer } from "./services/analyzer.js";

function App() {
  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);
  const [analysis, setAnalysis] = useState(null);

  const handleSearch = async (username) => {
    try {
      const userData = await fetchUserName(username);
      const userFetchedRepos = await fetchUserRepos(username);

      setUser(userData);
      setRepos(userFetchedRepos);

      const analyzedData = githubAnalyzer(userData, userFetchedRepos);
      setAnalysis(analyzedData);

      console.log("Analyzed Data:", analyzedData);
    } catch (error) {
      console.log("Error in Fetching Data in handleSearch", error);
    }
  };

  return (
    <>
      <h2>Github Analyzer</h2>

      <Searchuser onSearch={handleSearch} />
      <ProfileCard user={user} />
      <RepoStats repos={repos} />

      {analysis && (
        <div>
          <h3>Analysis Result</h3>
          <p>Total Stars: {analysis.totalStars}</p>
          <p>Total Forks: {analysis.totalForks}</p>
          <p>
            Active Repositories (last 6 months):{" "}
            {analysis.activeRepos.length}
          </p>
          <p>
            Number of Languages Used:{" "}
            {Object.keys(analysis.totalLanguages).length}
          </p>
          <p>Overall Score: {analysis.score}</p>
          <p>Level: {analysis.level}</p>
        </div>
      )}
    </>
  );
}

export default App;
