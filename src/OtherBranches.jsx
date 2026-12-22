
import React, { useMemo, useState } from "react";
import "./OtherBranches.css";

// BRANCH DETAILS
export const branches = [
    {
        code: "ECE",
        name: "Electronics & Communication Engineering",
        icon: "📡",
        color: "blue",
        description:
            "Electronics, communication systems, VLSI and embedded technologies."
    },
    {
        code: "EEE",
        name: "Electrical & Electronics Engineering",
        icon: "⚡",
        color: "orange",
        description:
            "Electrical machines, power systems and renewable energy."
    },
    {
        code: "MECH",
        name: "Mechanical Engineering",
        icon: "⚙️",
        color: "purple",
        description:
            "Machines, manufacturing, thermal engineering and design."
    },
    {
        code: "CIVIL",
        name: "Civil Engineering",
        icon: "🏗️",
        color: "green",
        description:
            "Structural engineering, construction and infrastructure."
    }
];

// SEMESTERS
export const semesters = [
    "1-1", "1-2",
    "2-1", "2-2",
    "3-1", "3-2",
    "4-1", "4-2"
];

// JNTUA R23 SUBJECT DATA
export const subjectData = {
    ECE: {
        "1-1": [
            "Engineering Physics",
            "Linear Algebra & Calculus",
            "Basic Electrical & Electronics Engineering",
            "Engineering Graphics",
            "Introduction to Programming",
            "IT Workshop",
            "Engineering Physics Lab",
            "Electrical & Electronics Engineering Workshop",
            "Computer Programming Lab",
            "NSS/NCC/Scouts & Guides/Community Service"
        ],
        "1-2": [
            "Communicative English",
            "Chemistry",
            "Differential Equations & Vector Calculus",
            "Basic Civil & Mechanical Engineering",
            "Network Analysis",
            "Communicative English Lab",
            "Chemistry Lab",
            "Engineering Workshop",
            "Network Analysis and Simulation Laboratory",
            "Health and Wellness, Yoga and Sports"
        ],
        "2-1": [
            "Probability and Complex Variables",
            "Universal Human Values",
            "Signals, Systems and Stochastic Processes",
            "Electronic Devices and Circuits",
            "Digital Circuits Design",
            "Electronic Devices and Circuits Lab",
            "Digital Circuits & Signal Simulation Lab",
            "Python Programming",
            "Environmental Science"
        ],
        "2-2": [
            "Managerial Economics and Financial Analysis / Organizational Behavior / Business Environment",
            "Linear Control Systems",
            "EM Waves and Transmission Lines",
            "Electronic Circuits Analysis",
            "Analog and Digital Communications",
            "Electronic Circuits Analysis Lab",
            "Analog and Digital Communications Lab",
            "Soft Skills",
            "Design Thinking and Innovation"
        ],
        "3-1": [
            "Analog and Digital IC Applications",
            "Antennas & Wave Propagation",
            "Microprocessors and Microcontrollers",
            "Introduction to Quantum Technologies and Applications",
            "Professional Elective I: Computer Architecture & Organization / Information Theory and Coding / Detection and Estimation Theory",
            "Open Elective I",
            "Analog & Digital IC Applications Lab",
            "Microprocessors and Microcontrollers Lab",
            "PCB Design and Prototype Development",
            "Tinkering Lab",
            "Evaluation of Community Service Internship"
        ],
        "3-2": [
            "Digital Signal Processing",
            "Microwave and Optical Communications",
            "VLSI Design",
            "Professional Elective II: Electronic Measurements and Instrumentation / Embedded Systems & IoT / Speech Processing",
            "Professional Elective III: Digital Image Processing / Artificial Intelligence & Machine Learning / Satellite Communications",
            "Open Elective II",
            "Microwave and Optical Communications Lab",
            "VLSI Design Lab",
            "Machine Learning and DSP",
            "Technical Paper Writing & IPR",
            "Workshop"
        ],
        "4-1": [
            "Data Communications and Networking",
            "Management Course II: Business Ethics and Corporate Governance / E-Business / Management Science",
            "Professional Elective IV: Radar Engineering / DSP Processors & Architectures / Cellular & Mobile Communications",
            "Professional Elective V: Low Power VLSI Design / Wireless Sensor Networks / 5G Communications",
            "Open Elective III",
            "Open Elective IV",
            "Skill Enhancement: RF System Design Tools / Industrial IoT & Automation",
            "Gender Sensitization",
            "Evaluation of Industry Internship"
        ],
        "4-2": [
            "Internship",
            "Project"
        ]
    },

    EEE: {
        "1-1": [
            "Communicative English",
            "Chemistry",
            "Linear Algebra & Calculus",
            "Basic Civil & Mechanical Engineering",
            "Introduction to Programming",
            "Communicative English Lab",
            "Chemistry Lab",
            "Engineering Workshop",
            "Computer Programming Lab",
            "Health and Wellness, Yoga and Sports"
        ],
        "1-2": [
            "Engineering Physics",
            "Differential Equations & Vector Calculus",
            "Basic Electrical & Electronics Engineering",
            "Engineering Graphics",
            "IT Workshop",
            "Electrical Circuit Analysis-I",
            "Engineering Physics Lab",
            "Electrical & Electronics Engineering Workshop",
            "Electrical Circuit Analysis-I Lab",
            "NSS/NCC/Scouts & Guides/Community Service"
        ],
        "2-1": [
            "Complex Variables & Numerical Methods",
            "Universal Human Values",
            "Electromagnetic Field Theory",
            "Electrical Circuit Analysis-II",
            "DC Machines & Transformers",
            "Electrical Circuit Analysis-II and Simulation Lab",
            "DC Machines & Transformers Lab",
            "Data Structures",
            "Environmental Science"
        ],
        "2-2": [
            "Managerial Economics and Financial Analysis / Organizational Behavior / Business Environment",
            "Analog Circuits",
            "Power Systems-I",
            "Induction and Synchronous Machines",
            "Control Systems",
            "Induction and Synchronous Machines Lab",
            "Control Systems Lab",
            "Python Programming",
            "Design Thinking & Innovation"
        ],
        "3-1": [
            "Power Electronics",
            "Digital Circuits",
            "Power Systems-II",
            "Introduction to Quantum Technologies and Applications",
            "Professional Elective I: Signals and Systems / Electrical Safety and Risk Management / Utilization of Electrical Energy",
            "Open Elective I",
            "Power Electronics Lab",
            "Analog and Digital Circuits Lab",
            "Soft Skills",
            "Tinkering Lab",
            "Evaluation of Community Service Internship"
        ],
        "3-2": [
            "Electrical Measurements and Instrumentation",
            "Microprocessors and Microcontrollers",
            "Power System Analysis",
            "Professional Elective II: AI & ML for Electrical Engineers / Programmable Logic Controllers / Switchgear and Protection",
            "Professional Elective III: Communication Systems / Electric Drives / Renewable and Distributed Energy Technologies",
            "Open Elective II",
            "Electrical Measurements and Instrumentation Lab",
            "Microprocessors and Microcontrollers Lab",
            "Applications of Soft Computing Tools in Electrical Engineering",
            "Technical Paper Writing & IPR",
            "Workshop"
        ],
        "4-1": [
            "Power System Operation and Control",
            "Management Course II: Business Ethics and Corporate Governance / E-Business / Management Science",
            "Professional Elective IV: Digital Signal Processing / Electric Vehicle Technology / HVDC & FACTS",
            "Professional Elective V: Modern Control Theory / Switched Mode Power Conversion / Electrical Distribution System",
            "Open Elective III",
            "Open Elective IV",
            "Power Systems and Simulation Lab",
            "Gender Sensitization",
            "Evaluation of Industry Internship"
        ],
        "4-2": [
            "Internship",
            "Project"
        ]
    },

    MECH: {
        "1-1": [
            "Engineering Physics",
            "Linear Algebra & Calculus",
            "Basic Electrical & Electronics Engineering",
            "Engineering Graphics",
            "Introduction to Programming",
            "IT Workshop",
            "Engineering Physics Lab",
            "Electrical & Electronics Engineering Workshop",
            "Computer Programming Lab",
            "NSS/NCC/Scouts & Guides/Community Service"
        ],
        "1-2": [
            "Communicative English",
            "Engineering Chemistry",
            "Differential Equations & Vector Calculus",
            "Basic Civil & Mechanical Engineering",
            "Engineering Mechanics",
            "Communicative English Lab",
            "Engineering Chemistry Lab",
            "Engineering Workshop",
            "Engineering Mechanics Lab",
            "Health and Wellness, Yoga and Sports"
        ],
        "2-1": [
            "Numerical Methods & Transform Techniques",
            "Universal Human Values",
            "Thermodynamics",
            "Mechanics of Solids",
            "Material Science and Metallurgy",
            "Mechanics of Solids and Materials Science Lab",
            "Computer-Aided Machine Drawing",
            "Embedded Systems and IoT",
            "Python Programming",
            "Environmental Science"
        ],
        "2-2": [
            "Industrial Management",
            "Complex Variables, Probability and Statistics",
            "Manufacturing Processes",
            "Fluid Mechanics & Hydraulic Machines",
            "Theory of Machines",
            "Fluid Mechanics & Hydraulic Machines Lab",
            "Manufacturing Processes Lab",
            "Soft Skills",
            "Design Thinking & Innovation"
        ],
        "3-1": [
            "Machining Process",
            "Thermal Engineering",
            "Metrology and Measurements",
            "Introduction to Quantum Technologies and Applications",
            "Professional Elective I: Tool Design / Automobile Engineering / Mechanical Behaviour of Materials / Work Study and Ergonomics / Nano Technology",
            "Open Elective I",
            "Thermal Engineering Lab",
            "Dynamics Lab",
            "Machine Tools & Metrology Lab",
            "Engineering Science Tinkering Lab",
            "Evaluation of Community Service Internship"
        ],
        "3-2": [
            "Heat Transfer",
            "CAD/CAM",
            "Design of Machine Members",
            "Professional Elective II: Engineering Fracture Mechanics / Introduction to Turbo Machinery / Control Systems / Operations Research / Smart Materials",
            "Professional Elective III: Applications of Computational Fluid Dynamics / Industrial Safety / Design of Automobile Transmission Systems / Mechanics & Manufacturing of Composite Materials / Introduction to Hybrid and Electric Vehicles",
            "Open Elective II",
            "Heat Transfer Lab",
            "CAD/CAM Lab",
            "3D Printing Lab",
            "Technical Paper Writing and IPR",
            "Workshop"
        ],
        "4-1": [
            "AI & ML for Mechanical Engineering",
            "Management Course II: Business Ethics and Corporate Governance / E-Business / Management Science",
            "Professional Elective IV: Mechanical Vibrations / Finite Element Methods / Refrigeration & Air Conditioning / Mechatronics & MEMS / Power Plant Engineering",
            "Professional Elective V: Non-Conventional Energy Sources / Automation and Robotics / Non-Destructive Testing / Total Quality Management / Smart Manufacturing",
            "Open Elective III",
            "Open Elective IV",
            "Introduction to Drone Technology",
            "Gender Sensitization",
            "Evaluation of Industry Internship"
        ],
        "4-2": [
            "Internship",
            "Project"
        ]
    },

    CIVIL: {
        "1-1": [
            "Engineering Physics",
            "Linear Algebra & Calculus",
            "Basic Electrical & Electronics Engineering",
            "Engineering Graphics",
            "Introduction to Programming",
            "IT Workshop",
            "Engineering Physics Lab",
            "Electrical & Electronics Engineering Workshop",
            "Computer Programming Lab",
            "NSS/NCC/Scouts & Guides/Community Service"
        ],
        "1-2": [
            "Communicative English",
            "Engineering Chemistry",
            "Differential Equations & Vector Calculus",
            "Basic Civil & Mechanical Engineering",
            "Engineering Mechanics",
            "Communicative English Lab",
            "Engineering Chemistry Lab",
            "Engineering Workshop",
            "Engineering Mechanics & Building Practices Lab",
            "Health and Wellness, Yoga and Sports"
        ],
        "2-1": [
            "Numerical and Statistical Methods",
            "Universal Human Values",
            "Surveying",
            "Strength of Materials",
            "Fluid Mechanics",
            "Surveying Lab",
            "Strength of Materials Lab",
            "Building Planning and Drawing",
            "Environmental Science"
        ],
        "2-2": [
            "Managerial Economics and Financial Analysis / Organizational Behavior / Business Environment",
            "Engineering Geology",
            "Concrete Technology",
            "Structural Analysis",
            "Hydraulics & Hydraulic Machinery",
            "Concrete Technology Lab",
            "Engineering Geology Lab",
            "Soft Skills",
            "Design Thinking & Innovation"
        ],
        "3-1": [
            "Water Resources Engineering",
            "Design of Reinforced Concrete Structures",
            "Geotechnical Engineering",
            "Introduction to Quantum Technologies and Applications",
            "Professional Elective I: Pre-stressed Concrete / Air Pollution and Control / Environmental Impact Assessment",
            "Open Elective I",
            "Geotechnical Engineering Lab",
            "Fluid Mechanics Hydraulic Machines Lab",
            "Estimation, Specifications, Costing & Valuation",
            "Tinkering Lab",
            "Evaluation of Community Service Internship"
        ],
        "3-2": [
            "Design of Steel Structures",
            "Highway Engineering",
            "Environmental Engineering",
            "Professional Elective II: Design of Earthquake Resistant Structures / Open Channel Flow / Foundation Engineering",
            "Professional Elective III: Cost Effective Housing Techniques / Watershed Management / Advanced Structural Analysis",
            "Open Elective II",
            "Highway Engineering Lab",
            "Environmental Engineering Lab",
            "Building Information Modelling",
            "Technical Paper Writing & IPR",
            "Workshop"
        ],
        "4-1": [
            "Finite Element Methods",
            "Management Course II: Business Ethics and Corporate Governance / E-Business / Management Science",
            "Professional Elective IV: Geo-synthetics and Reinforced Earth Structures / Railways, Airports, Docks and Harbour Engineering / Experimental Stress Analysis",
            "Professional Elective V: Ground Improvement Techniques / Subsurface Investigation and Instrumentation / Transportation Economics",
            "Open Elective III",
            "Open Elective IV",
            "Skills in Civil Engineering Software (STAADPRO/CAD/TEKL)",
            "Gender Sensitization",
            "Evaluation of Industry Internship"
        ],
        "4-2": [
            "Internship",
            "Project"
        ]
    }
};

// MAIN COMPONENT
function OtherBranches() {
    const [selectedBranch, setSelectedBranch] = useState(null);
    const [semester, setSemester] = useState("1-1");
    const [searchTerm, setSearchTerm] = useState("");

    const filteredBranches = useMemo(() => {
        return branches.filter((branch) =>
            `${branch.name} ${branch.code}`
                .toLowerCase()
                .includes(searchTerm.toLowerCase())
        );
    }, [searchTerm]);

    const subjects = selectedBranch
        ? subjectData[selectedBranch.code]?.[semester] || []
        : [];

    const getResourceLink = (type, subject) => {
        const query =
            `${selectedBranch.name} ${subject} JNTUA R23 ${semester}`;

        if (type === "syllabus") {
            return `https://www.google.com/search?q=${encodeURIComponent(
                query + " syllabus PDF"
            )}`;
        }

        if (type === "notes") {
            return `https://www.google.com/search?q=${encodeURIComponent(
                query + " notes PDF"
            )}`;
        }

        if (type === "papers") {
            return `https://www.google.com/search?q=${encodeURIComponent(
                query + " previous question papers PDF"
            )}`;
        }

        return `https://www.youtube.com/results?search_query=${encodeURIComponent(
            query + " lectures"
        )}`;
    };

    const openBranch = (branch) => {
        setSelectedBranch(branch);
        setSemester("1-1");
        setSearchTerm("");
    };

    return (
        <div className="other-branches-page">

            <section className="branches-hero">
                <div className="hero-content">
                    <span className="hero-tag">
                        JNTUA STUDENT HUB
                    </span>

                    <h1>Explore Engineering Branches</h1>

                    <p>
                        Access semester-wise JNTUA R23 subjects,
                        study materials, previous papers and video lectures.
                    </p>
                </div>
            </section>

            {!selectedBranch ? (
                <section className="branches-overview">

                    <div className="section-heading">
                        <h2>Choose Your Engineering Branch</h2>
                        <p>
                            Select your branch to explore subjects and
                            learning resources.
                        </p>
                    </div>

                    <div className="branch-search">
                        <input
                            type="text"
                            placeholder="Search branch..."
                            value={searchTerm}
                            onChange={(e) =>
                                setSearchTerm(e.target.value)
                            }
                        />
                    </div>

                    <div className="branches-grid">
                        {filteredBranches.map((branch) => (
                            <div
                                className={`branch-card ${branch.color}`}
                                key={branch.code}
                            >
                                <div className="branch-icon">
                                    {branch.icon}
                                </div>

                                <h3>{branch.code}</h3>
                                <h4>{branch.name}</h4>
                                <p>{branch.description}</p>

                                <button
                                    onClick={() => openBranch(branch)}
                                    className="branch-btn"
                                >
                                    Explore Subjects →
                                </button>
                            </div>
                        ))}
                    </div>

                    {filteredBranches.length === 0 && (
                        <div className="empty-state">
                            No matching branch found.
                        </div>
                    )}
                </section>
            ) : (
                <section className="branch-details">

                    <button
                        className="back-btn"
                        onClick={() => {
                            setSelectedBranch(null);
                            setSemester("1-1");
                        }}
                    >
                        ← Back to Branches
                    </button>

                    <div className="selected-branch-header">
                        <div className="selected-branch-icon">
                            {selectedBranch.icon}
                        </div>

                        <div>
                            <span className="hero-tag">
                                JNTUA R23 REGULATION
                            </span>

                            <h2>{selectedBranch.name}</h2>

                            <p>
                                Semester-wise subjects and study resources
                            </p>
                        </div>
                    </div>

                    <div className="semester-section">
                        <h3>Select Semester</h3>

                        <div className="semester-grid">
                            {semesters.map((sem) => (
                                <button
                                    key={sem}
                                    className={
                                        semester === sem
                                            ? "semester-btn active"
                                            : "semester-btn"
                                    }
                                    onClick={() => setSemester(sem)}
                                >
                                    {sem.replace("-", " - ")}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="subjects-section">

                        <div className="subjects-heading">
                            <div>
                                <h2>
                                    {selectedBranch.code} - Semester{" "}
                                    {semester.replace("-", " - ")}
                                </h2>

                                <p>
                                    {subjects.length} subjects available
                                </p>
                            </div>

                            <span className="regulation-label">
                                R23 Regulation
                            </span>
                        </div>

                        {subjects.length > 0 ? (
                            <div className="subjects-grid">
                                {subjects.map((subject, index) => (
                                    <div
                                        className="subject-card"
                                        key={`${semester}-${index}`}
                                    >
                                        <div className="subject-number">
                                            {String(index + 1).padStart(2, "0")}
                                        </div>

                                        <div className="subject-content">
                                            <h3>{subject}</h3>

                                            <div className="resource-links">

                                                <a
                                                    href={getResourceLink(
                                                        "syllabus",
                                                        subject
                                                    )}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                >
                                                    📘 Syllabus
                                                </a>

                                                <a
                                                    href={getResourceLink(
                                                        "notes",
                                                        subject
                                                    )}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                >
                                                    📝 Notes
                                                </a>

                                                <a
                                                    href={getResourceLink(
                                                        "papers",
                                                        subject
                                                    )}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                >
                                                    📄 Previous Papers
                                                </a>

                                                <a
                                                    href={getResourceLink(
                                                        "lectures",
                                                        subject
                                                    )}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                >
                                                    ▶️ Video Lectures
                                                </a>

                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="empty-state">
                                No subjects available for this semester.
                            </div>
                        )}
                    </div>

                    <div className="resource-notice">
                        <h3>📌 Study Resource Information</h3>

                        <p>
                            Resource buttons open subject-specific search
                            results. Check the regulation and subject name
                            before downloading materials.
                        </p>
                    </div>

                </section>
            )}
        </div>
    );
}

export default OtherBranches;
