import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { fetchUserName, fetchUserRepos } from "../utils/Githubapi";
import { githubAnalyzer } from "../services/analyzer";
import ProfileCard from "../components/ProfileCard";
import RepoStats from "../components/RepoStats";
import { downloadPDF } from "../utils/downloadpdf";

function ProfilePage() {
  const { username } = useParams();

  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);
  const [analysis, setAnalysis] = useState(null);

  useEffect(() => {
    async function loadData() {
      const userData = await fetchUserName(username);
      const userRepos = await fetchUserRepos(username);

      setUser(userData);
      setRepos(userRepos);
      setAnalysis(githubAnalyzer(userData, userRepos));
    }

    loadData();
  }, [username]);

  if (!analysis)
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white">
        <p className="text-lg animate-pulse">Loading user data...</p>
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white p-6 flex flex-col items-center gap-6 relative overflow-hidden">

      {/* 🔮 Background animated blobs */}
      <div className="absolute top-[-120px] left-[-120px] w-72 h-72 bg-purple-600 rounded-full blur-3xl opacity-30 animate-pulse"></div>
      <div className="absolute bottom-[-120px] right-[-120px] w-80 h-80 bg-pink-600 rounded-full blur-3xl opacity-30 animate-pulse delay-1000"></div>

      {/* 🌟 Profile Card */}
      <div className="relative z-10 w-full max-w-xl bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl flex flex-col items-center gap-4">
        <ProfileCard user={user} />
      </div>

      {/* 🌟 Repo Stats Card */}
      <div className="relative z-10 w-full max-w-xl bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl flex flex-col items-center gap-4">
        <RepoStats repos={repos} />
      </div>

      {/* 🌟 Analysis Card */}
      <div className="relative z-10 w-full max-w-xl bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl flex flex-col gap-3">
        <h3 className="text-2xl font-bold mb-2 text-center">
          Analysis Result
        </h3>
        <p>Total Stars: {analysis.totalStars}</p>
        <p>Total Forks: {analysis.totalForks}</p>
        <p>Active Repos (last 6 months): {analysis.activeRepos.length}</p>
        <p>Languages Used: {Object.keys(analysis.totalLanguages).length}</p>
        <p>Score: {analysis.score}</p>
        <p className="font-semibold text-purple-400">Level: {analysis.level}</p>

        <button
          onClick={() => downloadPDF(user, analysis)}
          className="mt-4 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-purple-500 to-pink-500 hover:scale-105 transition-transform duration-300 shadow-lg shadow-pink-500/30"
        >
          Download PDF
        </button>
      </div>
    </div>
  );
}

export default ProfilePage;
