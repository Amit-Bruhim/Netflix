import './Home.css';
import { useNavigate } from 'react-router-dom';

function Home() {
    const navigate = useNavigate();

    // Navigation functions for "Sign Up" and "Sign In"
    const signupClicked = () => {
        navigate('/signup');
    };

    const loginClicked = () => {
        navigate('/login');
    };

    return (
        <div className="home-container">
            {/* Logo Image */}
            <div>
                <img src="/netflix_logo.png" alt="Logo" className="big-Netflix-logo" />
            </div>
            

            <div className="home-text">
                <h1>Movies, TV shows, and more - Unlimited!</h1>
                <p>Have an account? Click below to sign in.</p>
                {/* Bootstrap button for "Sign In" */}
                <button onClick={loginClicked} id="HomeLogIn" type="button">
                    Log In
                </button>
                <p>Want to start watching? Click below to sign up.</p>
                {/* Bootstrap button for "Sign Up" */}
                < button onClick={signupClicked} type="button" className="join-now-btn">
                    Join Now
                </button>
            </div>
        </div>
    );
}

export default Home;
