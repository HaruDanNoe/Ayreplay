import React from 'react';
import '../styles/Sidebar.css';
import logo from '../assets/ireply-logo.png';

type SidebarProps = {
  isOpen: boolean;
};

const Sidebar: React.FC<SidebarProps> = ({ isOpen }) => {
  return (
    <aside className={`sidebar ${isOpen ? 'open' : 'closed'}`}>
      <div className="sidebar-header">
        <img src={logo} alt="iREPLY Logo" className="logo-img" />
        <div className="profile-logo" aria-label="Profile logo">
          <div className="profile-head"></div>
          <div className="profile-body"></div>
        </div>
        <div className="user-name">DLGG</div>
      </div>
      <nav className="sidebar-nav">
        <span className="nav-item active">Dashboard</span>
        <span className="nav-item">Team</span>
        <span className="nav-item">Attendance</span>
      </nav>
      <button className="logout-btn">Log Out</button>
    </aside>
  );
};

export default Sidebar;
