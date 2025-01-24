import './App.css';
import Home from './Home/Home';
import SignUp from './SignUp/SignUp';
import LogIn from './LogIn/LogIn';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MovieDetails from './MovieDetails/MovieDetails';
import Search from './Search/Search';
import Admin from './Admin/Admin';
import { useEffect, useState } from "react";

// for test
import LogInHomePage from './LogInHomePage/LogInHomePage';


function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const autoLogin = async () => {
      const token = localStorage.getItem("token");
      if (token) {
        // console.log(token)
        try {
          const response = await fetch("http://localhost:5000/api/tokens", {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              "Authorization": token
            },
          });
          if (response.status === 200) {
            const data = await response.json();
            setCurrentUser(data.userID);
            setIsAdmin(data.isAdmin);
          }
          if (response.status === 400) {
            alert("aaa")
          }
        }

        catch (error) {
          alert("implement sign out")

        }
      }
      setLoading(false);
    };
    autoLogin();
  }, []);

  function logout(navigate) {
    setIsAdmin(false);
    localStorage.removeItem("token");
    setCurrentUser(null);
    navigate("/");
  }

  function expiredToken(navigate){
    alert("Invalid token, please log in again");
    logout(navigate)
  }

  if(loading){
    return <div></div>
  }
  return (
    <BrowserRouter>
      <Routes>
        {/* Test */}
        <Route path="/LogInHomePage" element={<LogInHomePage currentUser={currentUser} isAdmin={isAdmin} logout={logout} />} />
        {/* Home Page */}
        <Route path="/" element={<Home />} />
        {/* Sign Up Page */}
        <Route path="/signup" element={<SignUp />} />
        {/* Log In Page */}
        <Route path="/login" element={<LogIn setCurrentUser={setCurrentUser} setIsAdmin={setIsAdmin} />} />
        {/*show movie details and recom*/}
        <Route path="/movie/:movieId" element={<MovieDetails currentUser={currentUser} />} />
        {/* Search Results Page */}
        <Route path="/search/:query" element={<Search currentUser={currentUser} />} />
        {/* admin page */}
        <Route path="/admin" element={<Admin currentUser={currentUser} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
