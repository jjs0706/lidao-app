import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import HomePage from './pages/HomePage';
import RecordPage from './pages/RecordPage';
import InsightPage from './pages/InsightPage';
import HistoryPage from './pages/HistoryPage';
import SettingsPage from './pages/SettingsPage';
import SandboxPage from './pages/SandboxPage';
import SandboxHistoryPage from './pages/SandboxHistoryPage';
import SandboxIntroPage from './pages/SandboxIntroPage';
import StoryListPage from './pages/StoryListPage';
import ProfilePage from './pages/ProfilePage';

const HIDE_NAV_PATHS = ['/sandbox', '/sandbox-edit'];

const App: React.FC = () => {
  return (
    <Router>
      <div className="app">
        <MainContent />
        <Navigation />
      </div>
    </Router>
  );
};

const MainContent: React.FC = () => {
  return (
    <div className="container bottom-padding">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/record" element={<RecordPage />} />
          <Route path="/insight" element={<InsightPage />} />
          <Route path="/history" element={<HistoryPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/sandbox" element={<SandboxPage />} />
          <Route path="/sandbox-edit/:sessionId?" element={<SandboxPage />} />
          <Route path="/sandbox-history" element={<SandboxHistoryPage />} />
          <Route path="/sandbox-intro" element={<SandboxIntroPage />} />
          <Route path="/stories" element={<StoryListPage />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Routes>
      </div>
  );
};

const Navigation: React.FC = () => {
  const location = useLocation();
  
  if (HIDE_NAV_PATHS.some(path => location.pathname.startsWith(path))) {
    return null;
  }
  
  const navItems = [
    { path: '/', label: '首页', icon: '🏠' },
    { path: '/record', label: '记录', icon: '📝' },
    { path: '/stories', label: '故事', icon: '📖' },
    { path: '/insight', label: '洞察', icon: '�' },
    { path: '/profile', label: '我的', icon: '👤' },
  ];
  
  return (
    <nav className="nav">
      {navItems.map((item) => (
        <Link
          key={item.path}
          to={item.path}
          className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
        >
          <span className="nav-icon">{item.icon}</span>
          <span>{item.label}</span>
        </Link>
      ))}
    </nav>
  );
};

export default App;