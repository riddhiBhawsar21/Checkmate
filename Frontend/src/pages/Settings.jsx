import React, { useState } from "react";
import DashboardLayout from "../components/DashboardLayout";
import { Sun, Moon, Settings as SettingsIcon, User, Bell, Shield, HelpCircle } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import "../styles/global.css";

const SettingsPage = () => {
  const { theme, toggleTheme } = useTheme();
  const [notifications, setNotifications] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(false);

  return (
    <DashboardLayout>
      <div className="page-container">
        {/* HEADER */}
        <div className="page-header">
          <div className="header-title">
            <h2>Settings</h2>
            <p>Manage your account settings and preferences.</p>
          </div>
        </div>

        {/* SETTINGS CONTENT */}
        <div className="settings-grid">
          {/* Appearance Settings */}
          <div className="glass-card">
            <div className="settings-section">
              <div className="settings-header">
                <div className="settings-icon">
                  <Sun size={20} />
                </div>
                <div>
                  <h3>Appearance</h3>
                  <p>Customize how the application looks</p>
                </div>
              </div>
              
              <div className="settings-item">
                <div className="settings-info">
                  <label className="settings-label">Theme</label>
                  <p className="settings-description">
                    Choose between light and dark mode
                  </p>
                </div>
                <button 
                  className="theme-toggle-btn"
                  onClick={toggleTheme}
                >
                  <div className="toggle-icon">
                    {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
                  </div>
                  <span>{theme === 'light' ? 'Dark Mode' : 'Light Mode'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Notification Settings */}
          <div className="glass-card">
            <div className="settings-section">
              <div className="settings-header">
                <div className="settings-icon">
                  <Bell size={20} />
                </div>
                <div>
                  <h3>Notifications</h3>
                  <p>Manage your notification preferences</p>
                </div>
              </div>
              
              <div className="settings-item">
                <div className="settings-info">
                  <label className="settings-label">Push Notifications</label>
                  <p className="settings-description">
                    Receive notifications in your browser
                  </p>
                </div>
                <label className="toggle-switch">
                  <input 
                    type="checkbox" 
                    checked={notifications}
                    onChange={(e) => setNotifications(e.target.checked)}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
              
              <div className="settings-item">
                <div className="settings-info">
                  <label className="settings-label">Email Alerts</label>
                  <p className="settings-description">
                    Get updates via email
                  </p>
                </div>
                <label className="toggle-switch">
                  <input 
                    type="checkbox" 
                    checked={emailAlerts}
                    onChange={(e) => setEmailAlerts(e.target.checked)}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
            </div>
          </div>

          {/* Account Settings */}
          <div className="glass-card">
            <div className="settings-section">
              <div className="settings-header">
                <div className="settings-icon">
                  <User size={20} />
                </div>
                <div>
                  <h3>Account</h3>
                  <p>Manage your account information</p>
                </div>
              </div>
              
              <div className="settings-item">
                <div className="settings-info">
                  <label className="settings-label">Profile Information</label>
                  <p className="settings-description">
                    Update your name, email, and profile picture
                  </p>
                </div>
                <button className="settings-btn">Edit Profile</button>
              </div>
              
              <div className="settings-item">
                <div className="settings-info">
                  <label className="settings-label">Password</label>
                  <p className="settings-description">
                    Change your password
                  </p>
                </div>
                <button className="settings-btn">Change Password</button>
              </div>
            </div>
          </div>

          {/* Security Settings */}
          <div className="glass-card">
            <div className="settings-section">
              <div className="settings-header">
                <div className="settings-icon">
                  <Shield size={20} />
                </div>
                <div>
                  <h3>Security</h3>
                  <p>Keep your account secure</p>
                </div>
              </div>
              
              <div className="settings-item">
                <div className="settings-info">
                  <label className="settings-label">Two-Factor Authentication</label>
                  <p className="settings-description">
                    Add an extra layer of security
                  </p>
                </div>
                <button className="settings-btn">Enable 2FA</button>
              </div>
              
              <div className="settings-item">
                <div className="settings-info">
                  <label className="settings-label">Login History</label>
                  <p className="settings-description">
                    View your recent login activity
                  </p>
                </div>
                <button className="settings-btn">View History</button>
              </div>
            </div>
          </div>

          {/* Help & Support */}
          <div className="glass-card">
            <div className="settings-section">
              <div className="settings-header">
                <div className="settings-icon">
                  <HelpCircle size={20} />
                </div>
                <div>
                  <h3>Help & Support</h3>
                  <p>Get help and support</p>
                </div>
              </div>
              
              <div className="settings-item">
                <div className="settings-info">
                  <label className="settings-label">Help Center</label>
                  <p className="settings-description">
                    Browse our documentation and FAQs
                  </p>
                </div>
                <button className="settings-btn">Visit Help Center</button>
              </div>
              
              <div className="settings-item">
                <div className="settings-info">
                  <label className="settings-label">Contact Support</label>
                  <p className="settings-description">
                    Get in touch with our support team
                  </p>
                </div>
                <button className="settings-btn">Contact Us</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .settings-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 24px;
          padding: 16px 0 24px;
        }

        @media (max-width: 1200px) {
          .settings-grid {
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 20px;
            padding: 12px 0 20px;
          }
        }

        @media (max-width: 768px) {
          .settings-grid {
            grid-template-columns: 1fr;
            gap: 16px;
            padding: 10px 0 16px;
          }
        }

        @media (max-width: 480px) {
          .settings-grid {
            gap: 12px;
            padding: 8px 0 12px;
          }
        }

        .settings-section {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .settings-header {
          display: flex;
          align-items: center;
          gap: 16px;
          padding-bottom: 16px;
          border-bottom: 1px solid var(--glass-border);
        }

        @media (max-width: 768px) {
          .settings-header {
            gap: 12px;
            padding-bottom: 12px;
          }
        }

        @media (max-width: 480px) {
          .settings-header {
            gap: 10px;
            padding-bottom: 10px;
          }
        }

        .settings-icon {
          width: 40px;
          height: 40px;
          border-radius: 10px;
          background: var(--accent-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
        }

        @media (max-width: 768px) {
          .settings-icon {
            width: 36px;
            height: 36px;
          }
        }

        @media (max-width: 480px) {
          .settings-icon {
            width: 32px;
            height: 32px;
          }
        }

        .settings-header h3 {
          font-size: 18px;
          font-weight: 600;
          color: var(--text-main);
          margin: 0;
        }

        @media (max-width: 768px) {
          .settings-header h3 {
            font-size: 16px;
          }
        }

        @media (max-width: 480px) {
          .settings-header h3 {
            font-size: 14px;
          }
        }

        .settings-header p {
          font-size: 14px;
          color: var(--text-dim);
          margin: 4px 0 0 0;
        }

        @media (max-width: 768px) {
          .settings-header p {
            font-size: 13px;
          }
        }

        @media (max-width: 480px) {
          .settings-header p {
            font-size: 12px;
          }
        }

        .settings-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px 0;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
        }

        @media (max-width: 768px) {
          .settings-item {
            padding: 12px 0;
          }
        }

        @media (max-width: 480px) {
          .settings-item {
            padding: 10px 0;
          }
        }

        .settings-item:last-child {
          border-bottom: none;
        }

        .settings-info {
          flex: 1;
        }

        .settings-label {
          font-size: 16px;
          font-weight: 500;
          color: var(--text-main);
          display: block;
          margin-bottom: 4px;
        }

        @media (max-width: 768px) {
          .settings-label {
            font-size: 14px;
          }
        }

        @media (max-width: 480px) {
          .settings-label {
            font-size: 13px;
          }
        }

        .settings-description {
          font-size: 14px;
          color: var(--text-dim);
          margin: 0;
        }

        @media (max-width: 768px) {
          .settings-description {
            font-size: 12px;
          }
        }

        @media (max-width: 480px) {
          .settings-description {
            font-size: 11px;
          }
        }

        .theme-toggle-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 16px;
          border: 1px solid var(--glass-border);
          background: var(--glass-bg);
          border-radius: 10px;
          color: var(--text-main);
          cursor: pointer;
          transition: var(--transition-smooth);
          font-size: 14px;
        }

        .theme-toggle-btn:hover {
          background: rgba(255, 255, 255, 0.05);
          transform: translateY(-1px);
        }

        .toggle-icon {
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .toggle-switch {
          position: relative;
          display: inline-block;
          width: 50px;
          height: 24px;
        }

        .toggle-switch input {
          opacity: 0;
          width: 0;
          height: 0;
        }

        .toggle-slider {
          position: absolute;
          cursor: pointer;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: rgba(255, 255, 255, 0.1);
          transition: 0.3s;
          border-radius: 24px;
        }

        .toggle-slider:before {
          position: absolute;
          content: "";
          height: 18px;
          width: 18px;
          left: 3px;
          bottom: 3px;
          background-color: white;
          transition: 0.3s;
          border-radius: 50%;
        }

        input:checked + .toggle-slider {
          background-color: var(--accent-primary);
        }

        input:checked + .toggle-slider:before {
          transform: translateX(26px);
        }

        .settings-btn {
          padding: 8px 16px;
          border: 1px solid var(--glass-border);
          background: var(--glass-bg);
          border-radius: 8px;
          color: var(--text-main);
          cursor: pointer;
          transition: var(--transition-smooth);
          font-size: 14px;
        }

        .settings-btn:hover {
          background: rgba(255, 255, 255, 0.05);
          transform: translateY(-1px);
        }

        @media (max-width: 768px) {
          .settings-grid {
            grid-template-columns: 1fr;
            gap: 16px;
            padding: 16px;
          }

          .settings-item {
            flex-direction: column;
            align-items: flex-start;
            gap: 12px;
          }

          .theme-toggle-btn,
          .settings-btn {
            width: 100%;
            justify-content: center;
          }
        }
      `}</style>
    </DashboardLayout>
  );
};

export default SettingsPage;
