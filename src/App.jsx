import "./css/App.css";
import Favorites from "./pages/Favorites";
import Home from "./pages/Home";
import {Routes, Route} from "react-router-dom";
import {MovieProvider} from "./contexts/MovieContext";
import NavBar from "./components/NavBar";

function App() {
  return (
    <MovieProvider>
      <NavBar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/favorites" element={<Favorites />} />
        </Routes>
      </main>
    </MovieProvider>
  );
}

export default App;

// favorites end time: 53:05
// video - https://www.youtube.com/watch?v=G6D9cBaLViA&list=PLqYpdn2fEKRMibmNMJGt6tXcik9MR3luf
// github - https://github.com/techwithtim/Learn-React-In-One-Project
// API: https://www.themoviedb.org/settings/api
