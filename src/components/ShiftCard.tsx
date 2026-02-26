import React, { useEffect, useState } from 'react';
import '../styles/ShiftCard.css';
import { apiGet } from '../api';

const ShiftCard: React.FC = () => {
  const [timeIn, setTimeIn] = useState<string | null>(null);
  const [timeOut, setTimeOut] = useState<string | null>(null);
  const [duration, setDuration] = useState(0);

  const loadShift = async () => {
    const res = await apiGet("status.php");

    if (res?.timeIn) {
      setTimeIn(res.timeIn);
      setTimeOut(res.timeOut ?? null);
    } else {
      setTimeIn(null);
      setTimeOut(null);
      setDuration(0);
    }
  };

  // Load on mount + auto refresh every 5 seconds
  useEffect(() => {
    loadShift();
    const interval = setInterval(loadShift, 5000);
    return () => clearInterval(interval);
  }, []);

  // Live duration calculation
  useEffect(() => {
    if (!timeIn) return;

    const interval = setInterval(() => {
      const start = new Date(timeIn).getTime();
      const end = timeOut
        ? new Date(timeOut).getTime()
        : Date.now();

      setDuration((end - start) / 1000);
    }, 1000);

    return () => clearInterval(interval);
  }, [timeIn, timeOut]);

  const formatClock = (t: string | null) =>
    t ? new Date(t).toLocaleTimeString() : '—';

  const formatDuration = (s: number) => {
    const hrs = Math.floor(s / 3600);
    const mins = Math.floor((s % 3600) / 60);
    const secs = Math.floor(s % 60);

    return `${hrs.toString().padStart(2, '0')}h ${mins
      .toString()
      .padStart(2, '0')}m ${secs
      .toString()
      .padStart(2, '0')}s`;
  };

  return (
    <div className="shift-card card">
      <div className="shift-times">
        <div className="time-block">
          <h4>Shift Start</h4>
          <p className="time">{formatClock(timeIn)}</p>
        </div>

        <div className="time-block">
          <h4>Shift End</h4>
          <p className="time">
            {timeOut ? formatClock(timeOut) : (timeIn ? "Ongoing" : "—")}
          </p>
        </div>
      </div>

      <div className="remaining-time">
        {timeIn ? `Worked: ${formatDuration(duration)}` : 'Not started'}
      </div>
    </div>
  );
};

export default ShiftCard;
