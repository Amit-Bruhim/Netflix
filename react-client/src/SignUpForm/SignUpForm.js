import './SignUpForm.css';
import Input from '../Input/Input';
import SignUpButton from '../SignUpButton/SignUpButton';

function SignUpForm() {
    return (
        <>
            <div className="container justify-content-center" id="formSignUp">
                <Input label="name" type="String" id = "name"></Input>
                <Input label="username" type="String" id = "username"></Input>
                <Input label="password" type="password" id = "password"></Input>
                <Input label="password verification" type="password" id = "password verification"></Input>
                <Input label="photo" type="file" id = "formFile"></Input>
                <SignUpButton/>
            </div>
        </>
    );
}

export default SignUpForm;