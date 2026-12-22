
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    collection,
    addDoc,
    onSnapshot,
    query,
    orderBy,
    serverTimestamp,
    deleteDoc,
    doc
} from "firebase/firestore";
import {
    ref,
    uploadBytes,
    getDownloadURL,
    deleteObject
} from "firebase/storage";
import { auth, db, storage } from "./firebase";
import "./NotesUpload.css";

function NotesUpload() {
    const navigate = useNavigate();

    const [notes, setNotes] = useState([]);
    const [title, setTitle] = useState("");
    const [subject, setSubject] = useState("");
    const [branch, setBranch] = useState("CSE");
    const [semester, setSemester] = useState("1-1");
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    useEffect(() => {
        const notesQuery = query(
            collection(db, "sharedNotes"),
            orderBy("createdAt", "desc")
        );

        const unsubscribe = onSnapshot(
            notesQuery,
            (snapshot) => {
                setNotes(
                    snapshot.docs.map((item) => ({
                        id: item.id,
                        ...item.data()
                    }))
                );
            },
            (error) => {
                console.error(error);
                setMessage("Unable to load notes. Check Firestore rules.");
            }
        );

        return () => unsubscribe();
    }, []);

    const handleUpload = async (e) => {
        e.preventDefault();
        setMessage("");

        if (!auth.currentUser) {
            setMessage("Please login to upload notes.");
            return;
        }

        if (!file || !title.trim() || !subject.trim()) {
            setMessage("Please fill all details and select a PDF.");
            return;
        }

        if (file.type !== "application/pdf") {
            setMessage("Only PDF files are allowed.");
            return;
        }

        if (file.size > 10 * 1024 * 1024) {
            setMessage("PDF size must be below 10 MB.");
            return;
        }

        setLoading(true);

        try {
            const safeFileName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
            const filePath =
                `shared-notes/${auth.currentUser.uid}/${Date.now()}-${safeFileName}`;

            const storageRef = ref(storage, filePath);

            await uploadBytes(storageRef, file, {
                contentType: "application/pdf"
            });

            const downloadURL = await getDownloadURL(storageRef);

            await addDoc(collection(db, "sharedNotes"), {
                title: title.trim(),
                subject: subject.trim(),
                branch,
                semester,
                fileName: file.name,
                fileURL: downloadURL,
                storagePath: filePath,
                uploaderUid: auth.currentUser.uid,
                uploaderName:
                    auth.currentUser.displayName ||
                    auth.currentUser.email ||
                    "Student",
                createdAt: serverTimestamp()
            });

            setTitle("");
            setSubject("");
            setFile(null);
            document.getElementById("notes-pdf-input").value = "";
            setMessage("Notes uploaded successfully!");
        } catch (error) {
            console.error(error);
            setMessage("Upload failed. Please check Firebase setup and rules.");
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (note) => {
        if (note.uploaderUid !== auth.currentUser?.uid) return;

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this note?"
        );

        if (!confirmDelete) return;

        try {
            await deleteDoc(doc(db, "sharedNotes", note.id));

            if (note.storagePath) {
                await deleteObject(ref(storage, note.storagePath));
            }

            setMessage("Note deleted successfully.");
        } catch (error) {
            console.error(error);
            setMessage("Could not delete this note.");
        }
    };

    return (
        <div className="notes-page">
            <header className="notes-header">
                <button onClick={() => navigate("/dashboard")}>
                    ← Dashboard
                </button>
                <h1>📚 Notes Upload</h1>
                <p>Upload, explore and share study materials</p>
            </header>

            <main className="notes-container">
                <section className="notes-upload-card">
                    <h2>Upload Your Notes</h2>
                    <p className="notes-subtitle">
                        Share useful PDF notes with fellow students.
                    </p>

                    <form onSubmit={handleUpload}>
                        <label>Notes Title</label>
                        <input
                            type="text"
                            placeholder="Example: Data Structures Unit 1 Notes"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                        />

                        <label>Subject Name</label>
                        <input
                            type="text"
                            placeholder="Enter subject name"
                            value={subject}
                            onChange={(e) => setSubject(e.target.value)}
                            required
                        />

                        <div className="notes-form-row">
                            <div>
                                <label>Branch</label>
                                <select
                                    value={branch}
                                    onChange={(e) => setBranch(e.target.value)}
                                >
                                    {[
                                        "CSE", "CSE (AI & ML)",
                                        "CSE (Data Science)", "IT",
                                        "ECE", "EEE", "Mechanical",
                                        "Civil", "Chemical"
                                    ].map((item) => (
                                        <option key={item}>{item}</option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label>Semester</label>
                                <select
                                    value={semester}
                                    onChange={(e) => setSemester(e.target.value)}
                                >
                                    {[
                                        "1-1", "1-2", "2-1", "2-2",
                                        "3-1", "3-2", "4-1", "4-2"
                                    ].map((item) => (
                                        <option key={item}>{item}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <label>Select PDF (Maximum 10 MB)</label>
                        <input
                            id="notes-pdf-input"
                            type="file"
                            accept="application/pdf,.pdf"
                            onChange={(e) => setFile(e.target.files[0] || null)}
                            required
                        />

                        {file && (
                            <p className="selected-file">
                                Selected: {file.name}
                            </p>
                        )}

                        <button
                            className="notes-upload-btn"
                            type="submit"
                            disabled={loading}
                        >
                            {loading ? "Uploading..." : "Upload Notes"}
                        </button>
                    </form>

                    {message && (
                        <p className="notes-message" role="status">
                            {message}
                        </p>
                    )}
                </section>

                <section className="notes-library">
                    <div className="notes-library-heading">
                        <div>
                            <h2>Shared Notes Library</h2>
                            <p>Notes shared by students</p>
                        </div>
                        <span>{notes.length} Notes</span>
                    </div>

                    {notes.length === 0 ? (
                        <div className="notes-empty">
                            <span>📂</span>
                            <h3>No notes uploaded yet</h3>
                            <p>Be the first student to share notes!</p>
                        </div>
                    ) : (
                        <div className="notes-grid">
                            {notes.map((note) => (
                                <article className="note-card" key={note.id}>
                                    <div className="note-icon">📄</div>
                                    <h3>{note.title}</h3>
                                    <p>{note.subject}</p>

                                    <div className="note-tags">
                                        <span>{note.branch}</span>
                                        <span>Semester {note.semester}</span>
                                    </div>

                                    <p className="note-uploader">
                                        Uploaded by: {note.uploaderName}
                                    </p>

                                    <div className="note-actions">
                                        <a
                                            href={note.fileURL}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            View / Download
                                        </a>

                                        {note.uploaderUid === auth.currentUser?.uid && (
                                            <button
                                                onClick={() => handleDelete(note)}
                                            >
                                                Delete
                                            </button>
                                        )}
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

export default NotesUpload;
