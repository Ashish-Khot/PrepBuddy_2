import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from "react-router-dom";
import Header from "./components/Header";
import Stats from "./components/Stats";
import Courses from "./components/Courses";
import Activity from "./components/Activity";
import LoginRegister from "./components/LoginRegister";
import CoursePage from "./pages/CoursePage";
import StudySchedulePage from "./pages/StudySchedulePage";
import { useParams } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import "./App.css";
import Sidebar from "./components/Sidebar";

function Dashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();
  return (
    <div className="app-container dashboard-layout">
      <Sidebar />
      <div className="dashboard-main">
        <Header user={user} />
        <Stats user={user} />
        <div className="main-content">
          <Courses onContinue={() => navigate("/course/1")} />
          <Activity user={user} />
        </div>
      </div>
    </div>
  );
}

function CoursePageWrapper() {
  const { id } = useParams();
  return <CoursePage courseId={id} />;
}

function AppRoutes() {
  const { user, login } = useAuth();
  return (
    <Routes>
      {!user && (
        <Route path="/*" element={<LoginRegister onLogin={login} />} />
      )}
      {user && (
        <>
          <Route path="/" element={<Dashboard />} />
          <Route path="/course/:id" element={<CoursePageWrapper />} />
          <Route path="/study-schedule" element={<StudySchedulePage />} />
          <Route path="*" element={<Navigate to="/" />} />
        </>
      )}
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
}

export default App;
