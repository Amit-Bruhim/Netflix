import './LogIn.css';
import LogInForm from '../LogInForm/LogInForm';
import Headline from '../Headline/Headline';

function SignUp({setCurrentUser , setIsAdmin}) {
    return (
        <div className="login-container">
            <Headline />
            <LogInForm setCurrentUser={setCurrentUser} setIsAdmin={setIsAdmin}/>
        </div>
    );
}

export default SignUp;