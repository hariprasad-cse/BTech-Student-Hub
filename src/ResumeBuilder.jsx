
import { useState } from "react";
import "./ResumeBuilder.css";

function ResumeBuilder() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        location: "",
        careerObjective: "",
        college: "",
        degree: "B.Tech",
        branch: "Computer Science and Engineering",
        graduationYear: "",
        cgpa: "",
        skills: "",
        projects: "",
        internships: "",
        certifications: ""
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="resume-page">
            <header className="resume-header">
                <div>
                    <h1>Resume Builder</h1>
                    <p>Create your professional student resume</p>
                </div>
                <button onClick={() => window.history.back()}>
                    ← Back
                </button>
            </header>

            <div className="resume-layout">
                <section className="resume-form">
                    <h2>Personal Information</h2>

                    {[
                        ["name", "Full Name"],
                        ["email", "Email Address"],
                        ["phone", "Phone Number"],
                        ["location", "Location"]
                    ].map(([name, label]) => (
                        <label key={name}>
                            {label}
                            <input
                                name={name}
                                value={form[name]}
                                onChange={handleChange}
                                placeholder={`Enter ${label}`}
                            />
                        </label>
                    ))}

                    <label>
                        Career Objective
                        <textarea name="careerObjective" value={form.careerObjective}
                            onChange={handleChange} />
                    </label>

                    <h2>Education</h2>

                    {[
                        ["college", "College Name"],
                        ["graduationYear", "Graduation Year"],
                        ["cgpa", "CGPA"]
                    ].map(([name, label]) => (
                        <label key={name}>
                            {label}
                            <input name={name} value={form[name]}
                                onChange={handleChange} />
                        </label>
                    ))}

                    <label>
                        Degree / Branch
                        <input name="branch" value={form.branch}
                            onChange={handleChange} />
                    </label>

                    <h2>Skills & Experience</h2>

                    {[
                        ["skills", "Technical Skills"],
                        ["projects", "Projects"],
                        ["internships", "Internships"],
                        ["certifications", "Certifications"]
                    ].map(([name, label]) => (
                        <label key={name}>
                            {label}
                            <textarea name={name} value={form[name]}
                                onChange={handleChange}
                                placeholder="Enter each item on a new line" />
                        </label>
                    ))}

                    <button className="resume-download" onClick={handlePrint}>
                        Download / Print Resume
                    </button>
                </section>

                <section className="resume-preview">
                    <div className="resume-paper">
                        <h1>{form.name || "Your Name"}</h1>
                        <p>
                            {[form.email, form.phone, form.location]
                                .filter(Boolean).join(" | ") || "Email | Phone | Location"}
                        </p>

                        <hr />

                        <h3>CAREER OBJECTIVE</h3>
                        <p>{form.careerObjective || "Your career objective will appear here."}</p>

                        <h3>EDUCATION</h3>
                        <p><strong>{form.degree} - {form.branch}</strong></p>
                        <p>{form.college}</p>
                        <p>Graduation: {form.graduationYear} | CGPA: {form.cgpa}</p>

                        <h3>TECHNICAL SKILLS</h3>
                        <p>{form.skills || "Your skills will appear here."}</p>

                        <h3>PROJECTS</h3>
                        <p>{form.projects || "Your projects will appear here."}</p>

                        <h3>INTERNSHIPS</h3>
                        <p>{form.internships || "Your internships will appear here."}</p>

                        <h3>CERTIFICATIONS</h3>
                        <p>{form.certifications || "Your certifications will appear here."}</p>
                    </div>
                </section>
            </div>
        </div>
    );
}

export default ResumeBuilder;
