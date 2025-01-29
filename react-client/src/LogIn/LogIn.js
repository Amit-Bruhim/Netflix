import './LogIn.css';
import LogInForm from '../LogInForm/LogInForm';
import Headline from '../Headline/Headline';
import { Link } from "react-router-dom";
import { BackIcon } from '../Icons/BackIcon';

function SignUp({setCurrentUser , setIsAdmin}) {
    return (
        <div>
            <Link to="/" className="back-button1"><BackIcon style={{ width: "60px", height: "60px", color: "#ffffff"}} /></Link>
            
            <div className="login-container">
            <Headline />
            <LogInForm setCurrentUser={setCurrentUser} setIsAdmin={setIsAdmin}/>
        </div>
        </div>

        
    );
}

export default SignUp;