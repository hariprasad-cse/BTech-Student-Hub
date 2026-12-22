
import React, { useState, useRef, useEffect } from "react";
import "./AIChat.css";

const suggestions = [
    { icon: "📚", title: "Explain a subject", prompt: "Explain DBMS in simple words." },
    { icon: "💻", title: "Coding help", prompt: "Explain Python loops with examples." },
    { icon: "📝", title: "Exam preparation", prompt: "Give me important topics in Software Engineering." },
    { icon: "🎯", title: "Interview preparation", prompt: "Give me common fresher interview questions." }
];

function getAIResponse(message) {
    const text = message.toLowerCase();

    if (text.includes("hello") || text.includes("hi ") || text === "hi") {
        return "Hello! Welcome to BTech Student Hub. 👋\n\nI can help you with engineering subjects, coding basics, exam preparation and interview practice. What would you like to learn today?";
    }

    if (text.includes("dbms")) {
        return "DBMS stands for Database Management System.\n\nIt is software used to store, organize, retrieve and manage data.\n\nImportant topics:\n1. DBMS architecture\n2. ER model\n3. Relational model\n4. SQL queries\n5. Normalization\n6. Transactions and ACID properties\n7. Indexing\n\nExample: MySQL is a DBMS.";
    }

    if (text.includes("python")) {
        return "Python is a high-level, interpreted programming language.\n\nExample:\n\n```python\nname = 'Student'\nprint('Hello', name)\n```\n\nImportant Python topics:\n1. Variables and data types\n2. Operators\n3. If-else statements\n4. Loops\n5. Functions\n6. Lists and dictionaries\n7. Object-oriented programming";
    }

    if (text.includes("java")) {
        return "Java is an object-oriented programming language.\n\nExample:\n\n```java\nclass Main {\n    public static void main(String[] args) {\n        System.out.println(\"Hello Student\");\n    }\n}\n```\n\nImportant topics:\n1. Classes and objects\n2. Inheritance\n3. Polymorphism\n4. Encapsulation\n5. Abstraction\n6. Exception handling\n7. Collections";
    }

    if (text.includes("c programming") || text.includes("language c") || text.includes("c language")) {
        return "C is a procedural programming language.\n\nExample:\n\n```c\n#include <stdio.h>\nint main() {\n    printf(\"Hello Student\");\n    return 0;\n}\n```\n\nImportant topics include variables, data types, operators, loops, arrays, functions, pointers and structures.";
    }

    if (text.includes("data structure") || text.includes("dsa")) {
        return "Data Structures help organize and store data efficiently.\n\nImportant topics:\n1. Arrays\n2. Linked Lists\n3. Stacks\n4. Queues\n5. Trees\n6. Graphs\n7. Searching\n8. Sorting\n\nTip: Practice one problem every day and understand the time complexity.";
    }

    if (text.includes("operating system") || text.includes("os subject")) {
        return "Operating System is system software that manages computer hardware and software resources.\n\nImportant topics:\n1. Process management\n2. CPU scheduling\n3. Deadlocks\n4. Memory management\n5. Paging and segmentation\n6. File systems\n7. Synchronization";
    }

    if (text.includes("software engineering")) {
        return "Software Engineering is the systematic approach to developing and maintaining software.\n\nImportant topics:\n1. Software Development Life Cycle\n2. Waterfall model\n3. Agile methodology\n4. Requirement analysis\n5. Software testing\n6. Software design\n7. Project management";
    }

    if (text.includes("interview")) {
        return "Here are some common fresher interview questions:\n\n1. Tell me about yourself.\n2. What are your strengths?\n3. Why should we hire you?\n4. Explain your final-year project.\n5. What programming languages do you know?\n6. What are your career goals?\n\nTip: Prepare simple, honest answers and practise speaking clearly.";
    }

    if (text.includes("aptitude")) {
        return "Important aptitude topics for placements:\n\n1. Percentages\n2. Profit and Loss\n3. Time and Work\n4. Time, Speed and Distance\n5. Simple and Compound Interest\n6. Number Systems\n7. Probability\n8. Permutations and Combinations\n9. Logical Reasoning\n\nPractise questions regularly and check your solutions.";
    }

    if (text.includes("exam") || text.includes("important questions")) {
        return "Here is a useful exam preparation plan:\n\n1. Read the official syllabus.\n2. Divide subjects unit-wise.\n3. Study important concepts first.\n4. Practise previous question papers.\n5. Write answers in your own words.\n6. Revise formulas and definitions.\n7. Take short practice tests.\n\nTell me your subject and unit for more focused help.";
    }

    if (text.includes("html") || text.includes("css")) {
        return "HTML defines the structure of a web page. CSS controls its appearance and layout.\n\nHTML example:\n\n```html\n<h1>Welcome Student Hub</h1>\n<p>Learn something new.</p>\n```\n\nCSS example:\n\n```css\nh1 {\n  color: blue;\n  text-align: center;\n}\n```\n\nYou can combine HTML, CSS and JavaScript to build websites.";
    }

    if (text.includes("resume")) {
        return "Resume tips for B.Tech freshers:\n\n1. Add your education details.\n2. Mention technical skills honestly.\n3. Include academic projects.\n4. Add internships and certifications.\n5. Mention achievements.\n6. Use a clear, professional format.\n7. Check spelling and contact details.";
    }

    return "Thanks for your question! 😊\n\nI am currently running in demo mode, so I can answer selected topics about B.Tech subjects, programming, exams and interviews.\n\nTry asking:\n• Explain DBMS\n• Teach me Python basics\n• Explain Data Structures\n• Give aptitude questions\n• Help me prepare for interviews\n\nFor answers to other questions, a real AI backend integration is required.";
}

function AIChat() {
    const [messages, setMessages] = useState([
        {
            role: "assistant",
            content: "Hello! 👋 Welcome to BTech Student Hub AI Assistant.\n\nI can help you with programming, engineering subjects, exam preparation and placement guidance.\n\nWhat would you like to learn today?"
        }
    ]);

    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const bottomRef = useRef(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, loading]);

    function sendMessage(value = input) {
        const question = value.trim();

        if (!question || loading) return;

        setMessages(prev => [
            ...prev,
            { role: "user", content: question }
        ]);

        setInput("");
        setLoading(true);

        setTimeout(() => {
            const answer = getAIResponse(question);

            setMessages(prev => [
                ...prev,
                { role: "assistant", content: answer }
            ]);

            setLoading(false);
        }, 700);
    }

    function newChat() {
        setMessages([
            {
                role: "assistant",
                content: "New chat started! 👋\n\nWhat topic would you like to explore?"
            }
        ]);
        setInput("");
    }

    function formatMessage(content) {
        return content.split(/(```[\s\S]*?```)/g).map((part, index) => {
            if (part.startsWith("```") && part.endsWith("```")) {
                const code = part.replace(/^```[a-zA-Z]*\n?/, "").replace(/```$/, "");
                return <pre key={index}><code>{code.trim()}</code></pre>;
            }

            return (
                <span key={index}>
                    {part.split("\n").map((line, lineIndex) => (
                        <React.Fragment key={lineIndex}>
                            {line}
                            {lineIndex < part.split("\n").length - 1 && <br />}
                        </React.Fragment>
                    ))}
                </span>
            );
        });
    }

    return (
        <div className="ai-page">

            <aside className="ai-sidebar">
                <div className="ai-brand">
                    <div className="ai-brand-icon">🎓</div>
                    <div>
                        <h2>Student Hub</h2>
                        <p>AI Learning Assistant</p>
                    </div>
                </div>

                <button className="ai-new-chat" onClick={newChat}>
                    <span>＋</span> New Chat
                </button>

                <div className="ai-sidebar-heading">LEARNING TOOLS</div>

                {suggestions.map(item => (
                    <button
                        key={item.title}
                        className="ai-sidebar-link"
                        onClick={() => sendMessage(item.prompt)}
                    >
                        <span>{item.icon}</span>
                        {item.title}
                    </button>
                ))}

                <div className="ai-sidebar-footer">
                    <span>🎓</span>
                    <div>
                        <strong>BTech Student Hub</strong>
                        <p>Learn • Practice • Grow</p>
                    </div>
                </div>
            </aside>

            <main className="ai-main">

                <header className="ai-topbar">
                    <div>
                        <h1>AI Assistant</h1>
                        <p>Your personal study companion</p>
                    </div>
                    <span className="ai-status">
                        <i /> Demo Mode
                    </span>
                </header>

                <section className="ai-chat-area">

                    <div className="ai-welcome">
                        <div className="ai-welcome-icon">🤖</div>
                        <h2>How can I help you today?</h2>
                        <p>Ask about your B.Tech subjects, coding or placements.</p>
                    </div>

                    <div className="ai-messages">
                        {messages.map((message, index) => (
                            <div
                                key={index}
                                className={`ai-message ${message.role}`}
                            >
                                <div className="ai-avatar">
                                    {message.role === "assistant" ? "🤖" : "👤"}
                                </div>

                                <div className="ai-message-content">
                                    <span className="ai-message-name">
                                        {message.role === "assistant" ? "Student Hub AI" : "You"}
                                    </span>
                                    <div className="ai-message-text">
                                        {formatMessage(message.content)}
                                    </div>
                                </div>
                            </div>
                        ))}

                        {loading && (
                            <div className="ai-message assistant">
                                <div className="ai-avatar">🤖</div>
                                <div className="ai-typing">
                                    <span />
                                    <span />
                                    <span />
                                </div>
                            </div>
                        )}

                        <div ref={bottomRef} />
                    </div>

                    {messages.length === 1 && (
                        <div className="ai-suggestions">
                            {suggestions.map(item => (
                                <button
                                    key={item.title}
                                    onClick={() => sendMessage(item.prompt)}
                                >
                                    <span>{item.icon}</span>
                                    <strong>{item.title}</strong>
                                    <small>{item.prompt}</small>
                                </button>
                            ))}
                        </div>
                    )}

                </section>

                <footer className="ai-input-section">
                    <form
                        className="ai-input-box"
                        onSubmit={e => {
                            e.preventDefault();
                            sendMessage();
                        }}
                    >
                        <input
                            value={input}
                            onChange={e => setInput(e.target.value)}
                            placeholder="Ask anything about your studies..."
                            disabled={loading}
                        />

                        <button type="submit" disabled={!input.trim() || loading}>
                            ➤
                        </button>
                    </form>

                    <p className="ai-disclaimer">
                        Demo responses only. Verify important academic information
                        with your official study materials.
                    </p>
                </footer>

            </main>
        </div>
    );
}

export default AIChat;
