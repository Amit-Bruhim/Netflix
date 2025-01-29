import './App.css';
import Home from './Home/Home';
import SignUp from './SignUp/SignUp';
import LogIn from './LogIn/LogIn';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MovieDetails from './MovieDetails/MovieDetails';
import Search from './Search/Search';
import Admin from './Admin/Admin';
import Video from './Video/Video';
import { useEffect, useState } from "react";
import { Navigate } from 'react-router-dom';
 
// for test
import LogInHomePage from './LogInHomePage/LogInHomePage';


function App() {
  const [colorMode, setColorMode] = useState("dark");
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
            // alert("aaa")
          }
        }

        catch (error) {
          // alert("implement sign out")

        }
      }
      setLoading(false);
    };
    autoLogin();
    // set the theme color for the app
    const color = localStorage.getItem("theme")  
    setColorMode(color ? color: "dark")  
  }, []);


  function changeColor(){
    if (colorMode == "light"){
        setColorMode("dark");
        localStorage.setItem("theme", "dark")
    } else {
        setColorMode("light");
        localStorage.setItem("theme", "light")
    }
  }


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
    <div className={"app "+colorMode}>
      <BrowserRouter>
        <Routes>
          {/* Home Page */}
          <Route path="/" element={<Home />} />
          {/* Test */}
          <Route path="/signup" element={<SignUp />} />
          {/* Log In Page */}
          <Route path="/login" element={<LogIn setCurrentUser={setCurrentUser} setIsAdmin={setIsAdmin} />} />
          {/* Sign Up Page */}
          <Route path="/LogInHomePage" element={currentUser ? <LogInHomePage currentUser={currentUser} isAdmin={isAdmin} logout={logout} changeColor={changeColor} /> : <Navigate to="/" />} />
          {/*show movie details and recom*/}
          <Route path="/movie/:movieId" element={currentUser ? <MovieDetails currentUser={currentUser} /> : <Navigate to="/" />} />
          {/* Search Results Page */}
          <Route path="/search/:query" element={currentUser ? <Search currentUser={currentUser} /> : <Navigate to="/login" />} />
          {/* Video Page for each movie */}
          <Route path="/video/:movieId" element={<Video />} />
          {/* admin page */}
          <Route path="/admin" element={isAdmin ? <Admin currentUser={currentUser} /> : <Navigate to="/" />} />
          </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
