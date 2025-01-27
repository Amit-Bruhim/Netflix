import './SignUpForm.css';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';


function SignUpForm() {
    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [displayName, setDisplayName] = useState("");
    const [photo, setPhoto] = useState(null);

    const HandlePhoto = async (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = () => {
                setPhoto(reader.result);
            };
            reader.readAsDataURL(file);
        }
    }

    const Submit = async (e) => {

        e.preventDefault();

        const userData = {
            username: username,
            password: password,
            confirmPassword: confirmPassword,
            name: displayName,
            photo: photo

        };

        try {
            const response = await fetch("http://localhost:5000/api/users", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(userData),
            });

            if (response.ok) {
                // const result = await response.json();
                alert("Welcome to Netflix!");
                navigate('/login');

            } else {
                const error = await response.json();
                alert(`Error: ${error.message}`);
            }
        } catch (error) {
            alert("There was an error with the request.");
        }
    }

    return (
        <>
            <div id="formContainer">
                <form id="signUpForm" onSubmit={Submit}>
                    <label htmlFor="Username">Username:</label>

                    <input type="text" id="Username" name="Username" value={username}
                        onChange={(e) => setUsername(e.target.value)} />

                    <label htmlFor="Password">Password: <i className="bi bi-info-circle" title="Password must be at least 8 characters long and include at least one letter, one number, and one special character."></i></label>


                    <input type="Password" id="Password" name="Password" value={password}
                        onChange={(e) => setPassword(e.target.value)} />

                    <label htmlFor="ConfirmPassword">Confirm Password:</label>
                    <input type="password" id="ConfirmPassword" name="ConfirmPassword" value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)} />
                    <label htmlFor="DisplayName">Display Name: <i title="The display name must contain only letters."
                        className="bi bi-info-circle"></i></label>
                    <input type="text" id="DisplayName" name="DisplayName" value={displayName}
                        onChange={(e) => setDisplayName(e.target.value)} />
                    <label htmlFor="photo">Photo:</label>
                    <input type="file" id="photo" name="photo" accept='image/*'
                        onChange={HandlePhoto} />
                    <br />
                    <input className="submit-btn" type="submit" value="Sign Up" />

                </form>
                {photo && <img src={photo} id="showPhoto" alt="selected"/>}
                {displayName && <label id="showname">{displayName}</label>}
                </div >
        </>
    );
}

export default SignUpForm;