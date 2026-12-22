
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./InternshipPortal.css";

const opportunities = [
    {
        title: "Python Development Intern",
        company: "Internship Opportunities",
        type: "Internship",
        mode: "Offline / Hybrid",
        location: "Hyderabad",
        skills: "Python, SQL, Programming",
        eligibility: "B.Tech CSE / IT students",
        link: "https://internshala.com/internships/"
    },
    {
        title: "Web Development Intern",
        company: "Internship Opportunities",
        type: "Internship",
        mode: "Remote",
        location: "Remote",
        skills: "HTML, CSS, JavaScript, React",
        eligibility: "Students and freshers",
        link: "https://internshala.com/internships/"
    },
    {
        title: "Software Developer - Fresher",
        company: "Entry Level Opportunities",
        type: "Full Time",
        mode: "On-site",
        location: "Hyderabad",
        skills: "Java, Python, SQL, DSA",
        eligibility: "B.Tech graduates",
        link: "https://www.naukri.com/fresher-jobs"
    },
    {
        title: "Data Analyst Intern",
        company: "Internship Opportunities",
        type: "Internship",
        mode: "Remote",
        location: "Remote",
        skills: "Excel, Python, SQL",
        eligibility: "B.Tech / Degree students",
        link: "https://internshala.com/internships/"
    },
    {
        title: "Graduate Trainee",
        company: "Entry Level Opportunities",
        type: "Full Time",
        mode: "On-site",
        location: "India",
        skills: "Communication, Problem Solving",
        eligibility: "Recent graduates",
        link: "https://www.linkedin.com/jobs/"
    },
    {
        title: "Frontend Developer",
        company: "Entry Level Opportunities",
        type: "Full Time",
        mode: "Hybrid",
        location: "Hyderabad",
        skills: "React, JavaScript, CSS",
        eligibility: "Freshers with project experience",
        link: "https://www.naukri.com/fresher-jobs"
    }
];

function InternshipPortal() {
    const navigate = useNavigate();
    const [search, setSearch] = useState("");
    const [type, setType] = useState("All");
    const [mode, setMode] = useState("All");

    const filtered = useMemo(() => {
        return opportunities.filter((job) => {
            const text = `${job.title} ${job.company} ${job.skills} ${job.location}`.toLowerCase();

            return (
                text.includes(search.toLowerCase()) &&
                (type === "All" || job.type === type) &&
                (mode === "All" || job.mode === mode)
            );
        });
    }, [search, type, mode]);

    return (
        <div className="internship-page">
            <header className="internship-header">
                <button onClick={() => navigate("/dashboard")}>
                    ← Dashboard
                </button>
                <h1>💼 Internship & Job Portal</h1>
                <p>Explore opportunities and take the next step in your career.</p>
            </header>

            <main className="internship-container">
                <div className="internship-banner">
                    <h2>Your Career Starts Here!</h2>
                    <p>Find internships and entry-level job opportunities.</p>
                </div>

                <section className="internship-filters">
                    <input
                        placeholder="Search jobs, skills or location..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                    <select value={type} onChange={(e) => setType(e.target.value)}>
                        <option>All</option>
                        <option>Internship</option>
                        <option>Full Time</option>
                    </select>

                    <select value={mode} onChange={(e) => setMode(e.target.value)}>
                        <option>All</option>
                        <option>Remote</option>
                        <option>On-site</option>
                        <option>Hybrid</option>
                        <option>Offline / Hybrid</option>
                    </select>
                </section>

                <div className="internship-results">
                    <h2>Available Opportunities</h2>
                    <span>{filtered.length} results</span>
                </div>

                <section className="internship-grid">
                    {filtered.length === 0 ? (
                        <div className="internship-empty">
                            No matching opportunities found.
                        </div>
                    ) : (
                        filtered.map((job, index) => (
                            <article className="internship-card" key={index}>
                                <div className="job-icon">💼</div>
                                <span className="job-type">{job.type}</span>
                                <h3>{job.title}</h3>
                                <p className="job-company">{job.company}</p>

                                <div className="job-details">
                                    <p>📍 {job.location}</p>
                                    <p>🏢 {job.mode}</p>
                                    <p>🎓 {job.eligibility}</p>
                                </div>

                                <div className="job-skills">
                                    <strong>Skills:</strong>
                                    <p>{job.skills}</p>
                                </div>

                                <a
                                    href={job.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    View & Apply ↗
                                </a>
                            </article>
                        ))
                    )}
                </section>

                <div className="internship-note">
                    <strong>Note:</strong> These are sample opportunity categories
                    with job-search links, not verified live vacancies. Check
                    eligibility and company details before applying.
                </div>
            </main>
        </div>
    );
}

export default InternshipPortal;
