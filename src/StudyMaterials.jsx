
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./StudyMaterials.css";
const branches = [
    "All Branches",
    "CSE",
    "CSE (AI & ML)",
    "CSE (Data Science)",
    "Information Technology",
    "ECE",
    "EEE",
    "Mechanical Engineering",
    "Civil Engineering",
    "Chemical Engineering"
];

const regulations = ["R23", "R20", "R19", "R15"];
const years = ["I Year", "II Year", "III Year", "IV Year"];
const semesters = ["I Semester", "II Semester"];

function StudyMaterials() {
    const navigate = useNavigate();

    const [branch, setBranch] = useState("CSE");
    const [regulation, setRegulation] = useState("R23");
    const [year, setYear] = useState("I Year");
    const [semester, setSemester] = useState("I Semester");
    const [subject, setSubject] = useState("");

    const searchText = [
        "JNTUA BTech",
        branch === "All Branches" ? "" : branch,
        regulation,
        year,
        semester,
        subject
    ].filter(Boolean).join(" ");

    const googleLink = (type) =>
        `https://www.google.com/search?q=${encodeURIComponent(
            `${searchText} ${type}`
        )}`;

    const youtubeLink =
        `https://www.youtube.com/results?search_query=${encodeURIComponent(
            `${searchText} subject lectures playlist`
        )}`;

    const materials = [
        {
            icon: "📘",
            title: "Syllabus",
            description: "Course structure and subject syllabus.",
            link: googleLink("official syllabus PDF")
        },
        {
            icon: "📚",
            title: "Study Notes",
            description: "Subject-wise notes and explanations.",
            link: googleLink("study notes PDF")
        },
        {
            icon: "📝",
            title: "Previous Question Papers",
            description: "Previous university examination papers.",
            link: googleLink("previous question papers PDF")
        },
        {
            icon: "⭐",
            title: "Important Questions",
            description: "Important questions for exam preparation.",
            link: googleLink("important questions")
        },
        {
            icon: "📄",
            title: "Model Papers",
            description: "Model papers and practice questions.",
            link: googleLink("model question papers PDF")
        },
        {
            icon: "🎥",
            title: "YouTube Lectures",
            description: "Video lectures and subject playlists.",
            link: youtubeLink
        }
    ];

    return (
        <div className="study-page">
            <header className="navbar">
                <h2>🎓 BTech Student Hub</h2>
                <button onClick={() => navigate("/dashboard")}>
                    Dashboard
                </button>
            </header>

            <main className="study-container">
                <h1>📚 Study Materials</h1>

                <p className="study-subtitle">
                    Your complete B.Tech academic resource centre.
                </p>

                <section className="study-filters">
                    <div className="filter-box">
                        <label>Branch</label>
                        <select value={branch}
                            onChange={(e) => setBranch(e.target.value)}>
                            {branches.map(item => (
                                <option key={item}>{item}</option>
                            ))}
                        </select>
                    </div>

                    <div className="filter-box">
                        <label>Regulation</label>
                        <select value={regulation}
                            onChange={(e) => setRegulation(e.target.value)}>
                            {regulations.map(item => (
                                <option key={item}>{item}</option>
                            ))}
                        </select>
                    </div>

                    <div className="filter-box">
                        <label>Year</label>
                        <select value={year}
                            onChange={(e) => setYear(e.target.value)}>
                            {years.map(item => (
                                <option key={item}>{item}</option>
                            ))}
                        </select>
                    </div>

                    <div className="filter-box">
                        <label>Semester</label>
                        <select value={semester}
                            onChange={(e) => setSemester(e.target.value)}>
                            {semesters.map(item => (
                                <option key={item}>{item}</option>
                            ))}
                        </select>
                    </div>
                </section>

                <section className="subject-search">
                    <label htmlFor="subject-search">
                        Search Subject
                    </label>
                    <input
                        id="subject-search"
                        type="text"
                        placeholder="Example: Data Structures, DBMS, Java..."
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                    />
                    <p>
                        Enter a subject name to find its notes,
                        papers and video lectures.
                    </p>
                </section>

                <section className="selected-info">
                    <h2>{branch} – {regulation}</h2>
                    <p>{year} | {semester}</p>
                    {subject && <p>Subject: {subject}</p>}
                </section>

                <h2 className="study-section-title">
                    Available Learning Resources
                </h2>

                <section className="study-grid">
                    {materials.map(item => (
                        <article className="study-card" key={item.title}>
                            <div className="study-icon">{item.icon}</div>
                            <h3>{item.title}</h3>
                            <p>{item.description}</p>

                            <a
                                href={item.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="study-link"
                            >
                                Find Resources ↗
                            </a>
                        </article>
                    ))}
                </section>

                <section className="jntua-official">
                    <h2>🌐 Official JNTUA Resources</h2>
                    <p>
                        Access university syllabus, regulations,
                        academic notifications and updates.
                    </p>

                    <a
                        href="https://dap.jntua.ac.in/"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        JNTUA Academic Portal ↗
                    </a>

                    <br />

                    <a
                        href="https://www.jntua.ac.in/"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        JNTUA Official Website ↗
                    </a>
                </section>
            </main>
        </div>
    );
}

export default StudyMaterials;
