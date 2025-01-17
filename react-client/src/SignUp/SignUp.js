import './SignUp.css';
import SignUpForm from '../SignUpForm/SignUpForm';
import Headline from '../Headline/Headline';

function SignUp() {
    const user = "qwas.png";
    return (
        <>
            <img src={"http://localhost:5000/pictures/qwas.png"} alt="user picture" />


            <Headline />
            <SignUpForm />
        </>
    );
}

export default SignUp;