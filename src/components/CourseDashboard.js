
import React, { useEffect, useState } from "react";
import API from "../api";
import CourseCard from "./CourseCard";
import "./CourseDashboard.css";


function calculateProgress(course) {
  const totalLessons = course.modules.reduce((sum, m) => sum + (m.lessons?.length || 0), 0);
  const completedLessons = course.modules.reduce(
    (sum, m) => sum + (m.lessons?.filter(l => l.completed).length || 0),
    0
  );
  return totalLessons ? Math.round((completedLessons / totalLessons) * 100) : 0;
}

function CourseDashboard() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    API.get("/courses")
      .then((res) => {
        setCourses(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load courses");
        setLoading(false);
      });
  }, []);

  if (loading)
    return (
      <div className="course-dashboard-bg">
        <div>Loading courses...</div>
      </div>
    );
  if (error)
    return (
      <div className="course-dashboard-bg">
        <div style={{ color: "red" }}>{error}</div>
      </div>
    );

  return (
    <div className="course-dashboard-bg">
      <h2 className="dashboard-title">All Courses</h2>
      <p className="dashboard-subtitle">Discover and continue your learning journey</p>
      <div className="course-dashboard-container grid-layout">
        {courses.length === 0 ? (
          <div className="no-courses">No courses found.</div>
        ) : (
          courses.map((course) => (
            <CourseCard
              key={course._id}
              course={course}
              progress={calculateProgress(course)}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default CourseDashboard;
