import { useNavigate } from "react-router-dom";

function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white flex items-center justify-center">

      {/* 🔮 Animated Background Blobs */}
      <div className="absolute top-[-120px] left-[-120px] w-72 h-72 bg-purple-600 rounded-full blur-3xl opacity-30 animate-pulse"></div>
      <div className="absolute bottom-[-120px] right-[-120px] w-80 h-80 bg-pink-600 rounded-full blur-3xl opacity-30 animate-pulse delay-1000"></div>
      <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-blue-600 rounded-full blur-3xl opacity-20 animate-pulse delay-500"></div>

      {/* 🌟 Main Content */}
      <div className="relative z-10 max-w-3xl text-center px-6">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-6 bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
          GitHub Profile Analyzer
        </h1>

        <p className="text-gray-300 text-lg md:text-xl leading-relaxed mb-8">
          Analyze any GitHub profile in seconds.  
          Get insights on repositories, stars, forks, activity level,
          programming languages, and an overall developer score — all in one place.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => navigate("/search")}
            className="px-8 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold shadow-lg hover:scale-105 hover:shadow-pink-500/40 transition-transform duration-300"
          >
            Analyze GitHub Profile
          </button>

          <button
            onClick={() => window.open("https://github.com/Arit-2004", "_blank")}
            className="px-8 py-3 rounded-xl border border-gray-500 text-gray-300 hover:bg-white/10 transition-all duration-300"
          >
            Explore GitHub
          </button>
        </div>

        {/* 📊 Feature Highlights */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
          <div className="bg-white/5 p-4 rounded-xl backdrop-blur-md hover:bg-white/10 transition">
            ⭐ Stars & Forks
          </div>
          <div className="bg-white/5 p-4 rounded-xl backdrop-blur-md hover:bg-white/10 transition">
            📈 Activity Score
          </div>
          <div className="bg-white/5 p-4 rounded-xl backdrop-blur-md hover:bg-white/10 transition">
            🧠 Skill Level
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;

