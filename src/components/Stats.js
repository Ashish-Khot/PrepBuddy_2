import React, { useEffect, useState } from "react";
import API from "../api";
import "./Stats.css";



function Stats({ user }) {
  const [stats, setStats] = useState({
    overallProgress: 0,
    coursesInProgress: 0,
    coursesCompleted: 0,
    studyHours: 0,
    achievements: 0,
  });

  useEffect(() => {
    API.get("/users/me/stats")
      .then(res => setStats(res.data))
      .catch(() => setStats({}));
  }, []);

  return (
    <section className="stats-section dashboard-widgets">
      <div className="stats-welcome-row">
        <h2 className="welcome">Welcome back, {user?.name || 'User'}! <span className="wave">👋</span></h2>
        <span className="stats-subtitle">Ready to continue your learning journey today?</span>
      </div>
      <div className="stats-widgets-row">
        <div className="stats-widget blue">
          <span className="widget-icon">�</span>
          <div className="widget-label">{stats.overallProgress || 0}%</div>
          <div className="widget-desc">Overall Progress</div>
        </div>
        <div className="stats-widget purple">
          <span className="widget-icon">📚</span>
          <div className="widget-label">{stats.coursesInProgress || 0}</div>
          <div className="widget-desc">Active Courses</div>
        </div>
        <div className="stats-widget green">
          <span className="widget-icon">✅</span>
          <div className="widget-label">{stats.coursesCompleted || 0}</div>
          <div className="widget-desc">Completed</div>
        </div>
        <div className="stats-widget orange">
          <span className="widget-icon">⏰</span>
          <div className="widget-label">{stats.studyHours || 0}h</div>
          <div className="widget-desc">Study Hours</div>
        </div>
      </div>
    </section>
  );
}

export default Stats;
