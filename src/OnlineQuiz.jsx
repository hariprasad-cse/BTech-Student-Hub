
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    branches as otherBranches,
    semesters,
    subjectData
} from "./OtherBranches";

import "./OnlineQuiz.css";

const cseSubjects = {
    "1-1": [
        "Introduction to Programming",
        "Mathematics-I",
        "Engineering Physics"
    ],
    "1-2": [
        "Data Structures",
        "Mathematics-II",
        "Engineering Chemistry"
    ],
    "2-1": [
        "Object Oriented Programming",
        "Database Management Systems",
        "Discrete Mathematics"
    ],
    "2-2": [
        "Operating Systems",
        "Computer Organization",
        "Software Engineering"
    ],
    "3-1": [
        "Computer Networks",
        "Design and Analysis of Algorithms",
        "Theory of Computation"
    ],
    "3-2": [
        "Artificial Intelligence",
        "Machine Learning",
        "Compiler Design"
    ],
    "4-1": [
        "Cloud Computing",
        "Internet of Things",
        "Cyber Security"
    ],
    "4-2": [
        "Deep Learning",
        "Major Project",
        "Industry Internship"
    ]
};

const specializations = [
    { code: "CSE", name: "Computer Science and Engineering" },
    { code: "AIML", name: "CSE (AI & ML)" },
    { code: "DS", name: "CSE (Data Science)" },
    { code: "CYBER", name: "CSE (Cyber Security)" },
    { code: "CSD", name: "Computer Science and Design" }
];

const questionBank = {
    "Introduction to Programming": [
        {
            question: "Which language is commonly used for web development?",
            options: ["Python", "JavaScript", "C", "Assembly"],
            answer: 1,
            explanation: "JavaScript is widely used to create interactive web applications."
        }
    ],

    "Programming": [
        {
            question: "Which language is commonly used for web development?",
            options: ["Python", "JavaScript", "C", "Assembly"],
            answer: 1,
            explanation: "JavaScript is widely used to create interactive web applications."
        }
    ],

    "Data Structures": [
        {
            question: "Which data structure follows FIFO?",
            options: ["Stack", "Queue", "Tree", "Graph"],
            answer: 1,
            explanation: "Queue follows First In, First Out."
        }
    ],

    "DBMS": [
        {
            question: "What does DBMS stand for?",
            options: [
                "Database Management System",
                "Data Basic Management Software",
                "Digital Base Management System",
                "Database Machine Service"
            ],
            answer: 0,
            explanation: "DBMS stands for Database Management System."
        }
    ],

    "Operating Systems": [
        {
            question: "Which is an example of an operating system?",
            options: ["HTML", "CSS", "Linux", "SQL"],
            answer: 2,
            explanation: "Linux is an operating system."
        }
    ],

    "Computer Networks": [
        {
            question: "What does IP stand for?",
            options: [
                "Internet Protocol",
                "Internal Program",
                "Information Process",
                "Internet Program"
            ],
            answer: 0,
            explanation: "IP stands for Internet Protocol."
        }
    ]
};

const QUIZ_TIME = 10 * 60;

function OnlineQuiz() {
    const navigate = useNavigate();

    const [branch, setBranch] = useState("");
    const [semester, setSemester] = useState("");
    const [subject, setSubject] = useState("");

    const [started, setStarted] = useState(false);
    const [current, setCurrent] = useState(0);
    const [selected, setSelected] = useState({});
    const [submitted, setSubmitted] = useState(false);
    const [timeLeft, setTimeLeft] = useState(QUIZ_TIME);

    const [quizMessage, setQuizMessage] = useState("");

    const allBranches = [...specializations, ...otherBranches];

    const isCSE = [
        "CSE",
        "AIML",
        "DS",
        "CYBER",
        "CSD"
    ].includes(branch);

    const subjects = useMemo(() => {
        if (!branch || !semester) return [];

        if (isCSE) {
            return cseSubjects[semester] || [];
        }

        return subjectData?.[branch]?.[semester] || [];
    }, [branch, semester, isCSE]);

    const questions = questionBank[subject] || [];

    const score = questions.filter(
        (q, index) => selected[index] === q.answer
    ).length;

    const answeredCount = Object.keys(selected).length;

    const progress = questions.length
        ? ((current + 1) / questions.length) * 100
        : 0;

    const percentage = questions.length
        ? Math.round((score / questions.length) * 100)
        : 0;

    useEffect(() => {
        if (!started || submitted) return;

        if (timeLeft <= 0) {
            setSubmitted(true);
            return;
        }

        const timer = setTimeout(() => {
            setTimeLeft((previous) => previous - 1);
        }, 1000);

        return () => clearTimeout(timer);
    }, [started, submitted, timeLeft]);

    function startQuiz() {
        if (!branch || !semester || !subject) {
            setQuizMessage("Please select branch, semester and subject.");
            return;
        }

        if (!questionBank[subject]?.length) {
            setQuizMessage(
                "Question bank is not available for this subject yet. Please select another subject."
            );
            return;
        }

        setQuizMessage("");
        setCurrent(0);
        setSelected({});
        setTimeLeft(QUIZ_TIME);
        setSubmitted(false);
        setStarted(true);
    }

    function restartQuiz() {
        setCurrent(0);
        setSelected({});
        setTimeLeft(QUIZ_TIME);
        setSubmitted(false);
        setStarted(false);
        setQuizMessage("");
    }

    function formatTime(seconds) {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;

        return `${String(minutes).padStart(2, "0")}:${String(
            remainingSeconds
        ).padStart(2, "0")}`;
    }

    const question = questions[current];

    return (
        <div className="quiz-page">

            <header className="quiz-header">

                <button
                    className="quiz-back-btn"
                    onClick={() => navigate("/dashboard")}
                >
                    ← Dashboard
                </button>

                <div className="quiz-brand">
                    <div className="quiz-brand-icon">Q</div>

                    <div>
                        <h2>BTech Student Hub</h2>
                        <p>LEARN • PRACTICE • ACHIEVE</p>
                    </div>
                </div>

                <div className="quiz-header-label">
                    <span className="header-status-dot" />
                    Online Assessment
                </div>

            </header>

            <main className="quiz-container">

                <section className="quiz-heading">

                    <div className="quiz-eyebrow">
                        ✦ KNOWLEDGE & SKILL DEVELOPMENT
                    </div>

                    <h1>
                        Practice <span>Quiz</span>
                    </h1>

                    <p>
                        Build your confidence through focused practice
                        and test your knowledge.
                    </p>

                </section>

                {!started && !submitted && (
                    <section className="quiz-setup-card">

                        <div className="setup-card-heading">

                            <div className="setup-icon">▤</div>

                            <div>
                                <h2>Configure Your Quiz</h2>
                                <p>
                                    Choose your academic details to get started.
                                </p>
                            </div>

                        </div>

                        <div className="quiz-form-grid">

                            <div className="quiz-field">

                                <label htmlFor="quiz-branch">
                                    Branch
                                </label>

                                <select
                                    id="quiz-branch"
                                    value={branch}
                                    onChange={(e) => {
                                        setBranch(e.target.value);
                                        setSemester("");
                                        setSubject("");
                                        setQuizMessage("");
                                    }}
                                >

                                    <option value="">
                                        Select your branch
                                    </option>

                                    {allBranches.map((item) => (
                                        <option
                                            key={item.code}
                                            value={item.code}
                                        >
                                            {item.name}
                                        </option>
                                    ))}

                                </select>

                            </div>

                            <div className="quiz-field">

                                <label htmlFor="quiz-semester">
                                    Semester
                                </label>

                                <select
                                    id="quiz-semester"
                                    value={semester}
                                    disabled={!branch}
                                    onChange={(e) => {
                                        setSemester(e.target.value);
                                        setSubject("");
                                        setQuizMessage("");
                                    }}
                                >

                                    <option value="">
                                        Select semester
                                    </option>

                                    {semesters.map((item) => (
                                        <option
                                            key={item}
                                            value={item}
                                        >
                                            {item}
                                        </option>
                                    ))}

                                </select>

                            </div>

                            <div className="quiz-field quiz-subject-field">

                                <label htmlFor="quiz-subject">
                                    Subject
                                </label>

                                <select
                                    id="quiz-subject"
                                    value={subject}
                                    disabled={!semester}
                                    onChange={(e) => {
                                        setSubject(e.target.value);
                                        setQuizMessage("");
                                    }}
                                >

                                    <option value="">
                                        Select subject
                                    </option>

                                    {subjects.map((item) => (
                                        <option
                                            key={item}
                                            value={item}
                                        >
                                            {item}
                                        </option>
                                    ))}

                                </select>

                                {semester && subjects.length === 0 && (
                                    <small>
                                        No subjects configured for this semester.
                                    </small>
                                )}

                            </div>

                        </div>

                        <div className="quiz-details-row">

                            <div className="quiz-detail">
                                <span className="detail-icon">◷</span>
                                <div>
                                    <strong>10 Minutes</strong>
                                    <small>Time limit</small>
                                </div>
                            </div>

                            <div className="quiz-detail">
                                <span className="detail-icon">☷</span>
                                <div>
                                    <strong>
                                        {questions.length} Questions
                                    </strong>
                                    <small>Available questions</small>
                                </div>
                            </div>

                            <div className="quiz-detail">
                                <span className="detail-icon">✓</span>
                                <div>
                                    <strong>Instant Review</strong>
                                    <small>Check your answers</small>
                                </div>
                            </div>

                        </div>

                        {quizMessage && (
                            <p className="quiz-setup-note">
                                {quizMessage}
                            </p>
                        )}

                        <button
                            className="quiz-primary-btn"
                            onClick={startQuiz}
                            disabled={!branch || !semester || !subject}
                        >
                            Start Practice Quiz →
                        </button>

                        <p className="quiz-setup-note">
                            The timer begins when you start the quiz.
                        </p>

                    </section>
                )}

                {started && !submitted && question && (
                    <section className="quiz-active-area">

                        <div className="quiz-session-top">

                            <div>
                                <span className="session-label">
                                    CURRENT SESSION
                                </span>

                                <h2>{subject}</h2>

                                <p>
                                    {branch} • Semester {semester}
                                </p>
                            </div>

                            <div
                                className={`quiz-timer ${timeLeft <= 60 ? "timer-warning" : ""
                                    }`}
                            >
                                <span>◷</span>

                                <div>
                                    <small>TIME REMAINING</small>
                                    <strong>{formatTime(timeLeft)}</strong>
                                </div>
                            </div>

                        </div>

                        <div className="quiz-progress-card">

                            <div className="quiz-progress-info">
                                <span>Quiz Progress</span>
                                <strong>
                                    {current + 1} of {questions.length}
                                </strong>
                            </div>

                            <div className="quiz-progress-track">
                                <div
                                    className="quiz-progress-fill"
                                    style={{ width: `${progress}%` }}
                                />
                            </div>

                            <div className="quiz-progress-footer">
                                <span>{answeredCount} answered</span>
                                <span>
                                    {questions.length - answeredCount} remaining
                                </span>
                            </div>

                        </div>

                        <div className="quiz-question-card">

                            <div className="question-card-top">
                                <span className="question-number">
                                    QUESTION {String(current + 1).padStart(2, "0")}
                                </span>

                                <span className="question-type">
                                    MULTIPLE CHOICE
                                </span>
                            </div>

                            <h2>{question.question}</h2>

                            <p className="question-instruction">
                                Select one correct answer from the options below.
                            </p>

                            <div className="quiz-options">

                                {question.options.map((option, index) => {

                                    const isSelected =
                                        selected[current] === index;

                                    return (
                                        <button
                                            type="button"
                                            key={option}
                                            className={`quiz-option ${isSelected ? "selected" : ""
                                                }`}
                                            onClick={() =>
                                                setSelected((previous) => ({
                                                    ...previous,
                                                    [current]: index
                                                }))
                                            }
                                        >

                                            <span className="option-letter">
                                                {String.fromCharCode(65 + index)}
                                            </span>

                                            <span className="option-text">
                                                {option}
                                            </span>

                                            <span className="option-check">
                                                {isSelected ? "✓" : ""}
                                            </span>

                                        </button>
                                    );
                                })}

                            </div>

                            <div className="quiz-navigation">

                                <button
                                    className="quiz-secondary-btn"
                                    onClick={() =>
                                        setCurrent((previous) => previous - 1)
                                    }
                                    disabled={current === 0}
                                >
                                    ← Previous
                                </button>

                                {current < questions.length - 1 ? (

                                    <button
                                        className="quiz-primary-btn quiz-next-btn"
                                        onClick={() =>
                                            setCurrent((previous) => previous + 1)
                                        }
                                    >
                                        Next Question →
                                    </button>

                                ) : (

                                    <button
                                        className="quiz-submit-btn"
                                        onClick={() => setSubmitted(true)}
                                    >
                                        Submit Quiz ✓
                                    </button>

                                )}

                            </div>

                        </div>

                        <p className="quiz-bottom-note">
                            Your answers are saved automatically during this session.
                        </p>

                    </section>
                )}

                {submitted && (

                    <section className="quiz-result-card">

                        <div className="result-icon">🏆</div>

                        <span className="result-eyebrow">
                            ASSESSMENT COMPLETED
                        </span>

                        <h1>Quiz Result</h1>

                        <p className="result-subtitle">
                            Performance summary for {subject}.
                        </p>

                        <div className="result-score-circle">
                            <strong>{percentage}%</strong>
                            <span>YOUR SCORE</span>
                        </div>

                        <div className="result-stats">

                            <div>
                                <strong>{score}</strong>
                                <span>Correct</span>
                            </div>

                            <div>
                                <strong>
                                    {questions.length - score}
                                </strong>
                                <span>Incorrect / Skipped</span>
                            </div>

                            <div>
                                <strong>{questions.length}</strong>
                                <span>Total Questions</span>
                            </div>

                        </div>

                        <div className="answer-review">

                            <div className="review-heading">
                                <h3>Answer Review</h3>
                                <span>{questions.length} Questions</span>
                            </div>

                            {questions.map((q, index) => {

                                const isCorrect =
                                    selected[index] === q.answer;

                                return (
                                    <div
                                        className="review-item"
                                        key={index}
                                    >

                                        <div className="review-question-row">

                                            <strong>
                                                {index + 1}. {q.question}
                                            </strong>

                                            <span
                                                className={
                                                    isCorrect
                                                        ? "review-correct"
                                                        : "review-incorrect"
                                                }
                                            >
                                                {isCorrect
                                                    ? "Correct"
                                                    : "Incorrect"}
                                            </span>

                                        </div>

                                        <p>
                                            Your answer:{" "}
                                            {selected[index] !== undefined
                                                ? q.options[selected[index]]
                                                : "Not answered"}
                                        </p>

                                        <p>
                                            Correct answer: {q.options[q.answer]}
                                        </p>

                                        <small>{q.explanation}</small>

                                    </div>
                                );
                            })}

                        </div>

                        <div className="result-actions">

                            <button
                                className="quiz-primary-btn"
                                onClick={restartQuiz}
                            >
                                Try Another Quiz ↻
                            </button>

                            <button
                                className="quiz-secondary-btn"
                                onClick={() => navigate("/dashboard")}
                            >
                                Back to Dashboard
                            </button>

                        </div>

                    </section>

                )}

            </main>

            <footer className="quiz-footer">
                <span>© BTech Student Hub</span>
                <span>Learn today. Lead tomorrow.</span>
            </footer>

        </div>
    );
}

export default OnlineQuiz;