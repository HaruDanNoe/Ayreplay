import React, { useEffect, useState } from 'react';
import '../styles/BreakCard.css';
import { apiGet, apiPost } from '../api';

const BreakCard: React.FC = () => {
  const [isOnBreak, setIsOnBreak] = useState(false);
  const [breakStart, setBreakStart] = useState<string | null>(null);
  const [elapsed, setElapsed] = useState(0);

  const loadBreakStatus = async () => {
    const res = await apiGet('status.php');
    const onBreak = Boolean(res?.onBreak);
    const start = typeof res?.breakStart === 'string' && res.breakStart ? res.breakStart : null;

    setIsOnBreak(onBreak);
    setBreakStart(start);
  };

  useEffect(() => {
    loadBreakStatus();
    const interval = setInterval(loadBreakStatus, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!isOnBreak || !breakStart) {
      setElapsed(0);
      return;
    }

    const interval = setInterval(() => {
      const startTime = new Date(breakStart).getTime();
      const now = Date.now();
      const diff = Math.max(0, Math.floor((now - startTime) / 1000));
      setElapsed(diff);
    }, 1000);

    return () => clearInterval(interval);
  }, [isOnBreak, breakStart]);

  const formatDuration = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    return `${hrs.toString().padStart(2, '0')}:${mins
      .toString()
      .padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleBreakToggle = async () => {
    if (isOnBreak) {
      const confirmed = window.confirm('End break now?');
      if (!confirmed) return;

      await apiPost('end_break.php');
    } else {
      const confirmed = window.confirm('Start break now?');
      if (!confirmed) return;

      await apiPost('start_break.php');
    }

    loadBreakStatus();
  };

  return (
    <div className="break-card card">
      <h3>Break</h3>
      <div className="break-timer">{formatDuration(elapsed)}</div>
      <button
        type="button"
        className={`break-btn ${isOnBreak ? 'active' : ''}`}
        onClick={handleBreakToggle}
      >
        {isOnBreak ? 'End Break' : 'Start Break'}
      </button>
    </div>
  );
};

export default BreakCard;
