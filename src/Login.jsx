
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    signInWithEmailAndPassword,
    sendPasswordResetEmail
} from "firebase/auth";
import { auth } from "./firebase";
import "./Login.css";

function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleLogin(e) {
        e.preventDefault();
        setError("");
        setSuccess("");
        setLoading(true);

        try {
            await signInWithEmailAndPassword(
                auth,
                email.trim(),
                password
            );

            navigate("/dashboard", { replace: true });
        } catch (err) {
            switch (err.code) {
                case "auth/invalid-credential":
                case "auth/wrong-password":
                case "auth/user-not-found":
                    setError("Incorrect email or password.");
                    break;

                case "auth/invalid-email":
                    setError("Please enter a valid email address.");
                    break;

                case "auth/too-many-requests":
                    setError("Too many attempts. Try again later.");
                    break;

                case "auth/network-request-failed":
                    setError("Please check your internet connection.");
                    break;

                default:
                    setError("Login failed. Please try again.");
            }
        } finally {
            setLoading(false);
        }
    }

    async function handleForgotPassword() {
        setError("");
        setSuccess("");

        if (!email.trim()) {
            setError("Enter your registered email first.");
            return;
        }

        setLoading(true);

        try {
            await sendPasswordResetEmail(auth, email.trim());
            setSuccess(
                "Password reset email sent. Check your inbox and spam folder."
            );
        } catch (err) {
            setError(
                err.code === "auth/user-not-found"
                    ? "No account found with this email."
                    : "Unable to send reset email. Please try again."
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="login-page">
            <div className="login-layout">

                <section className="login-left">

                    <div className="brand-logo">
                        <span>🎓</span>
                        <span>BTech Student Hub</span>
                    </div>

                    <div className="welcome-content">
                        <span className="welcome-label">
                            YOUR STUDENT COMPANION
                        </span>

                        <h1>
                            Learn Better.
                            <br />
                            Grow Faster.
                            <br />
                            <span>Achieve More.</span>
                        </h1>

                        <p>
                            Everything you need for your B.Tech journey
                            in one place. Study materials, exam preparation,
                            career guidance and more.
                        </p>

                        <div className="feature-list">
                            <div>✓ Semester-wise Study Materials</div>
                            <div>✓ JNTUA Syllabus & Resources</div>
                            <div>✓ Career and Placement Preparation</div>
                        </div>
                    </div>

                    <div className="left-footer">
                        Empowering Engineering Students
                    </div>

                </section>

                <section className="login-right">

                    <div className="login-form-wrapper">

                        <div className="form-top">
                            <span className="form-icon">👋</span>
                            <span className="form-tag">WELCOME BACK</span>
                        </div>

                        <h2>Student Login</h2>

                        <p className="form-description">
                            Enter your details to access your account.
                        </p>

                        <form onSubmit={handleLogin}>

                            <label>Email Address</label>

                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="you@example.com"
                                required
                            />

                            <div className="password-label">
                                <label>Password</label>

                                <button
                                    type="button"
                                    onClick={handleForgotPassword}
                                    disabled={loading}
                                >
                                    Forgot password?
                                </button>
                            </div>

                            <div className="password-field">

                                <input
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Enter your password"
                                    required
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? "Hide" : "Show"}
                                </button>

                            </div>

                            {error && (
                                <div className="login-alert error">
                                    {error}
                                </div>
                            )}

                            {success && (
                                <div className="login-alert success">
                                    {success}
                                </div>
                            )}

                            <button
                                type="submit"
                                className="submit-login"
                                disabled={loading}
                            >
                                {loading ? "Signing in..." : "Sign In"}
                                {!loading && <span> →</span>}
                            </button>

                        </form>

                        <div className="signup-area">
                            New to BTech Student Hub?
                            <Link to="/register"> Create an account</Link>
                        </div>

                        <div className="form-footer">
                            © 2026 BTech Student Hub
                        </div>

                    </div>

                </section>

            </div>
        </div>
    );
}

export default Login;
