
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    collection,
    addDoc,
    onSnapshot,
    query,
    orderBy,
    serverTimestamp,
    doc,
    updateDoc,
    deleteDoc
} from "firebase/firestore";
import { auth, db } from "./firebase";
import "./Notifications.css";

function Notifications() {
    const navigate = useNavigate();
    const [notifications, setNotifications] = useState([]);
    const [title, setTitle] = useState("");
    const [message, setMessage] = useState("");
    const [category, setCategory] = useState("General");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!auth.currentUser) return;

        const q = query(
            collection(db, "students", auth.currentUser.uid, "notifications"),
            orderBy("createdAt", "desc")
        );

        const unsubscribe = onSnapshot(q, (snapshot) => {
            setNotifications(snapshot.docs.map((item) => ({
                id: item.id,
                ...item.data()
            })));
        }, console.error);

        return unsubscribe;
    }, []);

    const addNotification = async (e) => {
        e.preventDefault();

        if (!title.trim() || !message.trim()) return;

        setLoading(true);

        try {
            await addDoc(
                collection(db, "students", auth.currentUser.uid, "notifications"),
                {
                    title: title.trim(),
                    message: message.trim(),
                    category,
                    read: false,
                    createdAt: serverTimestamp()
                }
            );

            setTitle("");
            setMessage("");
        } catch (error) {
            console.error(error);
            alert("Unable to add notification.");
        } finally {
            setLoading(false);
        }
    };

    const markAsRead = async (id) => {
        await updateDoc(
            doc(db, "students", auth.currentUser.uid, "notifications", id),
            { read: true }
        );
    };

    const deleteNotification = async (id) => {
        if (!window.confirm("Delete this notification?")) return;

        await deleteDoc(
            doc(db, "students", auth.currentUser.uid, "notifications", id)
        );
    };

    const unreadCount = notifications.filter((n) => !n.read).length;

    return (
        <div className="notification-page">
            <header className="notification-header">
                <button onClick={() => navigate("/dashboard")}>
                    ← Dashboard
                </button>
                <h1>🔔 Notifications Center</h1>
                <p>Stay updated with your academic and career activities.</p>
            </header>

            <main className="notification-container">
                <section className="notification-stats">
                    <div>
                        <h2>{notifications.length}</h2>
                        <p>Total Notifications</p>
                    </div>
                    <div>
                        <h2>{unreadCount}</h2>
                        <p>Unread Notifications</p>
                    </div>
                </section>

                <section className="notification-form-card">
                    <h2>Create Personal Reminder</h2>
                    <p>Save an exam, study or career reminder for yourself.</p>

                    <form onSubmit={addNotification}>
                        <label>Reminder Title</label>
                        <input
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Example: Prepare for DBMS exam"
                            required
                        />

                        <label>Category</label>
                        <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                        >
                            <option>General</option>
                            <option>Exam</option>
                            <option>Internship</option>
                            <option>Placement</option>
                            <option>Study</option>
                        </select>

                        <label>Message</label>
                        <textarea
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            placeholder="Enter reminder details..."
                            required
                        />

                        <button type="submit" disabled={loading}>
                            {loading ? "Saving..." : "+ Add Reminder"}
                        </button>
                    </form>
                </section>

                <section className="notification-list-section">
                    <h2>My Notifications</h2>

                    {notifications.length === 0 ? (
                        <div className="notification-empty">
                            <span>🔔</span>
                            <h3>No notifications yet</h3>
                            <p>Create your first personal reminder above.</p>
                        </div>
                    ) : (
                        <div className="notification-list">
                            {notifications.map((item) => (
                                <article
                                    className={`notification-item ${item.read ? "read" : ""}`}
                                    key={item.id}
                                >
                                    <div className="notification-symbol">🔔</div>

                                    <div className="notification-content">
                                        <div className="notification-title-row">
                                            <h3>{item.title}</h3>
                                            <span>{item.category}</span>
                                        </div>

                                        <p>{item.message}</p>

                                        <div className="notification-actions">
                                            {!item.read && (
                                                <button onClick={() => markAsRead(item.id)}>
                                                    Mark as Read
                                                </button>
                                            )}

                                            <button
                                                className="notification-delete"
                                                onClick={() => deleteNotification(item.id)}
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}
                </section>
            </main>
        </div>
    );
}

export default Notifications;
