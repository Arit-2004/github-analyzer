import { useNavigate } from "react-router-dom";
import Searchuser from "../components/Searchuser";

function SearchUserPage() {
  const navigate = useNavigate();

  const handleSearch = (username) => {
    navigate(`/profile/${username}`);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-800 relative overflow-hidden">

      {/* 🔮 Background Blobs */}
      <div className="absolute top-[-120px] left-[-120px] w-72 h-72 bg-purple-600 rounded-full blur-3xl opacity-30 animate-pulse"></div>
      <div className="absolute bottom-[-120px] right-[-120px] w-80 h-80 bg-pink-600 rounded-full blur-3xl opacity-30 animate-pulse delay-1000"></div>

      {/* 🧊 Glass Card */}
      <div className="relative z-10 w-full max-w-md bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-2xl">

        <h2 className="text-3xl font-bold text-center mb-4 bg-linear-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
          Analyze GitHub Profile
        </h2>

        <p className="text-gray-400 text-center mb-6 text-sm">
          Enter any GitHub username to analyze repositories, stars,
          activity score and developer level.
        </p>

        {/* 🔍 Search Component */}
        <Searchuser onSearch={handleSearch} />

      </div>
    </div>
  );
}

export default SearchUserPage;
