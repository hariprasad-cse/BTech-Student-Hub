
import "./App.css";
import {
  BrowserRouter,
  Routes,
  Route,
  Link
} from "react-router-dom";

import Login from "./Login";
import Register from "./Register";
import Dashboard from "./Dashboard";
import ProtectedRoute from "./ProtectedRoute";
import StudyMaterials from "./StudyMaterials";
import JNTUACSE from "./JNTUACSE";
import OtherBranches from "./OtherBranches";
import PlacementPrep from "./PlacementPrep";
import Profile from "./Profile";
import Notifications from "./Notifications";
import AIChat from "./AIChat";
import InternshipPortal from "./InternshipPortal";
import OnlineQuiz from "./OnlineQuiz";
import NotesUpload from "./NotesUpload";
import CodingPractice from "./CodingPractice";
import ExamTimetable from "./ExamTimetable";
import ResumeBuilder from "./ResumeBuilder";
import InterviewPrep from "./InterviewPrep";
import CGPACalculator from "./CGPACalculator";

function Home() {
  return (
    <div className="home-page">

      {/* NAVBAR */}
      <nav className="home-navbar">
        <Link to="/" className="home-brand">
          <span className="brand-logo">🎓</span>
          <span>BTech <strong>Student Hub</strong></span>
        </Link>

        <div className="home-nav-links">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#about">About</a>
        </div>
      </nav>

      {/* HERO SECTION */}
      <main id="home" className="home-hero">

        <div className="hero-content">
          <span className="hero-badge">
            ✨ YOUR COMPLETE B.TECH COMPANION
          </span>

          <h1>
            Learn Better.
            <span> Grow Faster.</span>
            <br />
            Achieve More.
          </h1>

          <p>
            Everything you need for your B.Tech journey in one place.
            Access study materials, practice quizzes, prepare for placements
            and explore career opportunities.
          </p>

          <div className="hero-buttons">
            <Link to="/register" className="hero-primary-btn">
              Get Started Free <span>→</span>
            </Link>

            <Link to="/login" className="hero-secondary-btn">
              Student Login
            </Link>
          </div>

          <div className="hero-trust">
            <span>📚 Study</span>
            <span>•</span>
            <span>💡 Practice</span>
            <span>•</span>
            <span>🚀 Succeed</span>
          </div>
        </div>

        {/* HERO VISUAL */}
        <div className="hero-visual">
          <div className="visual-glow"></div>

          <div className="hero-main-card">
            <div className="visual-top">
              <div>
                <small>STUDENT LEARNING SPACE</small>
                <h3>Welcome, Student! 👋</h3>
              </div>
              <span className="visual-icon">🎓</span>
            </div>

            <div className="visual-highlight">
              <span>🚀</span>
              <div>
                <strong>Your Learning Journey</strong>
                <small>Learn something new every day.</small>
              </div>
            </div>

            <div className="visual-grid">
              <div className="visual-item">
                <span>📚</span>
                <strong>Study Hub</strong>
                <small>Notes & Papers</small>
              </div>

              <div className="visual-item">
                <span>🤖</span>
                <strong>AI Assistant</strong>
                <small>Smart Learning</small>
              </div>

              <div className="visual-item">
                <span>💻</span>
                <strong>Practice</strong>
                <small>Improve Skills</small>
              </div>

              <div className="visual-item">
                <span>💼</span>
                <strong>Career</strong>
                <small>Build Your Future</small>
              </div>
            </div>
          </div>

          <div className="floating-card floating-one">
            <span>✨</span> Learn & Grow
          </div>

          <div className="floating-card floating-two">
            <span>🎯</span> Achieve Your Goals
          </div>
        </div>
      </main>

      {/* FEATURES */}
      <section id="features" className="home-features">
        <div className="features-heading">
          <span>WHAT WE OFFER</span>
          <h2>Everything a Student Needs</h2>
          <p>
            Explore tools designed to support your academic and career growth.
          </p>
        </div>

        <div className="home-feature-grid">

          <div className="home-feature-card">
            <div className="feature-icon purple">📚</div>
            <h3>Study Materials</h3>
            <p>
              Access syllabus, subject notes and previous question papers.
            </p>
          </div>

          <div className="home-feature-card">
            <div className="feature-icon blue">🤖</div>
            <h3>AI Learning Assistant</h3>
            <p>
              Get academic assistance and understand concepts easily.
            </p>
          </div>

          <div className="home-feature-card">
            <div className="feature-icon pink">📝</div>
            <h3>Online Quiz</h3>
            <p>
              Test your knowledge and improve your subject understanding.
            </p>
          </div>

          <div className="home-feature-card">
            <div className="feature-icon orange">💼</div>
            <h3>Career Preparation</h3>
            <p>
              Explore internships, interview preparation and placement tools.
            </p>
          </div>

          <div className="home-feature-card">
            <div className="feature-icon green">💻</div>
            <h3>Coding Practice</h3>
            <p>
              Improve your programming and problem-solving skills.
            </p>
          </div>

          <div className="home-feature-card">
            <div className="feature-icon violet">📊</div>
            <h3>CGPA Calculator</h3>
            <p>
              Calculate and track your academic performance.
            </p>
          </div>

        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="home-cta">
        <span>YOUR FUTURE STARTS HERE</span>
        <h2>Make Your B.Tech Journey Better.</h2>
        <p>
          Join BTech Student Hub and bring your learning resources together.
        </p>

        <Link to="/register">
          Create Your Account →
        </Link>
      </section>

      {/* FOOTER */}
      <footer className="home-footer">
        <div className="footer-brand">
          🎓 BTech Student Hub
        </div>

        <p>Learn • Practice • Prepare • Succeed</p>

        <small>
          © 2026 BTech Student Hub. All rights reserved.
        </small>
      </footer>

    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/dashboard" element={
          <ProtectedRoute><Dashboard /></ProtectedRoute>
        } />

        <Route path="/profile" element={
          <ProtectedRoute><Profile /></ProtectedRoute>
        } />

        <Route path="/notifications" element={
          <ProtectedRoute><Notifications /></ProtectedRoute>
        } />

        <Route path="/study-materials" element={<StudyMaterials />} />
        <Route path="/jntua" element={<JNTUACSE />} />
        <Route path="/other-branches" element={<OtherBranches />} />

        <Route path="/ai-chat" element={
          <ProtectedRoute><AIChat /></ProtectedRoute>
        } />

        <Route path="/coding-practice" element={
          <ProtectedRoute><CodingPractice /></ProtectedRoute>
        } />

        <Route path="/placement-prep" element={
          <ProtectedRoute><PlacementPrep /></ProtectedRoute>
        } />

        <Route path="/internships" element={
          <ProtectedRoute><InternshipPortal /></ProtectedRoute>
        } />

        <Route path="/online-quiz" element={
          <ProtectedRoute><OnlineQuiz /></ProtectedRoute>
        } />

        <Route path="/exam-timetable" element={
          <ProtectedRoute><ExamTimetable /></ProtectedRoute>
        } />

        <Route path="/resume-builder" element={
          <ProtectedRoute><ResumeBuilder /></ProtectedRoute>
        } />

        <Route path="/interview-prep" element={
          <ProtectedRoute><InterviewPrep /></ProtectedRoute>
        } />

        <Route path="/cgpa-calculator" element={
          <ProtectedRoute><CGPACalculator /></ProtectedRoute>
        } />

        <Route path="/notes-upload" element={
          <ProtectedRoute><NotesUpload /></ProtectedRoute>
        } />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
