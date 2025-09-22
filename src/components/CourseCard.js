

import React from "react";
import { useNavigate } from "react-router-dom";
import "./CourseCard.css";

function CourseCard({ course, progress = 0 }) {
  const navigate = useNavigate();
  const totalLessons = course.modules.reduce((sum, m) => sum + (m.lessons?.length || 0), 0);
  const firstVideo = course.modules.flatMap(m => m.lessons).find(l => l.type === "video" && l.videoUrl && l.videoUrl.includes("v="));
  let ytThumb = null;
  if (firstVideo && firstVideo.videoUrl && firstVideo.videoUrl.includes("youtube.com") && firstVideo.videoUrl.includes("v=")) {
    const videoId = firstVideo.videoUrl.split("v=")[1]?.split("&")[0];
    if (videoId) ytThumb = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
  }

  return (
    <div className="course-card glass-card">
      {ytThumb && (
        <div className="course-thumb-large">
          <img src={ytThumb} alt="Course Thumbnail" />
          <div className="course-rating-badge">
            <span>⭐ {course.rating || "4.5"}</span>
          </div>
        </div>
      )}
      <div className="course-details">
        <div className="course-meta-row">
          <span className="course-badge">{course.category || "Computer Science"}</span>
          <span className="course-progress-percent">{progress}% Complete</span>
        </div>
        <h3 className="course-title">{course.name}</h3>
        <div className="course-desc">{course.description}</div>
        <div className="course-info-row">
          <span className="course-instructor">👨‍🏫 {course.instructor}</span>
          <span className="course-duration">🕒 {course.duration || "-"}</span>
          <span className="course-lessons">📚 {totalLessons} lessons</span>
        </div>
        <div className="progress-bar-bg">
          <div className="progress-bar" style={{ width: `${progress}%` }}></div>
        </div>
        <button
          className="continue-btn gradient-btn"
          onClick={() => navigate(`/course/${course._id}`)}
        >
          Continue Learning
        </button>
      </div>
    </div>
  );
}

export default CourseCard;
