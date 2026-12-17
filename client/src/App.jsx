import React, { useState } from 'react';
import Sessions from './components/Sessions';
import JWT from './components/JWT';
import OAuth from './components/OAuth';
import MFA from './components/MFA';
import RefreshTokens from './components/RefreshTokens';
import PasswordHashing from './components/PasswordHashing';
import SecureStorage from './components/SecureStorage';
import './App.css';

export default function App() {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = [
    { label: '🔑 Sessions', component: Sessions },
    { label: '🎫 JWT', component: JWT },
    { label: '🌐 OAuth 2.0', component: OAuth },
    { label: '📱 MFA/TOTP', component: MFA },
    { label: '🔄 Refresh Tokens', component: RefreshTokens },
    { label: '🔒 Password Hashing', component: PasswordHashing },
    { label: '🗝️ Secure Storage', component: SecureStorage },
  ];

  const ActiveComponent = tabs[activeTab].component;

  return (
    <div className="app">
      <header className="app-header">
        <h1>🔐 7 Authentication Concepts</h1>
        <p className="subtitle">Interactive Learning Platform - Try each concept visually</p>
      </header>

      <div className="container">
        <div className="tabs">
          {tabs.map((tab, index) => (
            <button
              key={index}
              className={`tab-btn ${activeTab === index ? 'active' : ''}`}
              onClick={() => setActiveTab(index)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="tab-content">
          <ActiveComponent />
        </div>
      </div>

      <footer className="app-footer">
        <p>Learn more by reading the README files in each concept folder 📚</p>
        <p style={{ fontSize: '12px', marginTop: '10px', opacity: 0.8 }}>
          Backend running on http://localhost:5000 | Frontend running on http://localhost:3000
        </p>
      </footer>
    </div>
  );
}
