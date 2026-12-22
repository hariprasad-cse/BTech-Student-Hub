
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { auth, db } from "./firebase";
import "./Profile.css";

function Profile() {
    const navigate = useNavigate();
    const photoInputRef = useRef(null);

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [editing, setEditing] = useState(false);
    const [saving, setSaving] = useState(false);
    const [photoData, setPhotoData] = useState("");

    const [form, setForm] = useState({
        fullName: "",
        phone: "",
        college: "",
        branch: "",
        regulation: "R23",
        year: "",
        semester: ""
    });

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
            if (!currentUser) {
                navigate("/login");
                return;
            }

            setUser(currentUser);

            try {
                const profileRef = doc(db, "students", currentUser.uid);
                const profileSnap = await getDoc(profileRef);

                if (profileSnap.exists()) {
                    const data = profileSnap.data();

                    setForm(prev => ({
                        ...prev,
                        ...data,
                        fullName: data.fullName || currentUser.displayName || "",
                        phone: data.phone || "",
                        college: data.college || "",
                        branch: data.branch || "",
                        regulation: data.regulation || "R23",
                        year: data.year || "",
                        semester: data.semester || ""
                    }));

                    setPhotoData(data.photoData || "");
                } else {
                    setForm(prev => ({
                        ...prev,
                        fullName: currentUser.displayName || ""
                    }));
                }
            } catch (error) {
                console.error("Profile loading error:", error);
                alert("Unable to load profile.");
            } finally {
                setLoading(false);
            }
        });

        return () => unsubscribe();
    }, [navigate]);

    function handleChange(e) {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
    }

    // Compress selected image before saving in Firestore
    function compressImage(file) {
        return new Promise((resolve, reject) => {
            const image = new Image();
            const objectUrl = URL.createObjectURL(file);

            image.onload = () => {
                const maxSize = 360;
                const scale = Math.min(
                    1,
                    maxSize / Math.max(image.width, image.height)
                );

                const canvas = document.createElement("canvas");
                canvas.width = Math.round(image.width * scale);
                canvas.height = Math.round(image.height * scale);

                const context = canvas.getContext("2d");
                context.drawImage(image, 0, 0, canvas.width, canvas.height);

                let compressed = canvas.toDataURL("image/jpeg", 0.65);

                if (compressed.length > 850000) {
                    compressed = canvas.toDataURL("image/jpeg", 0.4);
                }

                URL.revokeObjectURL(objectUrl);

                if (compressed.length > 950000) {
                    reject(new Error("Image is too large. Please select a smaller photo."));
                    return;
                }

                resolve(compressed);
            };

            image.onerror = () => {
                URL.revokeObjectURL(objectUrl);
                reject(new Error("Unable to read this image."));
            };

            image.src = objectUrl;
        });
    }

    async function handlePhotoUpload(e) {
        const file = e.target.files?.[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            alert("Please select an image file.");
            e.target.value = "";
            return;
        }

        if (!user) return;

        try {
            const compressedPhoto = await compressImage(file);

            await setDoc(
                doc(db, "students", user.uid),
                { photoData: compressedPhoto },
                { merge: true }
            );

            setPhotoData(compressedPhoto);
            alert("Profile photo uploaded successfully!");
        } catch (error) {
            console.error("Photo upload error:", error);
            alert("Unable to upload photo: " + error.message);
        } finally {
            e.target.value = "";
        }
    }

    async function handleRemovePhoto() {
        if (!user) return;

        const confirmRemove = window.confirm(
            "Are you sure you want to remove your profile photo?"
        );

        if (!confirmRemove) return;

        try {
            await setDoc(
                doc(db, "students", user.uid),
                { photoData: "" },
                { merge: true }
            );

            setPhotoData("");
            alert("Profile photo removed.");
        } catch (error) {
            console.error(error);
            alert("Unable to remove photo: " + error.message);
        }
    }

    async function handleSave(e) {
        e.preventDefault();

        if (!user) return;

        setSaving(true);

        try {
            await setDoc(doc(db, "students", user.uid), {
                ...form,
                email: user.email || "",
                updatedAt: new Date()
            }, { merge: true });

            setEditing(false);
            alert("Profile updated successfully!");
        } catch (error) {
            console.error(error);
            alert("Unable to save profile: " + error.message);
        } finally {
            setSaving(false);
        }
    }

    if (loading) {
        return <div className="professional-profile">Loading profile...</div>;
    }

    const initials = form.fullName
        ? form.fullName.trim().charAt(0).toUpperCase()
        : "S";

    return (
        <div className="professional-profile">

            <header className="profile-topbar">
                <h2>🎓 BTech Student Hub</h2>
                <button onClick={() => navigate("/dashboard")}>
                    ← Dashboard
                </button>
            </header>

            <main className="professional-container">

                <section className="profile-banner">

                    <div className="profile-photo-wrapper">

                        {photoData ? (
                            <img
                                src={photoData}
                                alt="Profile"
                                className="profile-avatar profile-photo"
                            />
                        ) : (
                            <div className="profile-avatar">
                                {initials}
                            </div>
                        )}

                        <input
                            type="file"
                            accept="image/*"
                            ref={photoInputRef}
                            onChange={handlePhotoUpload}
                            hidden
                        />

                        <div className="profile-photo-actions">
                            <button
                                type="button"
                                onClick={() => photoInputRef.current?.click()}
                            >
                                📷 {photoData ? "Change Photo" : "Upload Photo"}
                            </button>

                            {photoData && (
                                <button
                                    type="button"
                                    className="remove-photo-btn"
                                    onClick={handleRemovePhoto}
                                >
                                    Remove
                                </button>
                            )}
                        </div>

                    </div>

                    <div className="profile-heading">
                        <h1>{form.fullName || "Student Name"}</h1>
                        <p>{form.branch || "B.Tech Student"}</p>
                        <span className="profile-status">● Student Account</span>
                    </div>

                    <button
                        className="edit-profile-btn"
                        onClick={() => setEditing(!editing)}
                    >
                        {editing ? "Cancel Editing" : "✎ Edit Profile"}
                    </button>

                </section>

                <section className="profile-card">
                    <h2>Personal Information</h2>

                    <div className="profile-details-grid">
                        <div>
                            <label>Full Name</label>
                            <p>{form.fullName || "Not added"}</p>
                        </div>

                        <div>
                            <label>Email Address</label>
                            <p>{user?.email || "Not available"}</p>
                        </div>

                        <div>
                            <label>Phone Number</label>
                            <p>{form.phone || "Not added"}</p>
                        </div>

                        <div>
                            <label>College Name</label>
                            <p>{form.college || "Not added"}</p>
                        </div>
                    </div>
                </section>

                <section className="profile-card">
                    <h2>Academic Information</h2>

                    <div className="profile-details-grid">
                        <div>
                            <label>Branch</label>
                            <p>{form.branch || "Not added"}</p>
                        </div>

                        <div>
                            <label>Regulation</label>
                            <p>{form.regulation}</p>
                        </div>

                        <div>
                            <label>Current Year</label>
                            <p>{form.year || "Not added"}</p>
                        </div>

                        <div>
                            <label>Current Semester</label>
                            <p>{form.semester || "Not added"}</p>
                        </div>
                    </div>
                </section>

                {editing && (
                    <section className="profile-card">
                        <h2>Edit Student Details</h2>

                        <form onSubmit={handleSave}>
                            <div className="profile-edit-grid">

                                <label>
                                    Full Name
                                    <input
                                        name="fullName"
                                        value={form.fullName}
                                        onChange={handleChange}
                                        required
                                    />
                                </label>

                                <label>
                                    Phone Number
                                    <input
                                        name="phone"
                                        type="tel"
                                        value={form.phone}
                                        onChange={handleChange}
                                        placeholder="Enter phone number"
                                    />
                                </label>

                                <label>
                                    College Name
                                    <input
                                        name="college"
                                        value={form.college}
                                        onChange={handleChange}
                                        placeholder="Enter college name"
                                    />
                                </label>

                                <label>
                                    Branch
                                    <select
                                        name="branch"
                                        value={form.branch}
                                        onChange={handleChange}
                                    >
                                        <option value="">Select Branch</option>
                                        <option>CSE</option>
                                        <option>CSE AI & ML</option>
                                        <option>CSE Data Science</option>
                                        <option>IT</option>
                                        <option>ECE</option>
                                        <option>EEE</option>
                                        <option>Mechanical</option>
                                        <option>Civil</option>
                                        <option>Chemical</option>
                                    </select>
                                </label>

                                <label>
                                    Regulation
                                    <select
                                        name="regulation"
                                        value={form.regulation}
                                        onChange={handleChange}
                                    >
                                        <option>R23</option>
                                        <option>R20</option>
                                        <option>R19</option>
                                        <option>R15</option>
                                    </select>
                                </label>

                                <label>
                                    Current Year
                                    <select
                                        name="year"
                                        value={form.year}
                                        onChange={handleChange}
                                    >
                                        <option value="">Select Year</option>
                                        <option>1st Year</option>
                                        <option>2nd Year</option>
                                        <option>3rd Year</option>
                                        <option>4th Year</option>
                                    </select>
                                </label>

                                <label>
                                    Current Semester
                                    <select
                                        name="semester"
                                        value={form.semester}
                                        onChange={handleChange}
                                    >
                                        <option value="">Select Semester</option>
                                        {["1-1", "1-2", "2-1", "2-2", "3-1", "3-2", "4-1", "4-2"].map(s => (
                                            <option key={s}>{s}</option>
                                        ))}
                                    </select>
                                </label>

                            </div>

                            <button
                                className="save-profile-btn"
                                disabled={saving}
                            >
                                {saving ? "Saving..." : "Save Changes"}
                            </button>
                        </form>
                    </section>
                )}

            </main>
        </div>
    );
}

export default Profile;
