
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./InterviewPrep.css";

const interviewData = [
    {
        category: "HR Interview",
        icon: "👔",
        questions: [
            {
                question: "Tell me about yourself.",
                answer: "Good morning. My name is [Your Name]. I recently completed my B.Tech in Computer Science. I have knowledge of programming, communication and problem-solving. I am a quick learner and interested in starting my career with your organization."
            },
            {
                question: "What are your strengths?",
                answer: "My strengths are quick learning, adaptability, teamwork and positive thinking. I always try to complete my work with responsibility."
            },
            {
                question: "What is your weakness?",
                answer: "As a fresher, I am still improving my practical experience. I regularly practise and learn new skills to improve myself."
            },
            {
                question: "Why should we hire you?",
                answer: "As a fresher, I am eager to learn and contribute. I have a positive attitude, good learning ability and willingness to work hard."
            },
            {
                question: "Where do you see yourself in five years?",
                answer: "I see myself as a skilled professional with good knowledge, more responsibilities and valuable contributions to the organization."
            }
        ]
    },
    {
        category: "Technical Interview",
        icon: "💻",
        questions: [
            {
                question: "What is Python?",
                answer: "Python is a high-level, interpreted and general-purpose programming language. It is used in web development, automation, data science and artificial intelligence."
            },
            {
                question: "What is OOP?",
                answer: "Object-Oriented Programming is a programming approach based on objects and classes. Its main principles are encapsulation, inheritance, polymorphism and abstraction."
            },
            {
                question: "What is DBMS?",
                answer: "DBMS stands for Database Management System. It is software used to store, organize, retrieve and manage data efficiently."
            },
            {
                question: "What is a primary key?",
                answer: "A primary key is a column or combination of columns that uniquely identifies each record in a database table."
            },
            {
                question: "What is HTML?",
                answer: "HTML stands for HyperText Markup Language. It is used to structure content on web pages."
            }
        ]
    },
    {
        category: "BPO & Non-IT",
        icon: "🎧",
        questions: [
            {
                question: "Why do you want to join BPO?",
                answer: "I want to join the BPO industry because it helps me improve my communication, customer-handling and professional skills. I am interested in learning and growing in this field."
            },
            {
                question: "How will you handle an angry customer?",
                answer: "I will listen patiently, understand the customer's problem, speak politely and try to provide the correct solution according to company policy."
            },
            {
                question: "Are you comfortable with targets?",
                answer: "Yes. I understand that targets are part of professional work. I will plan my tasks, stay focused and try to achieve them."
            },
            {
                question: "What is customer service?",
                answer: "Customer service means helping customers, answering their questions and solving their problems in a polite and professional way."
            },
            {
                question: "Are you comfortable working in a team?",
                answer: "Yes. I like working with a team, sharing ideas, learning from others and supporting teammates to achieve common goals."
            }
        ]
    },
    {
        category: "Communication Skills",
        icon: "🗣️",
        questions: [
            {
                question: "How do you introduce yourself professionally?",
                answer: "Start with a greeting, your name, educational background, relevant skills and career goal. Keep your introduction clear and within one minute."
            },
            {
                question: "How do you improve communication?",
                answer: "I practise speaking English daily, read articles, listen carefully and try to communicate clearly with others."
            },
            {
                question: "How do you handle feedback?",
                answer: "I listen carefully to feedback, understand where I can improve and use it to perform better next time."
            }
        ]
    }
];

function InterviewPrep() {
    const navigate = useNavigate();

    const [activeCategory, setActiveCategory] = useState("HR Interview");
    const [search, setSearch] = useState("");
    const [expanded, setExpanded] = useState(null);

    const selectedCategory = interviewData.find(
        (item) => item.category === activeCategory
    );

    const filteredQuestions = useMemo(() => {
        if (!selectedCategory) return [];

        return selectedCategory.questions.filter((item) =>
            item.question.toLowerCase().includes(search.toLowerCase())
        );
    }, [selectedCategory, search]);

    return (
        <div className="interview-page">

            <header className="interview-header">
                <div>
                    <span className="interview-tag">CAREER DEVELOPMENT</span>
                    <h1>Interview Preparation</h1>
                    <p>Prepare confidently for your next interview.</p>
                </div>

                <button onClick={() => navigate("/dashboard")}>
                    ← Dashboard
                </button>
            </header>

            <section className="interview-banner">
                <div>
                    <span>YOUR CAREER STARTS HERE</span>
                    <h2>Practice Today. Succeed Tomorrow.</h2>
                    <p>
                        Learn common interview questions and prepare
                        your answers with confidence.
                    </p>
                </div>
                <div className="interview-banner-icon">🎯</div>
            </section>

            <section className="interview-stats">
                <div>
                    <strong>{interviewData.length}</strong>
                    <span>Categories</span>
                </div>
                <div>
                    <strong>
                        {interviewData.reduce(
                            (total, item) => total + item.questions.length, 0
                        )}
                    </strong>
                    <span>Practice Questions</span>
                </div>
                <div>
                    <strong>100%</strong>
                    <span>Self Practice</span>
                </div>
            </section>

            <section className="interview-content">

                <div className="interview-section-title">
                    <div>
                        <span>LEARNING CENTER</span>
                        <h2>Choose Your Interview Category</h2>
                    </div>
                </div>

                <div className="interview-categories">
                    {interviewData.map((item) => (
                        <button
                            key={item.category}
                            className={`interview-category ${activeCategory === item.category ? "selected" : ""
                                }`}
                            onClick={() => {
                                setActiveCategory(item.category);
                                setSearch("");
                                setExpanded(null);
                            }}
                        >
                            <span>{item.icon}</span>
                            <strong>{item.category}</strong>
                            <small>{item.questions.length} Questions</small>
                        </button>
                    ))}
                </div>

                <div className="interview-question-header">
                    <div>
                        <span>PREPARE YOUR ANSWERS</span>
                        <h2>{activeCategory}</h2>
                    </div>

                    <input
                        type="search"
                        placeholder="Search questions..."
                        value={search}
                        onChange={(e) => {
                            setSearch(e.target.value);
                            setExpanded(null);
                        }}
                    />
                </div>

                <div className="interview-question-list">
                    {filteredQuestions.length > 0 ? (
                        filteredQuestions.map((item, index) => (
                            <article
                                className="interview-question-card"
                                key={item.question}
                            >
                                <button
                                    className="question-toggle"
                                    onClick={() =>
                                        setExpanded(
                                            expanded === item.question
                                                ? null
                                                : item.question
                                        )
                                    }
                                >
                                    <div className="question-number">
                                        {String(index + 1).padStart(2, "0")}
                                    </div>

                                    <strong>{item.question}</strong>

                                    <span>
                                        {expanded === item.question ? "−" : "+"}
                                    </span>
                                </button>

                                {expanded === item.question && (
                                    <div className="question-answer">
                                        <strong>Sample Answer</strong>
                                        <p>{item.answer}</p>
                                        <small>
                                            Tip: Practise this answer in your own words.
                                        </small>
                                    </div>
                                )}
                            </article>
                        ))
                    ) : (
                        <div className="no-interview-results">
                            No matching questions found.
                        </div>
                    )}
                </div>

            </section>

            <footer className="interview-footer">
                © 2026 BTech Student Hub • Interview Preparation
            </footer>

        </div>
    );
}

export default InterviewPrep;
