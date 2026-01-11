import React, { useState } from "react"; // <-- Add useState here

function Searchuser({ onSearch }) {
  const [username, setUsername] = useState("");

  const handleClick = () => {
    if (!username) return;
    onSearch(username);
  };

  return (
    <div className="flex flex-col gap-4">
      <input
        type="text"
        placeholder="Enter GitHub username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        className="px-4 py-3 rounded-xl bg-black/40 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
      />

      <button
        onClick={handleClick}
        className="py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-purple-500 to-pink-500 hover:scale-105 transition-transform duration-300 shadow-lg shadow-pink-500/30"
      >
        Analyze Profile
      </button>
    </div>
  );
}

export default Searchuser;
