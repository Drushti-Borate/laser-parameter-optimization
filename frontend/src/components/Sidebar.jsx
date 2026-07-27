import React, { useState } from 'react';
import { LayoutDashboard, FileText, ChevronLeft, ChevronRight, Info } from 'lucide-react';
import './Sidebar.css';

const Sidebar = ({ activePage, setActivePage }) => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-toggle" onClick={() => setCollapsed(!collapsed)}>
        {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
      </div>
      
      <nav className="sidebar-nav">
        <div 
          className={`nav-item ${activePage === 'dashboard' ? 'active' : ''}`}
          onClick={() => setActivePage('dashboard')}
        >
          <LayoutDashboard size={20} />
          <span className="nav-label">Dashboard</span>
        </div>
        <div 
          className={`nav-item ${activePage === 'history' ? 'active' : ''}`}
          onClick={() => setActivePage('history')}
        >
          <FileText size={20} />
          <span className="nav-label">History</span>
        </div>
        <div 
          className={`nav-item ${activePage === 'about' ? 'active' : ''}`}
          onClick={() => setActivePage('about')}
        >
          <Info size={20} />
          <span className="nav-label">About Project</span>
        </div>
      </nav>
    </aside>
  );
};

export default Sidebar;
