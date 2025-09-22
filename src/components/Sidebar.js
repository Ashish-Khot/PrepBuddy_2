import React from "react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Sidebar.css";

const navItems = [
  { name: "Dashboard", icon: "🏠", path: "/" },
  { name: "Courses", icon: "📚", path: "/courses" },
  { name: "Tests & Exams", icon: "📝", path: "/tests" },
  { name: "My Notes", icon: "🗒️", path: "/notes" },
  { name: "Schedule", icon: "📅", path: "/study-schedule" },
  { name: "AI Assistant", icon: "💬", path: "/ai" },
];

function Sidebar() {
  const { user, logout } = useAuth();
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <span className="sidebar-logo">🎓</span>
        <span className="sidebar-title">EduPortal</span>
        <span className="sidebar-subtitle">Student Dashboard</span>
      </div>
      <div className="sidebar-user">
        <div className="sidebar-avatar">
          {user?.profilePic ? (
            <img src={user.profilePic} alt="Avatar" />
          ) : (
            <span>{user?.name ? user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0,2) : 'U'}</span>
          )}
        </div>
        <div className="sidebar-user-info">
          <div className="sidebar-user-name">{user?.name || "User"}</div>
          <div className="sidebar-user-role">{user?.role || "Computer Science"}</div>
        </div>
      </div>
      <nav className="sidebar-nav">
        {navItems.map(item => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) => isActive ? "sidebar-link active" : "sidebar-link"}
            end
          >
            <span className="sidebar-icon">{item.icon}</span>
            <span className="sidebar-link-text">{item.name}</span>
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-footer">
        <button className="sidebar-logout" onClick={logout}>Logout</button>
        <span className="sidebar-settings">⚙️ Settings</span>
      </div>
    </aside>
  );
}

export default Sidebar;
