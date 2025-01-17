import './Input.css';

function Input({label, type, id, onChange, value}) {
    return (
        <>
            <div className="Input">
                <div className="mb-3 justify-content-center d-flex">
                    <label htmlFor={id} className="form-label ">
                        {label}:
                    </label>

                    <input
                        type={type}
                        className="form-control SignUpInput"
                        id={id}
                    />
                </div>
            </div>

        </>
    );
}

export default Input;