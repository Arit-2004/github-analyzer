import { Routes, Route } from "react-router-dom";
import SearchUserPage from "./pages/SearchUserPage.jsx";
import ProfilePage from "./pages/ProfilePage.jsx";
import RepoPage from "./pages/RepoPage.jsx";
import HomePage from "./pages/HomePage.jsx";

function App() {
  return (
    <>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/search" element={<SearchUserPage />} />
        <Route path="/profile/:username" element={<ProfilePage />} />
        <Route path="/repos" element={<RepoPage />} />
      </Routes>
    </>
  );
}

export default App;
