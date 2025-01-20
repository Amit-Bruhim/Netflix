import './App.css';
import Home from './Home/Home';
import SignUp from './SignUp/SignUp';
import LogIn from './LogIn/LogIn';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Home Page */}
        <Route path="/" element={<Home />} />
        {/* Sign Up Page */}
        <Route path="/signup" element={<SignUp />} />
        {/* Log In Page */}
        <Route path="/login" element={<LogIn />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
