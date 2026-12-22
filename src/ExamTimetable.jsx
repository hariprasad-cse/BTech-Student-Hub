import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth, db } from "./firebase";
import {
    addDoc,
    collection,
    deleteDoc,
    doc,
    onSnapshot,
    orderBy,
    query
} from "firebase/firestore";
import "./ExamTimetable.css";

function ExamTimetable() {
    const navigate = useNavigate();

    const [exams, setExams] = useState([]);
    const [form, setForm] = useState({
        subject: "",
        examDate: "",
        examTime: "",
        venue: ""
    });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        const user = auth.currentUser;

        if (!user) {
            navigate("/login");
            return;
        }

        const examsQuery = query(
            collection(db, "students", user.uid, "exams"),
            orderBy("examDate", "asc")
        );

        const unsubscribe = onSnapshot(
            examsQuery,
            (snapshot) => {
                setExams(
                    snapshot.docs.map((item) => ({
                        id: item.id,
                        ...item.data()
                    }))
                );
                setLoading(false);
            },
            (err) => {
                console.error(err);
                setError("Unable to load exams. Check Firestore permissions.");
                setLoading(false);
            }
        );

        return () => unsubscribe();
    }, [navigate]);

    function handleChange(event) {
        setForm({
            ...form,
            [event.target.name]: event.target.value
        });
    }

    async function handleAddExam(event) {
        event.preventDefault();

        const user = auth.currentUser;
        if (!user) return;

        setSaving(true);
        setError("");

        try {
            await addDoc(
                collection(db, "students", user.uid, "exams"),
                {
                    ...form,
                    createdAt: new Date().toISOString()
                }
            );

            setForm({
                subject: "",
                examDate: "",
                examTime: "",
                venue: ""
            });
        } catch (err) {
            console.error(err);
            setError("Could not save exam. Please try again.");
        } finally {
            setSaving(false);
        }
    }

    async function handleDelete(id) {
        const user = auth.currentUser;
        if (!user) return;

        if (!window.confirm("Delete this exam?")) return;

        try {
            await deleteDoc(
                doc(db, "students", user.uid, "exams", id)
            );
        } catch (err) {
            console.error(err);
            setError("Unable to delete exam.");
        }
    }

    return (
        <div className="exam-page">
            <header className="exam-header">
                <button onClick={() => navigate("/dashboard")}>
                    ← Dashboard
                </button>
                <h2>Exam Planner</h2>
                <span>🎓 BTech Hub</span>
            </header>

            <main className="exam-container">
                <div className="exam-title">
                    <span>PLAN YOUR EXAMINATION</span>
                    <h1>Exam Timetable</h1>
                    <p>Organize your exams in one place.</p>
                </div>

                <section className="exam-form-card">
                    <h2>＋ Add New Exam</h2>

                    <form onSubmit={handleAddExam}>
                        <label>Subject Name</label>
                        <input
                            name="subject"
                            value={form.subject}
                            onChange={handleChange}
                            placeholder="Example: Data Structures"
                            required
                        />

                        <div className="exam-form-grid">
                            <div>
                                <label>Exam Date</label>
                                <input
                                    type="date"
                                    name="examDate"
                                    value={form.examDate}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div>
                                <label>Exam Time</label>
                                <input
                                    type="time"
                                    name="examTime"
                                    value={form.examTime}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>

                        <label>Exam Venue (Optional)</label>
                        <input
                            name="venue"
                            value={form.venue}
                            onChange={handleChange}
                            placeholder="Enter examination hall"
                        />

                        <button
                            className="add-exam-btn"
                            type="submit"
                            disabled={saving}
                        >
                            {saving ? "Saving..." : "Save Exam"}
                        </button>
                    </form>

                    {error && <p className="exam-error">{error}</p>}
                </section>

                <section className="exam-list-section">
                    <div className="exam-list-heading">
                        <h2>Your Examination Schedule</h2>
                        <span>{exams.length} Exams</span>
                    </div>

                    {loading ? (
                        <p>Loading timetable...</p>
                    ) : exams.length === 0 ? (
                        <div className="exam-empty">
                            <span>📅</span>
                            <h3>No Exams Added Yet</h3>
                            <p>Add your examination schedule above.</p>
                        </div>
                    ) : (
                        <div className="exam-list">
                            {exams.map((exam) => (
                                <article
                                    className="exam-item"
                                    key={exam.id}
                                >
                                    <div className="exam-date-box">
                                        <strong>
                                            {new Date(
                                                exam.examDate + "T00:00:00"
                                            ).getDate()}
                                        </strong>
                                        <span>
                                            {new Date(
                                                exam.examDate + "T00:00:00"
                                            ).toLocaleString("en", {
                                                month: "short"
                                            })}
                                        </span>
                                    </div>

                                    <div className="exam-details">
                                        <h3>{exam.subject}</h3>
                                        <p>
                                            🕒 {exam.examTime}
                                        </p>
                                        {exam.venue && (
                                            <p>📍 {exam.venue}</p>
                                        )}
                                    </div>

                                    <button
                                        className="delete-exam-btn"
                                        onClick={() => handleDelete(exam.id)}
                                    >
                                        Delete
                                    </button>
                                </article>
                            ))}
                        </div>
                    )}
                </section>
            </main>
        </div>
    );
}

export default ExamTimetable;