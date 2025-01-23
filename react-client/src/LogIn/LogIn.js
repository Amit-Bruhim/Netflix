import './LogIn.css';
import LogInForm from '../LogInForm/LogInForm';
import Headline from '../Headline/Headline';

function SignUp() {
    return (
        <div className="login-container">
            <Headline />
            <LogInForm/>
        </div>
    );
}

export default SignUp;