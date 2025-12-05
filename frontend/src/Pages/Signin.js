import React, { useContext, useState } from "react";
import "./Signin.css";
import axios from "axios";
import { AuthContext } from "../Context/AuthContext.js";

function Signin() {
    const [showSignUp, setShowSignUp] = useState(false);

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [name, setName] = useState("");

    const [error, setError] = useState("");

    const { dispatch } = useContext(AuthContext);
    const API_URL = process.env.REACT_APP_API_URL;

    /* ------------------- LOGIN CALL ------------------- */
    const loginCall = async (userCredential, dispatch) => {
        dispatch({ type: "LOGIN_START" });
        setError("");

        try {
            const res = await axios.post(API_URL + "api/auth/signin", userCredential);

            const user = res.data.user;

            dispatch({
                type: "LOGIN_SUCCESS",
                payload: { ...user, _id: user.id }
            });

            // Show alert instead of redirect
            alert("You are logged in successfully!");

            // ✅ Optional: you can redirect manually after alert if needed
            // history.push("/dashboard@member");

        } catch (err) {
            dispatch({ type: "LOGIN_FAILURE", payload: err });
            setError("Invalid email or password");
        }
    };

    /* ------------------- SIGNUP CALL ------------------- */
    const signupCall = async () => {
        setError("");

        try {
            await axios.post(API_URL + "api/auth/signup", {
                name,
                email,
                password,
            });

            alert("Signup successful! You can now log in.");
            setShowSignUp(false);

        } catch (err) {
            const errorMsg = err.response?.data?.msg || "Signup failed. Try again.";
            setError(errorMsg);
        }
    };

    const handleLogin = (e) => {
        e.preventDefault();
        loginCall({ email, password }, dispatch);
    };

    const handleSignup = (e) => {
        e.preventDefault();
        signupCall();
    };

    return (
        <div className="signin-container">
            <div className="signin-card">

                {/* ================= SIGN-IN FORM ================= */}
                {!showSignUp && (
                    <form onSubmit={handleLogin}>
                        <h2 className="signin-title">Log in</h2>
                        <p className="line"></p>

                        {error && <div className="error-message"><p>{error}</p></div>}

                        <div className="signin-fields">

                            <label><b>Email</b></label>
                            <input
                                className="signin-textbox"
                                type="email"
                                placeholder="Enter Email"
                                required
                                onChange={(e) => setEmail(e.target.value)}
                            />

                            <label><b>Password</b></label>
                            <input
                                className="signin-textbox"
                                type="password"
                                minLength="6"
                                placeholder="Enter Password"
                                required
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>

                        <button className="signin-button">Log In</button>
                        <a className="forget-pass" href="#home">Forgot password?</a>
                    </form>
                )}

                {/* ================= SIGN-UP FORM ================= */}
                {showSignUp && (
                    <form onSubmit={handleSignup}>
                        <h2 className="signin-title">Sign Up</h2>
                        <p className="line"></p>

                        {error && <div className="error-message"><p>{error}</p></div>}

                        <div className="signin-fields">
                            <label><b>Name</b></label>
                            <input
                                className="signin-textbox"
                                type="text"
                                placeholder="Enter Full Name"
                                required
                                onChange={(e) => setName(e.target.value)}
                            />

                            <label><b>Email</b></label>
                            <input
                                className="signin-textbox"
                                type="email"
                                placeholder="Enter Email"
                                required
                                onChange={(e) => setEmail(e.target.value)}
                            />

                            <label><b>Password</b></label>
                            <input
                                className="signin-textbox"
                                type="password"
                                minLength="6"
                                placeholder="Create Password"
                                required
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>

                        <button className="signin-button">Sign Up</button>
                    </form>
                )}

                {/* TOGGLE BUTTON */}
                <div className="signup-option">
                    {!showSignUp ? (
                        <p className="signup-question">
                            Don't have an account?{" "}
                            <span
                                style={{ color: "blue", cursor: "pointer" }}
                                onClick={() => setShowSignUp(true)}
                            >
                                Signup
                            </span>
                        </p>
                    ) : (
                        <p className="signup-question">
                            Already have an account?{" "}
                            <span
                                style={{ color: "blue", cursor: "pointer" }}
                                onClick={() => setShowSignUp(false)}
                            >
                                Signin
                            </span>
                        </p>
                    )}
                </div>

            </div>
        </div>
    );
}

export default Signin;
