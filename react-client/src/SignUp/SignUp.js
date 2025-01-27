import './SignUp.css';
import SignUpForm from '../SignUpForm/SignUpForm';
import Headline from '../Headline/Headline';

function SignUp() {
    // const user = "qwas.png";
    // <img src={"http://localhost:5000/pictures/qwas.png"} alt="user picture" />
    return (
        <div className='singUp-container'>
            <Headline />
            <SignUpForm />
        </div>
    );
}

export default SignUp;