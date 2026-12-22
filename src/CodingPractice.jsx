
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./CodingPractice.css";

const questions = [
    {
        language: "Python",
        level: "Easy",
        topic: "Basics",
        question: "Which keyword is used to define a function in Python?",
        options: ["function", "def", "fun", "define"],
        answer: 1,
        explanation: "Python uses the def keyword to define a function."
    },
    {
        language: "Java",
        level: "Easy",
        topic: "Basics",
        question: "Which method is the entry point of a Java program?",
        options: ["start()", "run()", "main()", "execute()"],
        answer: 2,
        explanation: "The main() method is the standard entry point of a Java application."
    },
    {
        language: "C",
        level: "Easy",
        topic: "Basics",
        question: "Which symbol ends a statement in C?",
        options: [".", ":", ";", ","],
        answer: 2,
        explanation: "A semicolon terminates most statements in C."
    },
    {
        language: "C++",
        level: "Medium",
        topic: "OOP",
        question: "Which concept allows the same function name with different parameters?",
        options: ["Inheritance", "Overloading", "Encapsulation", "Abstraction"],
        answer: 1,
        explanation: "Function overloading allows multiple functions with the same name but different parameter lists."
    },
    {
        language: "Python",
        level: "Medium",
        topic: "Data Structures",
        question: "Which data structure stores unique elements?",
        options: ["List", "Tuple", "Set", "String"],
        answer: 2,
        explanation: "A Python set stores unique elements."
    },
    {
        language: "Java",
        level: "Medium",
        topic: "OOP",
        question: "Which keyword is used to inherit a class in Java?",
        options: ["implements", "extends", "inherits", "super"],
        answer: 1,
        explanation: "The extends keyword is used for class inheritance in Java."
    },
    {
        language: "C",
        level: "Hard",
        topic: "Pointers",
        question: "Which operator is used to access the value stored at a pointer address?",
        options: ["&", "*", "%", "#"],
        answer: 1,
        explanation: "The * operator dereferences a pointer."
    },
    {
        language: "C++",
        level: "Hard",
        topic: "OOP",
        question: "Which feature supports runtime polymorphism in C++?",
        options: ["Templates", "Virtual functions", "Macros", "Namespaces"],
        answer: 1,
        explanation: "Virtual functions enable runtime polymorphism."
    }
];

function CodingPractice() {
    const navigate = useNavigate();

    const [language, setLanguage] = useState("All");
    const [level, setLevel] = useState("All");
    const [topic, setTopic] = useState("All");
    const [current, setCurrent] = useState(0);
    const [selected, setSelected] = useState({});
    const [submitted, setSubmitted] = useState({});

    const filteredQuestions = questions.filter((q) =>
        (language === "All" || q.language === language) &&
        (level === "All" || q.level === level) &&
        (topic === "All" || q.topic === topic)
    );

    const question = filteredQuestions[current];

    const score = filteredQuestions.reduce(
        (total, q, index) =>
            total + (submitted[index] && selected[index] === q.answer ? 1 : 0),
        0
    );

    const changeFilter = (setter, value) => {
        setter(value);
        setCurrent(0);
        setSelected({});
        setSubmitted({});
    };

    const restart = () => {
        setCurrent(0);
        setSelected({});
        setSubmitted({});
    };

    const answeredCount = Object.keys(submitted).length;
    const progress = filteredQuestions.length
        ? (answeredCount / filteredQuestions.length) * 100
        : 0;

    return (
        <div className="coding-page">

            <header className="coding-header">
                <button
                    className="coding-back-btn"
                    onClick={() => navigate("/dashboard")}
                >
                    ← Dashboard
                </button>

                <div className="coding-brand">
                    <div className="coding-brand-icon">&lt;/&gt;</div>
                    <div>
                        <h2>BTech Student Hub</h2>
                        <span>PROGRAMMING & DEVELOPMENT</span>
                    </div>
                </div>

                <div className="coding-header-status">
                    <span></span> Coding Arena
                </div>
            </header>

            <main className="coding-container">

                <section className="coding-heading">
                    <span className="coding-eyebrow">BUILD YOUR TECHNICAL SKILLS</span>
                    <h1>Coding <span>Practice</span></h1>
                    <p>
                        Improve your programming knowledge through interactive
                        questions and practice challenges.
                    </p>
                </section>

                <section className="coding-stats">
                    <div className="coding-stat-card">
                        <div className="coding-stat-icon blue">▤</div>
                        <div>
                            <h2>{questions.length}</h2>
                            <p>Total Questions</p>
                        </div>
                    </div>

                    <div className="coding-stat-card">
                        <div className="coding-stat-icon purple">&lt;/&gt;</div>
                        <div>
                            <h2>4</h2>
                            <p>Languages</p>
                        </div>
                    </div>

                    <div className="coding-stat-card">
                        <div className="coding-stat-icon green">↗</div>
                        <div>
                            <h2>3</h2>
                            <p>Difficulty Levels</p>
                        </div>
                    </div>

                    <div className="coding-stat-card">
                        <div className="coding-stat-icon orange">✓</div>
                        <div>
                            <h2>{score}</h2>
                            <p>Correct Answers</p>
                        </div>
                    </div>
                </section>

                <section className="coding-filter-card">
                    <div className="coding-section-heading">
                        <div>
                            <h2>Practice Settings</h2>
                            <p>Select your preferred programming category.</p>
                        </div>
                        <button onClick={restart}>Reset Progress</button>
                    </div>

                    <div className="coding-filters">
                        <div>
                            <label>Programming Language</label>
                            <select
                                value={language}
                                onChange={(e) =>
                                    changeFilter(setLanguage, e.target.value)
                                }
                            >
                                {["All", "C", "C++", "Java", "Python"].map((x) => (
                                    <option key={x} value={x}>{x}</option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label>Difficulty Level</label>
                            <select
                                value={level}
                                onChange={(e) =>
                                    changeFilter(setLevel, e.target.value)
                                }
                            >
                                {["All", "Easy", "Medium", "Hard"].map((x) => (
                                    <option key={x} value={x}>{x}</option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label>Topic</label>
                            <select
                                value={topic}
                                onChange={(e) =>
                                    changeFilter(setTopic, e.target.value)
                                }
                            >
                                {["All", "Basics", "OOP", "Data Structures", "Pointers"].map((x) => (
                                    <option key={x} value={x}>{x}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                </section>

                {filteredQuestions.length === 0 ? (
                    <section className="coding-empty">
                        <div>⌕</div>
                        <h2>No Questions Found</h2>
                        <p>Try selecting another language, difficulty or topic.</p>
                        <button onClick={restart}>Reset Practice</button>
                    </section>
                ) : (
                    <>
                        <section className="coding-session-info">
                            <div>
                                <span className="coding-session-label">CURRENT PRACTICE SESSION</span>
                                <h2>{question.language} Programming</h2>
                                <p>{question.topic} <span>•</span> {question.level} Level</p>
                            </div>

                            <div className="coding-question-count">
                                <strong>{current + 1}/{filteredQuestions.length}</strong>
                                <span>QUESTION</span>
                            </div>
                        </section>

                        <section className="coding-progress-card">
                            <div className="coding-progress-info">
                                <span>Practice Progress</span>
                                <strong>{Math.round(progress)}%</strong>
                            </div>

                            <div className="coding-progress-track">
                                <div
                                    className="coding-progress-fill"
                                    style={{ width: `${progress}%` }}
                                />
                            </div>

                            <div className="coding-progress-footer">
                                <span>{answeredCount} Completed</span>
                                <span>{filteredQuestions.length - answeredCount} Remaining</span>
                            </div>
                        </section>

                        <section className="coding-question-card">
                            <div className="coding-question-top">
                                <span className="coding-question-number">
                                    QUESTION {String(current + 1).padStart(2, "0")}
                                </span>
                                <span className={`coding-level-tag ${question.level.toLowerCase()}`}>
                                    {question.level}
                                </span>
                            </div>

                            <h2>{question.question}</h2>

                            <p className="coding-instruction">
                                Choose the correct answer from the following options.
                            </p>

                            <div className="coding-options">
                                {question.options.map((option, index) => {
                                    const isSelected = selected[current] === index;
                                    const isCorrect = index === question.answer;
                                    const isSubmitted = submitted[current];

                                    let className = "coding-option";

                                    if (isSelected) className += " selected";
                                    if (isSubmitted && isCorrect) className += " correct";
                                    if (isSubmitted && isSelected && !isCorrect) className += " wrong";

                                    return (
                                        <button
                                            type="button"
                                            key={index}
                                            disabled={Boolean(isSubmitted)}
                                            className={className}
                                            onClick={() =>
                                                setSelected((previous) => ({
                                                    ...previous,
                                                    [current]: index
                                                }))
                                            }
                                        >
                                            <span className="coding-option-letter">
                                                {String.fromCharCode(65 + index)}
                                            </span>

                                            <span className="coding-option-text">
                                                {option}
                                            </span>

                                            <span className="coding-option-mark">
                                                {isSubmitted && isCorrect
                                                    ? "✓"
                                                    : isSubmitted && isSelected
                                                        ? "✕"
                                                        : isSelected
                                                            ? "●"
                                                            : ""}
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>

                            {submitted[current] && (
                                <div className={`coding-explanation ${selected[current] === question.answer
                                        ? "explanation-correct"
                                        : "explanation-wrong"
                                    }`}>
                                    <h3>
                                        {selected[current] === question.answer
                                            ? "✓ Excellent! Correct Answer"
                                            : "✕ Not quite. Check the correct answer"}
                                    </h3>
                                    <p>{question.explanation}</p>
                                </div>
                            )}

                            <div className="coding-navigation">
                                <button
                                    className="coding-prev-btn"
                                    onClick={() =>
                                        setCurrent((prev) => Math.max(prev - 1, 0))
                                    }
                                    disabled={current === 0}
                                >
                                    ← Previous
                                </button>

                                {!submitted[current] ? (
                                    <button
                                        className="coding-submit"
                                        disabled={selected[current] === undefined}
                                        onClick={() =>
                                            setSubmitted((previous) => ({
                                                ...previous,
                                                [current]: true
                                            }))
                                        }
                                    >
                                        Check Answer →
                                    </button>
                                ) : current < filteredQuestions.length - 1 ? (
                                    <button
                                        className="coding-submit"
                                        onClick={() => setCurrent((prev) => prev + 1)}
                                    >
                                        Next Question →
                                    </button>
                                ) : (
                                    <button
                                        className="coding-submit"
                                        onClick={restart}
                                    >
                                        Practice Again ↻
                                    </button>
                                )}
                            </div>
                        </section>

                        <section className="coding-score-card">
                            <div>
                                <span className="coding-score-icon">★</span>
                                <div>
                                    <strong>Your Practice Score</strong>
                                    <p>Correct answers from checked questions</p>
                                </div>
                            </div>
                            <strong className="coding-score-value">
                                {score} / {answeredCount}
                            </strong>
                        </section>
                    </>
                )}
            </main>

            <footer className="coding-footer">
                <span>© BTech Student Hub</span>
                <span>Practice. Code. Improve.</span>
            </footer>
        </div>
    );
}

export default CodingPractice;
