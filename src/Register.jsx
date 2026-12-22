
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    createUserWithEmailAndPassword,
    updateProfile
} from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "./firebase";
import "./Register.css";

function Register() {
    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);

    async function handleRegister(e) {
        e.preventDefault();
        setError("");
        setLoading(true);

        const data = new FormData(e.currentTarget);

        const name = data.get("name").trim();
        const email = data.get("email").trim();
        const mobile = data.get("mobile").trim();
        const college = data.get("college").trim();
        const university = data.get("university");
        const branch = data.get("branch");
        const year = data.get("year");
        const password = data.get("password");
        const confirmPassword = data.get("confirmPassword");

        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            setLoading(false);
            return;
        }

        if (!/^[0-9]{10}$/.test(mobile)) {
            setError("Enter a valid 10-digit mobile number.");
            setLoading(false);
            return;
        }

        try {
            const result = await createUserWithEmailAndPassword(
                auth,
                email,
                password
            );

            await updateProfile(result.user, {
                displayName: name
            });

            await setDoc(doc(db, "students", result.user.uid), {
                name,
                email,
                mobile,
                college,
                university,
                branch,
                year,
                createdAt: new Date().toISOString()
            });

            navigate("/login");

        } catch (err) {
            console.error("Registration error:", err);

            if (err.code === "auth/email-already-in-use") {
                setError("This email is already registered.");
            } else if (err.code === "auth/weak-password") {
                setError("Password must contain at least 6 characters.");
            } else if (err.code === "auth/invalid-email") {
                setError("Enter a valid email address.");
            } else {
                setError("Registration failed. Please try again.");
            }
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="register-page">

            <div className="register-glow register-glow-one"></div>
            <div className="register-glow register-glow-two"></div>

            <div className="register-wrapper">

                {/* LEFT BRANDING */}

                <section className="register-info">

                    <div className="register-brand">
                        <div className="register-brand-icon">🎓</div>
                        <span>BTECH STUDENT HUB</span>
                    </div>

                    <div className="register-info-content">
                        <span className="register-tag">
                            YOUR FUTURE STARTS HERE
                        </span>

                        <h1>
                            Build Your
                            <span> Future.</span>
                            <br />
                            Shape Your
                            <span> Career.</span>
                        </h1>

                        <p>
                            One platform for your complete B.Tech journey.
                            Learn, practice, prepare and achieve your goals.
                        </p>

                        <div className="register-benefits">
                            <div>
                                <span>📚</span>
                                <p>
                                    <strong>Study Resources</strong>
                                    <small>Notes, syllabus and papers</small>
                                </p>
                            </div>

                            <div>
                                <span>🤖</span>
                                <p>
                                    <strong>AI Learning Assistant</strong>
                                    <small>Smart academic support</small>
                                </p>
                            </div>

                            <div>
                                <span>🚀</span>
                                <p>
                                    <strong>Career Preparation</strong>
                                    <small>Jobs and interview practice</small>
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="register-info-footer">
                        LEARN • GROW • SUCCEED
                    </div>

                </section>

                {/* REGISTRATION FORM */}

                <section className="register-form-section">

                    <div className="register-form-card">

                        <div className="register-form-heading">
                            <span className="register-small-tag">
                                JOIN OUR COMMUNITY
                            </span>

                            <h2>Create Account</h2>

                            <p>
                                Fill in your details to get started.
                            </p>
                        </div>

                        <form onSubmit={handleRegister}>

                            <div className="register-fields-grid">

                                <div className="register-field">
                                    <label>Full Name</label>
                                    <input
                                        name="name"
                                        placeholder="Enter your name"
                                        required
                                        autoComplete="name"
                                    />
                                </div>

                                <div className="register-field">
                                    <label>Mobile Number</label>
                                    <input
                                        name="mobile"
                                        type="tel"
                                        inputMode="numeric"
                                        pattern="[0-9]{10}"
                                        maxLength="10"
                                        placeholder="10-digit number"
                                        required
                                    />
                                </div>

                                <div className="register-field full-width">
                                    <label>Email Address</label>
                                    <input
                                        name="email"
                                        type="email"
                                        placeholder="Enter your email"
                                        autoComplete="email"
                                        required
                                    />
                                </div>

                                <div className="register-field full-width">
                                    <label>College Name</label>
                                    <input
                                        name="college"
                                        placeholder="Enter your college name"
                                        required
                                    />
                                </div>

                                <div className="register-field">
                                    <label>University</label>
                                    <select name="university" required defaultValue="">
                                        <option value="" disabled>
                                            Select University
                                        </option>
                                        <option value="JNTUA">JNTUA</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>

                                <div className="register-field">
                                    <label>Engineering Branch</label>
                                    <select name="branch" required defaultValue="">
                                        <option value="" disabled>
                                            Select Branch
                                        </option>
                                        <option value="CSE">CSE</option>
                                        <option value="IT">IT</option>
                                        <option value="ECE">ECE</option>
                                        <option value="EEE">EEE</option>
                                        <option value="Mechanical">Mechanical</option>
                                        <option value="Civil">Civil</option>
                                        <option value="CSD">CSD</option>
                                        <option value="CSE (Cyber Security)">CSE (Cyber Security)</option>
                                        <option value="CSE (AI & ML)">CSE (AI & ML)</option>
                                        <option value="CSE (Data Science)">CSE (Data Science)</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>

                                <div className="register-field full-width">
                                    <label>Current Academic Year</label>
                                    <select name="year" required defaultValue="">
                                        <option value="" disabled>
                                            Select Year
                                        </option>
                                        <option>1st Year</option>
                                        <option>2nd Year</option>
                                        <option>3rd Year</option>
                                        <option>4th Year</option>
                                    </select>
                                </div>

                                <div className="register-field full-width">
                                    <label>Password</label>
                                    <div className="register-password-box">
                                        <input
                                            name="password"
                                            type={showPassword ? "text" : "password"}
                                            placeholder="Create password"
                                            minLength="6"
                                            autoComplete="new-password"
                                            required
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                        >
                                            {showPassword ? "Hide" : "Show"}
                                        </button>
                                    </div>
                                </div>

                                <div className="register-field full-width">
                                    <label>Confirm Password</label>
                                    <div className="register-password-box">
                                        <input
                                            name="confirmPassword"
                                            type={showConfirm ? "text" : "password"}
                                            placeholder="Re-enter password"
                                            minLength="6"
                                            autoComplete="new-password"
                                            required
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowConfirm(!showConfirm)}
                                        >
                                            {showConfirm ? "Hide" : "Show"}
                                        </button>
                                    </div>
                                </div>

                            </div>

                            {error && (
                                <div className="register-error">
                                    {error}
                                </div>
                            )}

                            <button
                                type="submit"
                                className="register-submit"
                                disabled={loading}
                            >
                                {loading ? "Creating Account..." : "Create My Account →"}
                            </button>

                        </form>

                        <div className="register-login-link">
                            Already have an account?
                            <Link to="/login"> Login Here</Link>
                        </div>

                        <div className="register-bottom-text">
                            © 2026 BTech Student Hub
                        </div>

                    </div>

                </section>

            </div>
        </div>
    );
}

export default Register;
