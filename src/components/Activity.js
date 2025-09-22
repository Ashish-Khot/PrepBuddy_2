import React, { useEffect, useState } from "react";
import API from "../api";
import "./Activity.css";

function Activity({ user }) {
  const [activities, setActivities] = useState([]);
  useEffect(() => {
    API.get("/users/me/activity")
      .then(res => setActivities(res.data))
      .catch(() => setActivities([]));
  }, []);

  return (
    <section className="activity-section">
      <div className="section-title">Recent Activity</div>
      <ul className="activity-list">
        {activities.length === 0 ? (
          <li className="activity-item">No recent activity.</li>
        ) : (
          activities.map((a, idx) => (
            <li key={idx} className="activity-item">
              <span className="activity-dot" />
              <div className="activity-content">
                <span className="activity-course">{a.course}</span>
                <span className="activity-desc">{a.desc}</span>
                <span className="activity-time">{a.time}</span>
              </div>
            </li>
          ))
        )}
      </ul>
      <div className="view-all-activities">View All Activities</div>
    </section>
  );
}

export default Activity;
