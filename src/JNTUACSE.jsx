
import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./JNTUACSE.css";

const I_II_YEAR_PDF =
    "https://dap.jntua.ac.in/wp-content/uploads/2024/08/5.-JNTUA-B.Tech_.-CSE-R23-I-II-Year-Course-Structure-and-Syllabus.pdf";

const IV_YEAR_PDF =
    "https://app.jntua.ac.in/uploads/5_JNTUA_B_Tech_CSE_R23_IV_Year_Course_Structure_and_Syllabus_88284a4800.pdf";

const semesters = [
    {
        name: "I Year - I Semester",
        subjects: [
            ["23A52201T", "Communicative English"],
            ["23A51202T", "Chemistry"],
            ["23A54101", "Linear Algebra & Calculus"],
            ["23A01201T", "Basic Civil & Mechanical Engineering"],
            ["23A05101T", "Introduction to Programming"],
            ["23A52201P", "Communicative English Lab"],
            ["23A51202P", "Chemistry Lab"],
            ["23A03201", "Engineering Workshop"],
            ["23A05101P", "Computer Programming Lab"],
            ["23A99201", "Health and Wellness, Yoga and Sports"]
        ]
    },
    {
        name: "I Year - II Semester",
        subjects: [
            ["23A56101T", "Engineering Physics"],
            ["23A54201", "Differential Equations & Vector Calculus"],
            ["23A02101T", "Basic Electrical & Electronics Engineering"],
            ["23A03101T", "Engineering Graphics"],
            ["23A05102", "IT Workshop"],
            ["23A05201T", "Data Structures"],
            ["23A56101P", "Engineering Physics Lab"],
            ["23A02101P", "Electrical & Electronics Engineering Workshop"],
            ["23A05201P", "Data Structures Lab"],
            ["23A99101", "NSS / NCC / Scouts & Guides / Community Service"]
        ]
    },
    {
        name: "II Year - I Semester",
        subjects: [
            ["23A54301", "Discrete Mathematics & Graph Theory"],
            ["23A52301", "Universal Human Values 2"],
            ["23A30402", "Digital Logic and Computer Organization"],
            ["23A05302T", "Advanced Data Structures & Algorithms Analysis"],
            ["23A05303T", "Object-Oriented Programming Through JAVA"],
            ["23A05302P", "Advanced Data Structures and Algorithms Analysis Lab"],
            ["23A05303P", "Object-Oriented Programming Through JAVA Lab"],
            ["23A05304", "Python Programming"],
            ["23A99301", "Environmental Science"]
        ]
    },
    {
        name: "II Year - II Semester",
        subjects: [
            ["23A52402a", "Managerial Economics and Financial Analysis"],
            ["23A52402b", "Organizational Behavior - Alternative"],
            ["23A52402c", "Business Environment - Alternative"],
            ["23A54401", "Probability & Statistics"],
            ["23A35401T", "Operating Systems"],
            ["23A05402T", "Database Management Systems"],
            ["23A05403", "Software Engineering"],
            ["23A35401P", "Operating Systems Lab"],
            ["23A05402P", "Database Management Systems Lab"],
            ["23A52401", "Full Stack Development - I"],
            ["23A99401", "Design Thinking & Innovation"]
        ]
    },
    {
        name: "III Year - I Semester",
        subjects: [
            ["23A31301T", "Artificial Intelligence"],
            ["23A05501T", "Computer Networks & Internet Protocols"],
            ["23A05502", "Automata Theory and Compiler Design"],
            ["23A05503", "Introduction to Quantum Technologies and Applications"],
            ["23A05504a", "Object Oriented Analysis and Design - PE I"],
            ["23A05504b", "Soft Computing - PE I"],
            ["23A04503T", "Microprocessors & Microcontrollers - PE I"],
            ["23A05504c", "Data Warehousing & Data Mining - PE I"],
            ["Open Elective I", "Open Elective - I"],
            ["23A31301P", "Artificial Intelligence Lab"],
            ["23A05501P", "Computer Networks & Internet Protocols Lab"],
            ["23A05506", "Full Stack Development - II"],
            ["23A03508", "Tinkering Lab"],
            ["23A05507", "Evaluation of Community Service Internship"]
        ]
    },
    {
        name: "III Year - II Semester",
        subjects: [
            ["23A31401T", "Machine Learning"],
            ["23A37501T", "Cloud Computing"],
            ["23A05601T", "Cryptography & Network Security"],
            ["23A05602a", "Software Testing Methodologies - PE II"],
            ["23A38502", "Cyber Security - PE II"],
            ["23A05602b", "DevOps - PE II"],
            ["23A05602c", "Embedded Systems Design - PE II"],
            ["23A05603a", "Software Project Management - PE III"],
            ["23A05603b", "Mobile Adhoc Networks - PE III"],
            ["23A31501", "Natural Language Processing - PE III"],
            ["23A05603c", "Distributed Operating System - PE III"],
            ["Open Elective II", "Open Elective - II"],
            ["23A31401P", "Machine Learning Lab"],
            ["23A05601P", "Cryptography & Network Security Lab"],
            ["23A52501", "Soft Skills"],
            ["23A52601", "Technical Paper Writing & IPR"],
            ["23A05604", "Workshop"]
        ]
    },
    {
        name: "IV Year - I Semester",
        subjects: [
            ["23A30602T", "Deep Learning"],
            ["23A52701a", "Business Ethics and Corporate Governance - Management II"],
            ["23A52701b", "E-Business - Management II"],
            ["23A52701c", "Management Science - Management II"],
            ["23A05701a", "Software Architecture & Design Patterns - PE IV"],
            ["23A05701b", "Blockchain Technology - PE IV"],
            ["23A05701c", "Augmented Reality & Virtual Reality - PE IV"],
            ["23A35501T", "Internet of Things - PE IV"],
            ["23A05702a", "Agile Methodologies - PE V"],
            ["23A05702b", "Metaverse - PE V"],
            ["23A30604a", "Computer Vision - PE V"],
            ["23A05702c", "Cyber Physical Systems - PE V"],
            ["Open Elective III", "Open Elective - III"],
            ["Open Elective IV", "Open Elective - IV"],
            ["23A05703", "Prompt Engineering"],
            ["23A52702", "Gender Sensitization"],
            ["23A05704", "Evaluation of Industry Internship"]
        ]
    },
    {
        name: "IV Year - II Semester",
        subjects: [
            ["23A05801", "Internship"],
            ["23A05802", "Project"]
        ]
    }
];

const openElectives = {
    "Open Elective I": [
        "Green Buildings",
        "Construction Technology and Management",
        "Electrical Safety Practices and Standards",
        "Sustainable Energy Technologies",
        "Electronic Circuits",
        "Quantum Technologies and Applications",
        "Mathematics for Machine Learning and AI",
        "Materials Characterization Techniques",
        "Chemistry of Energy Systems",
        "English for Competitive Examinations",
        "Entrepreneurship and New Venture Creation"
    ],
    "Open Elective II": [
        "Disaster Management",
        "Sustainability in Engineering Practices",
        "Renewable Energy Sources",
        "Automation and Robotics",
        "Digital Electronics",
        "Optimization Techniques for Engineers",
        "Mathematical Foundation of Quantum Technologies",
        "Physics of Electronic Materials and Devices",
        "Chemistry of Polymers and Applications",
        "Academic Writing and Public Speaking"
    ],
    "Open Elective III": [
        "Building Materials and Services",
        "Environmental Impact Assessment",
        "Smart Grid Technologies",
        "3D Printing Technologies",
        "Microprocessors and Microcontrollers",
        "Wavelet Transforms and its Applications",
        "Smart Materials and Devices",
        "Introduction to Quantum Mechanics",
        "Green Chemistry and Catalysis for Sustainable Environment",
        "Employability Skills"
    ],
    "Open Elective IV": [
        "Geo-Spatial Technologies",
        "Solid Waste Management",
        "Electric Vehicles",
        "Total Quality Management",
        "Transducers and Sensors",
        "Introduction to Quantum Computing",
        "Financial Mathematics",
        "Sensors and Actuators for Engineering Applications",
        "Chemistry of Nanomaterials and Applications",
        "Literary Vibes"
    ]
};

function makeLinks(subjectName) {
    const query = encodeURIComponent("JNTUA R23 CSE " + subjectName);

    return {
        youtube: `https://www.youtube.com/results?search_query=${query}+lectures`,
        notes: `https://www.google.com/search?q=${query}+notes+PDF`,
        papers: `https://www.google.com/search?q=${query}+previous+question+papers`
    };
}

function JNTUACSE() {
    const navigate = useNavigate();
    const [selectedSemester, setSelectedSemester] = useState(0);
    const [search, setSearch] = useState("");

    const subjects = useMemo(() => {
        const list = semesters[selectedSemester]?.subjects || [];
        return list.filter(subject =>
            subject.join(" ").toLowerCase().includes(search.toLowerCase())
        );
    }, [selectedSemester, search]);

    return (
        <div className="jntua-page">
            <header className="navbar">
                <h2>🎓 BTech Student Hub</h2>
                <button onClick={() => navigate("/dashboard")}>
                    Dashboard
                </button>
            </header>

            <main className="jntua-content">
                <h1>💻 CSE Branch</h1>
                <p>JNTUA R23 Computer Science and Engineering Study Materials</p>

                <div className="semester-buttons">
                    {semesters.map((semester, index) => (
                        <button
                            key={semester.name}
                            className={
                                selectedSemester === index ? "active-semester" : ""
                            }
                            onClick={() => {
                                setSelectedSemester(index);
                                setSearch("");
                            }}
                        >
                            {semester.name}
                        </button>
                    ))}
                </div>

                <input
                    className="subject-search"
                    type="text"
                    placeholder="Search subject or subject code..."
                    value={search}
                    onChange={event => setSearch(event.target.value)}
                />

                <h2>{semesters[selectedSemester].name} Subjects</h2>

                <div className="subject-grid">
                    {subjects.length > 0 ? (
                        subjects.map(([code, name]) => {
                            const links = makeLinks(name);

                            return (
                                <div className="subject-card" key={code}>
                                    <h3>📘 {name}</h3>
                                    <p><strong>Code:</strong> {code}</p>

                                    {openElectives[code] && (
                                        <div>
                                            <strong>Available options:</strong>
                                            <ul>
                                                {openElectives[code].map(option => (
                                                    <li key={option}>{option}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}

                                    <div className="subject-links">
                                        <a href={links.youtube} target="_blank" rel="noreferrer">
                                            ▶ YouTube
                                        </a>
                                        <a href={links.notes} target="_blank" rel="noreferrer">
                                            📄 Study Notes
                                        </a>
                                        <a href={links.papers} target="_blank" rel="noreferrer">
                                            📝 Previous Papers
                                        </a>
                                    </div>

                                    {openElectives[name] && (
                                        <div className="elective-options">
                                            <strong>Elective options:</strong>
                                            <ul>
                                                {openElectives[name].map(option => (
                                                    <li key={option}>{option}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                </div>
                            );
                        })
                    ) : (
                        <p>No subjects found.</p>
                    )}
                </div>

                <hr style={{ margin: "28px 0" }} />

                <section className="official-section">
                    <h2>📚 Official JNTUA Syllabus PDFs</h2>
                    <p>Official R23 CSE course structure and syllabus documents.</p>

                    <div className="pdf-grid">
                        <a
                            href={I_II_YEAR_PDF}
                            target="_blank"
                            rel="noreferrer"
                            className="pdf-card"
                        >
                            <span className="pdf-icon">📘</span>
                            <div className="pdf-info">
                                <h3>I & II Year CSE</h3>
                                <p>R23 Course Structure and Syllabus</p>
                            </div>
                            <span className="pdf-action">View PDF ↗</span>
                        </a>

                        <a
                            href={IV_YEAR_PDF}
                            target="_blank"
                            rel="noreferrer"
                            className="pdf-card"
                        >
                            <span className="pdf-icon">📗</span>
                            <div className="pdf-info">
                                <h3>IV Year CSE</h3>
                                <p>R23 Course Structure and Syllabus</p>
                            </div>
                            <span className="pdf-action">View PDF ↗</span>
                        </a>

                        <a
                            href="https://dap.jntua.ac.in/"
                            target="_blank"
                            rel="noreferrer"
                            className="pdf-card"
                        >
                            <span className="pdf-icon">🌐</span>
                            <div className="pdf-info">
                                <h3>JNTUA Website</h3>
                                <p>Academic Regulations and Updates</p>
                            </div>
                            <span className="pdf-action">Visit ↗</span>
                        </a>
                    </div>
                </section>

                <p style={{ marginTop: "24px", color: "#666" }}>
                    Note: Professional and Open Electives are alternatives.
                    Select the subject offered by your college.
                </p>
            </main>
        </div>
    );
}

export default JNTUACSE;
