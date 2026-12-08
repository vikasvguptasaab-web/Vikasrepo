
import React from "react";

class Login extends React.Component {
    render() {
        return (
            <div className="loginw">

                <img
                    src="/login.jpg"
                    className="log-img"
                    alt="login"
                />

                <div className="login-table">

                    <h2>LOG IN</h2>

                    <form className="login-table2">

                        <b>Name</b>
                        <input type="text" placeholder="Enter name...." />

                        <b>E-mail</b>
                        <input type="email" placeholder="Enter email...." />

                        <b>Password</b>
                        <input type="password" placeholder="Enter password...." />

                        <button type="submit" className="login-button">
                            LOG IN
                        </button>

                        <button type="button" className="login-button">
                            SIGN-UP
                        </button>

                    </form>

                </div>

            </div>
        );
    }
}

export default Login;
