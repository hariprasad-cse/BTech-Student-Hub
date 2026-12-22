
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./CGPACalculator.css";

function CGPACalculator() {
    const navigate = useNavigate();

    const [subjects, setSubjects] = useState([
        { name: "", credits: 3, grade: 10 },
        { name: "", credits: 3, grade: 9 },
        { name: "", credits: 3, grade: 8 }
    ]);

    const [result, setResult] = useState(null);

    const updateSubject = (index, field, value) => {
        const updated = subjects.map((subject, i) =>
            i === index
                ? {
                    ...subject,
                    [field]: field === "name" ? value : Number(value)
                }
                : subject
        );

        setSubjects(updated);
        setResult(null);
    };

    const addSubject = () => {
        setSubjects([
            ...subjects,
            { name: "", credits: 3, grade: 8 }
        ]);
        setResult(null);
    };

    const removeSubject = (index) => {
        if (subjects.length === 1) {
            alert("At least one subject is required.");
            return;
        }

        setSubjects(subjects.filter((_, i) => i !== index));
        setResult(null);
    };

    const calculateCGPA = () => {
        const valid = subjects.filter(
            (s) =>
                s.name.trim() &&
                Number.isFinite(s.credits) &&
                s.credits > 0 &&
                s.credits <= 10 &&
                s.grade >= 0 &&
                s.grade <= 10
        );

        if (valid.length !== subjects.length) {
            alert("Please enter valid details for every subject.");
            return;
        }

        const totalCredits = valid.reduce(
            (sum, s) => sum + s.credits, 0
        );

        const totalPoints = valid.reduce(
            (sum, s) => sum + s.credits * s.grade, 0
        );

        const gpa = totalPoints / totalCredits;

        setResult({
            gpa: gpa.toFixed(2),
            totalCredits,
            totalSubjects: valid.length,
            totalPoints
        });
    };

    const resetCalculator = () => {
        setSubjects([
            { name: "", credits: 3, grade: 10 },
            { name: "", credits: 3, grade: 9 },
            { name: "", credits: 3, grade: 8 }
        ]);
        setResult(null);
    };

    return (
        <div className="cgpa-page">
            <header className="cgpa-header">
                <button
                    className="cgpa-back-btn"
                    onClick={() => navigate("/dashboard")}
                >
                    ← Dashboard
                </button>

                <div className="cgpa-brand">
                    <div className="cgpa-brand-icon">G</div>
                    <div>
                        <h2>BTech Student Hub</h2>
                        <span>ACADEMIC PERFORMANCE TOOLS</span>
                    </div>
                </div>

                <div className="cgpa-header-tag">
                    <span /> GPA Calculator
                </div>
            </header>

            <main className="cgpa-container">
                <section className="cgpa-heading">
                    <span className="cgpa-eyebrow">ACADEMIC TOOL</span>
                    <h1>CGPA <span>Calculator</span></h1>
                    <p>
                        Calculate your semester GPA using subject credits and grade points.
                    </p>
                </section>

                <section className="cgpa-main-card">
                    <div className="cgpa-card-heading">
                        <div className="cgpa-heading-icon">▤</div>
                        <div>
                            <h2>Subject Details</h2>
                            <p>Add your subjects and enter the corresponding academic details.</p>
                        </div>
                    </div>

                    <div className="cgpa-table-header">
                        <span>SUBJECT NAME</span>
                        <span>CREDITS</span>
                        <span>GRADE POINT</span>
                        <span>ACTION</span>
                    </div>

                    <div className="cgpa-subject-list">
                        {subjects.map((subject, index) => (
                            <div className="cgpa-subject-row" key={index}>
                                <div className="cgpa-subject-name">
                                    <span className="cgpa-row-number">
                                        {String(index + 1).padStart(2, "0")}
                                    </span>
                                    <input
                                        type="text"
                                        placeholder="Enter subject name"
                                        value={subject.name}
                                        onChange={(e) =>
                                            updateSubject(index, "name", e.target.value)
                                        }
                                    />
                                </div>

                                <div className="cgpa-mobile-label">
                                    <label>Credits</label>
                                    <input
                                        type="number"
                                        min="1"
                                        max="10"
                                        value={subject.credits}
                                        onChange={(e) =>
                                            updateSubject(index, "credits", e.target.value)
                                        }
                                    />
                                </div>

                                <div className="cgpa-mobile-label">
                                    <label>Grade Point</label>
                                    <select
                                        value={subject.grade}
                                        onChange={(e) =>
                                            updateSubject(index, "grade", e.target.value)
                                        }
                                    >
                                        {[10, 9, 8, 7, 6, 5, 0].map((g) => (
                                            <option key={g} value={g}>
                                                {g}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <button
                                    className="cgpa-remove-btn"
                                    onClick={() => removeSubject(index)}
                                    title="Remove subject"
                                >
                                    ✕
                                </button>
                            </div>
                        ))}
                    </div>

                    <button className="cgpa-add-btn" onClick={addSubject}>
                        <span>+</span> Add Another Subject
                    </button>

                    <div className="cgpa-summary-strip">
                        <div>
                            <span className="summary-icon">▤</span>
                            <div>
                                <strong>{subjects.length}</strong>
                                <small>Total Subjects</small>
                            </div>
                        </div>
                        <div>
                            <span className="summary-icon">◷</span>
                            <div>
                                <strong>
                                    {subjects.reduce(
                                        (sum, s) => sum + (s.credits > 0 ? s.credits : 0),
                                        0
                                    )}
                                </strong>
                                <small>Total Credits</small>
                            </div>
                        </div>
                    </div>

                    <div className="cgpa-action-buttons">
                        <button
                            className="cgpa-reset-btn"
                            onClick={resetCalculator}
                        >
                            Reset
                        </button>

                        <button
                            className="cgpa-calculate-btn"
                            onClick={calculateCGPA}
                        >
                            Calculate GPA <span>→</span>
                        </button>
                    </div>
                </section>

                {result && (
                    <section className="cgpa-result-card">
                        <div className="cgpa-result-top">
                            <div>
                                <span className="cgpa-result-label">
                                    CALCULATION COMPLETE
                                </span>
                                <h2>Your Academic Result</h2>
                                <p>Your semester performance summary.</p>
                            </div>
                            <div className="cgpa-result-icon">✓</div>
                        </div>

                        <div className="cgpa-result-main">
                            <span>SEMESTER GPA</span>
                            <strong>{result.gpa}</strong>
                            <small>Out of 10.00</small>
                        </div>

                        <div className="cgpa-result-stats">
                            <div>
                                <strong>{result.totalSubjects}</strong>
                                <span>Subjects</span>
                            </div>
                            <div>
                                <strong>{result.totalCredits}</strong>
                                <span>Total Credits</span>
                            </div>
                            <div>
                                <strong>{result.totalPoints}</strong>
                                <span>Credit Points</span>
                            </div>
                        </div>

                        <div className="cgpa-result-actions">
                            <button
                                className="cgpa-calculate-btn"
                                onClick={() => window.print()}
                            >
                                Print Result
                            </button>
                            <button
                                className="cgpa-reset-btn"
                                onClick={resetCalculator}
                            >
                                Calculate Again
                            </button>
                        </div>
                    </section>
                )}

                <div className="cgpa-formula-card">
                    <div className="formula-icon">ⓘ</div>
                    <div>
                        <h3>How is GPA calculated?</h3>
                        <p>
                            Multiply each subject's credits by its grade point.
                            Add all credit points and divide by the total credits.
                        </p>
                        <div className="cgpa-formula">
                            GPA = Σ (Credits × Grade Points) / Σ Credits
                        </div>
                    </div>
                </div>

                <p className="cgpa-disclaimer">
                    Note: This is a general weighted GPA calculator. Use the grade-point
                    rules and credit values prescribed by your university.
                </p>
            </main>

            <footer className="cgpa-footer">
                <span>© BTech Student Hub</span>
                <span>Learn today. Lead tomorrow.</span>
            </footer>
        </div>
    );
}

export default CGPACalculator;
