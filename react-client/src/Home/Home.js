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
            <div className="home-text">
                <h1>Movies, TV shows, and more - Unlimited!</h1>
                <p>Want to start watching? Click below to sign up.</p>
                {/* Bootstrap button for "Sign Up" */}
                < button onClick={signupClicked} type="button" className="btn btn-primary">
                    Sign Up
                </button>
                <p>Already have an account? Click below to sign in.</p>
                {/* Bootstrap button for "Sign In" */}
                <button onClick={loginClicked} type="button" className="btn btn-secondary">
                    Log In
                </button>
            </div>
        </div>
    );
}

export default Home;
