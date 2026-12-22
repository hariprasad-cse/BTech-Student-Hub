
import React, { useState } from "react";
import "./PlacementPrep.css";

const questions = [
    {
        category: "Aptitude",
        question: "What is 20% of 250?",
        options: ["25", "40", "50", "60"],
        answer: "50",
        explanation: "250 × 20 / 100 = 50"
    },
    {
        category: "Aptitude",
        question: "A train travels 120 km in 2 hours. Find its speed.",
        options: ["40 km/h", "50 km/h", "60 km/h", "80 km/h"],
        answer: "60 km/h",
        explanation: "Speed = Distance / Time = 120 / 2 = 60 km/h."
    },
    {
        category: "Aptitude",
        question: "Find the next number: 2, 4, 8, 16, ?",
        options: ["20", "24", "32", "36"],
        answer: "32",
        explanation: "Every number is multiplied by 2."
    },
    {
        category: "Reasoning",
        question: "Find the odd one out.",
        options: ["Apple", "Mango", "Carrot", "Banana"],
        answer: "Carrot",
        explanation: "Carrot is a vegetable; others are fruits."
    },
    {
        category: "Reasoning",
        question: "If CAT = DBU, then DOG = ?",
        options: ["EPH", "EOG", "FPI", "DPH"],
        answer: "EPH",
        explanation: "Each letter moves one position forward."
    },
    {
        category: "Coding",
        question: "Which keyword is used to define a function in Python?",
        options: ["function", "def", "fun", "define"],
        answer: "def",
        explanation: "Python uses the def keyword."
    },
    {
        category: "Coding",
        question: "Which data structure follows FIFO?",
        options: ["Stack", "Queue", "Tree", "Graph"],
        answer: "Queue",
        explanation: "Queue follows First In First Out."
    },
    {
        category: "Coding",
        question: "Which language runs on the JVM?",
        options: ["HTML", "CSS", "Java", "SQL"],
        answer: "Java",
        explanation: "Java bytecode runs on the Java Virtual Machine."
    }
];

const hrQuestions = [
    {
        q: "Tell me about yourself.",
        a: "My name is ______. I am pursuing B.Tech in Computer Science. I have knowledge of programming, databases and web development. I am a quick learner and interested in starting my career with your company."
    },
    {
        q: "Why should we hire you?",
        a: "As a fresher, I am eager to learn new technologies. I have good problem-solving skills and a positive attitude. I will work sincerely and contribute to the team."
    },
    {
        q: "What are your strengths?",
        a: "My strengths are quick learning, time management, teamwork and adaptability."
    },
    {
        q: "What is your weakness?",
        a: "Sometimes I spend extra time understanding a task completely. I am improving my time management and prioritization."
    },
    {
        q: "Where do you see yourself in five years?",
        a: "I see myself as a skilled professional with good technical knowledge, taking responsibility and contributing to the growth of the organization."
    },
    {
        q: "Why do you want to join our company?",
        a: "I want to join your company because it provides an opportunity to learn, improve my skills and work with experienced professionals."
    }
];

const companies = [
    {
        name: "TCS",
        topics: "Quantitative aptitude, verbal ability, reasoning, programming fundamentals and interview preparation."
    },
    {
        name: "Infosys",
        topics: "Logical reasoning, mathematical ability, puzzles, coding and technical interviews."
    },
    {
        name: "Wipro",
        topics: "Aptitude, communication, coding fundamentals and HR interview."
    },
    {
        name: "Accenture",
        topics: "Cognitive ability, technical fundamentals, coding and communication."
    },
    {
        name: "Cognizant",
        topics: "Programming, SQL, aptitude, communication and technical interview."
    },
    {
        name: "Capgemini",
        topics: "Pseudocode, aptitude, logical reasoning, coding and interview preparation."
    }
];

function PlacementPrep() {
    const [tab, setTab] = useState("Aptitude");
    const [index, setIndex] = useState(0);
    const [selected, setSelected] = useState("");
    const [checked, setChecked] = useState(false);
    const [score, setScore] = useState(0);
    const [answered, setAnswered] = useState([]);
    const [openHR, setOpenHR] = useState(-1);

    const filteredQuestions = questions.filter(
        item => item.category === tab
    );

    const current = filteredQuestions[index];

    function changeTab(value) {
        setTab(value);
        setIndex(0);
        setSelected("");
        setChecked(false);
    }

    function checkAnswer() {
        if (!selected || checked) return;

        setChecked(true);

        if (
            selected === current.answer &&
            !answered.includes(tab + index)
        ) {
            setScore(score + 1);
        }

        setAnswered([...answered, tab + index]);
    }

    function nextQuestion() {
        setIndex((index + 1) % filteredQuestions.length);
        setSelected("");
        setChecked(false);
    }

    function resetQuiz() {
        setIndex(0);
        setSelected("");
        setChecked(false);
        setScore(0);
        setAnswered([]);
    }

    return (
        <div className="placement-page">

            <header className="placement-header">
                <div>
                    <span className="placement-label">CAREER DEVELOPMENT</span>
                    <h1>Placement Preparation</h1>
                    <p>Prepare today. Get ready for your dream job.</p>
                </div>
                <div className="placement-icon">💼</div>
            </header>

            <div className="placement-stats">
                <div className="placement-stat">
                    <span>📚</span>
                    <h2>3</h2>
                    <p>Practice Categories</p>
                </div>
                <div className="placement-stat">
                    <span>❓</span>
                    <h2>{questions.length}</h2>
                    <p>Practice Questions</p>
                </div>
                <div className="placement-stat">
                    <span>🏢</span>
                    <h2>{companies.length}</h2>
                    <p>Company Guides</p>
                </div>
            </div>

            <div className="placement-tabs">
                {["Aptitude", "Reasoning", "Coding"].map(item => (
                    <button
                        key={item}
                        className={tab === item ? "active" : ""}
                        onClick={() => changeTab(item)}
                    >
                        {item}
                    </button>
                ))}
            </div>

            <section className="placement-card">
                <div className="placement-card-heading">
                    <div>
                        <span className="placement-label">PRACTICE TEST</span>
                        <h2>{tab} Questions</h2>
                    </div>
                    <span className="score-badge">Score: {score}</span>
                </div>

                {current && (
                    <>
                        <div className="question-count">
                            Question {index + 1} of {filteredQuestions.length}
                        </div>

                        <h3 className="placement-question">
                            {current.question}
                        </h3>

                        <div className="placement-options">
                            {current.options.map(option => (
                                <button
                                    key={option}
                                    className={`placement-option ${selected === option ? "selected" : ""
                                        } ${checked && option === current.answer
                                            ? "correct"
                                            : ""
                                        } ${checked &&
                                            selected === option &&
                                            selected !== current.answer
                                            ? "wrong"
                                            : ""
                                        }`}
                                    onClick={() => !checked && setSelected(option)}
                                >
                                    {option}
                                </button>
                            ))}
                        </div>

                        {checked && (
                            <div className="placement-explanation">
                                <strong>
                                    {selected === current.answer
                                        ? "Correct Answer! 🎉"
                                        : "Correct answer: " + current.answer}
                                </strong>
                                <p>{current.explanation}</p>
                            </div>
                        )}

                        <div className="placement-actions">
                            <button
                                className="primary-btn"
                                onClick={checkAnswer}
                                disabled={!selected || checked}
                            >
                                Check Answer
                            </button>

                            <button
                                className="secondary-btn"
                                onClick={nextQuestion}
                            >
                                Next Question →
                            </button>
                        </div>

                        <button className="reset-btn" onClick={resetQuiz}>
                            Reset Practice
                        </button>
                    </>
                )}
            </section>

            <section className="placement-section">
                <div className="placement-section-title">
                    <span className="placement-label">INTERVIEW READY</span>
                    <h2>HR Interview Questions</h2>
                    <p>Practice common questions asked in interviews.</p>
                </div>

                <div className="hr-list">
                    {hrQuestions.map((item, i) => (
                        <div className="hr-item" key={i}>
                            <button
                                className="hr-question"
                                onClick={() => setOpenHR(openHR === i ? -1 : i)}
                            >
                                <span>{item.q}</span>
                                <span>{openHR === i ? "−" : "+"}</span>
                            </button>

                            {openHR === i && (
                                <div className="hr-answer">
                                    {item.a}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </section>

            <section className="placement-section">
                <div className="placement-section-title">
                    <span className="placement-label">COMPANY PREPARATION</span>
                    <h2>Top IT Companies</h2>
                    <p>Important areas to prepare for company selection processes.</p>
                </div>

                <div className="company-grid">
                    {companies.map(company => (
                        <div className="company-card" key={company.name}>
                            <div className="company-logo">🏢</div>
                            <h3>{company.name}</h3>
                            <p>{company.topics}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="placement-tips">
                <span className="placement-label">YOUR CAREER GUIDE</span>
                <h2>Placement Preparation Tips</h2>
                <ul>
                    <li>Practice aptitude and reasoning regularly.</li>
                    <li>Learn one programming language thoroughly.</li>
                    <li>Improve communication and English skills.</li>
                    <li>Revise DBMS, OOP, Operating Systems and SQL.</li>
                    <li>Build projects and prepare to explain them.</li>
                    <li>Practice mock interviews before attending interviews.</li>
                    <li>Keep your resume updated.</li>
                </ul>
            </section>

        </div>
    );
}

export default PlacementPrep;
