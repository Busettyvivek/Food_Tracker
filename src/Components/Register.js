import React from "react";
import '../Styles/Register.css';
function Register(){
    return(
        <>
        <div className="container">
            <h1>Happening now</h1>
            <h3>Join today.</h3>
            <div className="up-btn-container">
                <button className="up-btn">Sign up with Google</button>
                <button className="up-btn">Sign up with Apple</button>
            </div>
            
            <h4 >OR</h4>
            <button>Create account</button>
            <span><h6>By signing up, you agree to the <button>Terms of Service</button>and <button>Privacy Policy</button>,including<button>Cookie Use.</button></h6></span>
            <h4>Already have an account?</h4>
            <button>Sign in</button><br></br>
            <button>Get the app</button>
        </div>
        </>
    )
}

export default Register;