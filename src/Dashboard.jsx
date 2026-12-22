
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { signOut, onAuthStateChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "./firebase";
import "./Dashboard.css";

function Dashboard() {
    const navigate = useNavigate();

    const [studentName, setStudentName] = useState("Student");
    const [profilePhoto, setProfilePhoto] = useState("");

    // Load logged-in student's profile details and photo
    useEffect(() => {
        let isMounted = true;

        const unsubscribe = onAuthStateChanged(auth, async (user) => {
            if (!user) {
                navigate("/login", { replace: true });
                return;
            }

            const name =
                user.displayName ||
                user.email?.split("@")[0] ||
                "Student";

            if (isMounted) {
                setStudentName(name);
            }

            try {
                const profileRef = doc(db, "students", user.uid);
                const profileSnap = await getDoc(profileRef);

                if (isMounted && profileSnap.exists()) {
                    const data = profileSnap.data();

                    setStudentName(
                        data.fullName || name
                    );

                    setProfilePhoto(data.photoData || "");
                }
            } catch (error) {
                console.error("Profile loading error:", error);
            }
        });

        return () => {
            isMounted = false;
            unsubscribe();
        };
    }, [navigate]);

    const initials = studentName
        .split(" ")
        .filter(Boolean)
        .map((word) => word.charAt(0))
        .join("")
        .slice(0, 2)
        .toUpperCase();

    // Sidebar menu
    const menuItems = [
        { icon: "⌂", name: "Dashboard", path: "/dashboard" },
        { icon: "▤", name: "Study Materials", path: "/study-materials" },
        { icon: "🎓", name: "JNTUA CSE", path: "/jntua" },
        { icon: "🏛", name: "Other Branches", path: "/other-branches" },
        { icon: "✦", name: "AI Assistant", path: "/ai-chat" },
        { icon: "💼", name: "Internships & Jobs", path: "/internships" },
        { icon: "✓", name: "Online Quiz", path: "/online-quiz" },
        { icon: "🎯", name: "Interview Preparation", path: "/interview-prep" },
        { icon: "📊", name: "CGPA Calculator", path: "/cgpa-calculator" },
        { icon: "🔔", name: "Notifications", path: "/notifications" },
        { icon: "▦", name: "Exam Timetable", path: "/exam-timetable" },
        { icon: "💻", name: "Coding Practice", path: "/coding-practice" },
        { icon: "📚", name: "Notes Upload", path: "/notes-upload" },
        { icon: "▧", name: "Resume Builder", path: "/resume-builder" },
        { icon: "♙", name: "My Profile", path: "/profile" }
    ];

    // Quick access cards
    const quickItems = [
        {
            icon: "📚",
            title: "Study Materials",
            desc: "Notes, syllabus and previous papers",
            path: "/study-materials"
        },
        {
            icon: "🎓",
            title: "JNTUA CSE",
            desc: "CSE subjects and semester resources",
            path: "/jntua"
        },
        {
            icon: "🏛️",
            title: "Other Branches",
            desc: "Explore engineering branches",
            path: "/other-branches"
        },
        {
            icon: "🤖",
            title: "AI Assistant",
            desc: "Get help with technical subjects",
            path: "/ai-chat"
        },
        {
            icon: "📝",
            title: "Online Quiz",
            desc: "Practice MCQ questions",
            path: "/online-quiz"
        },
        {
            icon: "🎯",
            title: "Interview Preparation",
            desc: "Prepare for HR, Technical and BPO interviews",
            path: "/interview-prep"
        },
        {
            icon: "📅",
            title: "Exam Timetable",
            desc: "Add and manage your exam schedule",
            path: "/exam-timetable"
        },
        {
            icon: "📚",
            title: "Notes Upload",
            desc: "Upload and share PDF notes",
            path: "/notes-upload"
        },
        {
            icon: "📄",
            title: "Resume Builder",
            desc: "Create your professional resume",
            path: "/resume-builder"
        },
        {
            icon: "💼",
            title: "Placement Preparation",
            desc: "Prepare for campus placements and jobs",
            path: "/placement-prep"
        },
        {
            icon: "📊",
            title: "CGPA Calculator",
            desc: "Calculate your semester GPA",
            path: "/cgpa-calculator"
        },
        {
            icon: "👤",
            title: "My Profile",
            desc: "Manage academic information",
            path: "/profile"
        }
    ];

    // Logout
    async function handleLogout() {
        try {
            await signOut(auth);
            navigate("/login", { replace: true });
        } catch (error) {
            console.error("Logout error:", error);
            alert("Logout failed. Please try again.");
        }
    }

    return (
        <div className="dashboard-layout">

            {/* SIDEBAR */}
            <aside className="sidebar">

                <div className="sidebar-brand">
                    <div className="brand-icon">🎓</div>
                    <div>
                        <h2>BTech Hub</h2>
                        <span>STUDENT PORTAL</span>
                    </div>
                </div>

                <p className="menu-label">MAIN MENU</p>

                <nav className="sidebar-menu">
                    {menuItems.map((item) => (
                        <button
                            key={item.path}
                            className={`sidebar-link ${item.name === "Dashboard" ? "active" : ""
                                }`}
                            onClick={() => navigate(item.path)}
                        >
                            <span className="menu-icon">{item.icon}</span>
                            {item.name}
                        </button>
                    ))}
                </nav>

                {/* SIDEBAR BOTTOM */}
                <div className="sidebar-bottom">

                    <div className="sidebar-student">

                        {profilePhoto ? (
                            <img
                                src={profilePhoto}
                                alt="Profile"
                                className="student-avatar student-avatar-photo"
                            />
                        ) : (
                            <div className="student-avatar">
                                {initials}
                            </div>
                        )}

                        <div>
                            <strong>{studentName}</strong>
                            <span>B.Tech Student</span>
                        </div>

                    </div>

                    <button
                        className="sidebar-logout"
                        onClick={handleLogout}
                    >
                        ↪ Logout
                    </button>

                </div>

            </aside>

            {/* MAIN CONTENT */}
            <main className="dashboard-main">

                {/* TOPBAR */}
                <header className="dashboard-topbar">

                    <div>
                        <span className="topbar-small">
                            STUDENT PORTAL
                        </span>
                        <h2>Dashboard</h2>
                    </div>

                    <button
                        className="top-profile"
                        onClick={() => navigate("/profile")}
                    >
                        {profilePhoto ? (
                            <img
                                src={profilePhoto}
                                alt="Profile"
                                className="top-profile-photo"
                            />
                        ) : (
                            <span className="top-profile-initials">
                                {initials}
                            </span>
                        )}
                        My Profile
                    </button>

                </header>

                <div className="dashboard-content">

                    {/* WELCOME BANNER */}
                    <section className="welcome-banner">

                        <div>
                            <span className="welcome-tag">
                                WELCOME TO YOUR LEARNING SPACE
                            </span>

                            <h1>Hello, {studentName}!</h1>

                            <p>
                                Learn something new today.
                                Your B.Tech journey starts here.
                            </p>

                            <button
                                onClick={() => navigate("/study-materials")}
                            >
                                Explore Materials →
                            </button>
                        </div>

                        <div className="welcome-illustration">
                            📚
                        </div>

                    </section>

                    {/* STATISTICS */}
                    <section className="stats-grid">

                        <div className="stat-card">
                            <span>LEARNING FEATURES</span>
                            <h2>{quickItems.length}</h2>
                            <p>Explore your learning tools</p>
                        </div>

                        <div className="stat-card">
                            <span>AVAILABLE SECTIONS</span>
                            <h2>{menuItems.length}</h2>
                            <p>Student portal sections</p>
                        </div>

                        <div className="stat-card">
                            <span>ACADEMIC SEMESTERS</span>
                            <h2>8</h2>
                            <p>Complete B.Tech journey</p>
                        </div>

                    </section>

                    {/* QUICK ACCESS */}
                    <section className="dashboard-section">

                        <div className="section-heading">
                            <div>
                                <span>QUICK ACCESS</span>
                                <h2>Continue Learning</h2>
                            </div>
                        </div>

                        <div className="quick-grid">

                            {quickItems.map((item, index) => (
                                <button
                                    className="quick-card"
                                    key={`${item.path}-${index}`}
                                    onClick={() => navigate(item.path)}
                                >
                                    <div className="quick-icon">
                                        {item.icon}
                                    </div>

                                    <h3>{item.title}</h3>
                                    <p>{item.desc}</p>
                                    <span>Open section →</span>
                                </button>
                            ))}

                        </div>

                    </section>

                    {/* FOOTER */}
                    <footer className="dashboard-footer">
                        <span>© 2026 BTech Student Hub</span>
                        <span>Learn • Grow • Succeed</span>
                    </footer>

                </div>

            </main>

        </div>
    );
}

export default Dashboard;
