import './LogIn.css';
import LogInForm from '../LogInForm/LogInForm';
import Headline from '../Headline/Headline';

function SignUp({setCurrentUser}) {
    return (
        <div className="login-container">
            <Headline />
            <LogInForm setCurrentUser={setCurrentUser}/>
        </div>
    );
}

export default SignUp;