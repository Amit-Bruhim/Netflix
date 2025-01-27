import './SignUp.css';
import SignUpForm from '../SignUpForm/SignUpForm';
import Headline from '../Headline/Headline';
import { Link } from "react-router-dom";
import { BackIcon } from '../Icons/BackIcon';

function SignUp() {
    // const user = "qwas.png";
    // <img src={"http://localhost:5000/pictures/qwas.png"} alt="user picture" />
    return (
        <div className='singUp-container'>
            <Link to="/" className="back-button1"><BackIcon style={{ width: "60px", height: "60px", color: "#ffffff"}} /></Link>
            <Headline />
            <SignUpForm />
        </div>
    );
}

export default SignUp;