import './SignUpForm.css';


function SignUpForm() {
    return (
        <>
        <div id="formContainer">
            <form id="signUpForm">
                    <label htmlFor="Username">Username:</label>

                    <input type="text" id="Username" name="Username" />

                    <label htmlFor="Password">Password:</label>

                    <input type="Password" id="Password" name="Password" />

                    <label htmlFor="ConfirmPassword">Confirm Password:</label>
                    <input type="password" id="ConfirmPassword" name="ConfirmPassword" />

                    <label htmlFor="DisplayName">Display Name:</label>
                    <input type="text" id="DisplayName" name="DisplayName" />

                    <br />
                    <input id="submit" type="submit" value="Sign Up" />
                

            </form>
            </div>
        </>
    );
}

export default SignUpForm;