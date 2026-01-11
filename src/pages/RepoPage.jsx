import React from "react";
import { useLocation, Link } from "react-router-dom";

function RepoPage() {
  const location = useLocation();
  const { repos, user } = location.state || {};

  if (!repos || repos.length === 0) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
        <p>No repository data available.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">
          {user?.login}'s Repositories
        </h2>

        <Link
          to="/"
          className="bg-gray-700 px-4 py-2 rounded-lg hover:bg-gray-600"
        >
          ⬅ Back
        </Link>
      </div>

      {/* Repo Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {repos.map((repo) => (
          <div
            key={repo.id}
            className="bg-gray-800 p-5 rounded-xl shadow-md hover:scale-105 transition"
          >
            <h3 className="text-lg font-semibold mb-2">
              {repo.name}
            </h3>

            <p className="text-sm text-gray-300 mb-3">
              {repo.description || "No description available"}
            </p>

            <div className="flex justify-between text-sm">
              <span>⭐ {repo.stargazers_count}</span>
              <span>🍴 {repo.forks_count}</span>
              <span>🛠 {repo.language || "N/A"}</span>
            </div>

            <a
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-4 text-blue-400 hover:underline"
            >
              View on GitHub →
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RepoPage;
