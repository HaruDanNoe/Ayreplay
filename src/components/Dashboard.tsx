import React, { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import TimeInCard from './TimeInCard';
import BreakCard from './BreakCard';
import ShiftCard from './ShiftCard';
import StatusCard from './StatusCard';
import AnnouncementCard from './AnnouncementCard';
import CalendarCard from './CalendarCard';
import HolidayCard from './HolidayCard';
import '../styles/Dashboard.css';

type ToastType = 'success' | 'error' | 'info';

type ToastData = {
  message: string;
  type: ToastType;
  kind?: 'time-in' | 'time-out';
};

const Dashboard: React.FC = () => {
  const [currentTime, setCurrentTime] = useState<string>('');
  const [currentDate, setCurrentDate] = useState<string>('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [toast, setToast] = useState<ToastData | null>(null);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
      );
      setCurrentDate(
        now.toLocaleDateString('en-US', {
          weekday: 'short',
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const showToast = (message: string, type: ToastType = 'info') => {
    if (message === 'Successfully timed in.') {
      setToast({ message, type, kind: 'time-in' });
      return;
    }

    if (message === 'Successfully timed out.') {
      setToast({ message, type, kind: 'time-out' });
      return;
    }

    setToast({ message, type });
  };

  useEffect(() => {
    if (!toast) return;

    const timeout = setTimeout(() => {
      setToast(null);
    }, 3200);

    return () => clearTimeout(timeout);
  }, [toast]);

  return (
    <div className="dashboard-container">
      <Sidebar isOpen={isSidebarOpen} />
      {isSidebarOpen && (
        <button
          type="button"
          className="sidebar-backdrop"
          onClick={() => setIsSidebarOpen(false)}
          aria-label="Close menu"
        />
      )}
      <div className="main-content">
        <div className="header">
          <div className="header-left">
            <button
              type="button"
              className="sidebar-toggle-btn"
              onClick={() => setIsSidebarOpen((prev) => !prev)}
              aria-label={isSidebarOpen ? 'Close menu' : 'Open menu'}
            >
              ☰
            </button>
            <h1>DASHBOARD</h1>
          </div>
          <div className="time-display">
            {currentTime} {currentDate}
          </div>
        </div>

        <div className="cards-container">
          <div className="dashboard-grid">
            <TimeInCard onNotify={showToast} />
            <AnnouncementCard />
            <BreakCard />
            <CalendarCard />
            <HolidayCard />
            <ShiftCard />
          </div>

          <div className="status-row">
            <StatusCard />
          </div>
        </div>
      </div>

      {toast && (
        toast.kind ? (
          <div className={`dashboard-toast card-toast ${toast.kind}`} role="status" aria-live="polite">
            <div className="card-toast-accent" />
            <div className="card-toast-icon">✓</div>
            <div className="card-toast-text">
              <h4>{toast.kind === 'time-in' ? 'Time In' : 'Time Out'}</h4>
              <p>
                {toast.kind === 'time-in'
                  ? "You've successfully clocked in."
                  : "You've successfully clocked out."}
              </p>
            </div>
          </div>
        ) : (
          <div className={`dashboard-toast ${toast.type}`} role="status" aria-live="polite">
            {toast.message}
          </div>
        )
      )}
    </div>
  );
};

export default Dashboard;
