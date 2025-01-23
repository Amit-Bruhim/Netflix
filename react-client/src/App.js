import './App.css';
import Home from './Home/Home';
import SignUp from './SignUp/SignUp';
import LogIn from './LogIn/LogIn';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MovieDetails from './MovieDetails/MovieDetails';
import Search from './Search/Search';
import Admin from './Admin/Admin';
import Video from './Video/Video';
import { useState } from 'react';
// for test
import LogInHomePage from './LogInHomePage/LogInHomePage';


function App() {
  const[currentUser, setCurrentUser] = useState(null);
  return (
    <BrowserRouter>
      <Routes>
        {/* Test */}
        <Route path="/LogInHomePage" element={<LogInHomePage />} />
        {/* Home Page */}
        <Route path="/" element={<Home />} />
        {/* Sign Up Page */}
        <Route path="/signup" element={<SignUp />} />
        {/* Log In Page */}
        <Route path="/login" element={<LogIn />} />
        {/*show movie details and recom*/}
        <Route path="/movie/:movieId" element={<MovieDetails currentUser={currentUser}/>}/>
        {/* Search Results Page */}
        <Route path="/search/:query" element={<Search currentUser={currentUser}/>}/>
        {/* Video Page for each movie */}
        <Route path="/video/:movieId" element={<MovieDetails currentUser={currentUser}/>}/>
        {/* admin page */}
        <Route path="/admin" element={<Admin currentUser={currentUser}/>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
