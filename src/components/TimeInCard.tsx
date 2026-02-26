import React, { useState, useEffect } from 'react';
import { apiPost, apiGet } from '../api';
import '../styles/TimeInCard.css';

type NotifyType = 'success' | 'error' | 'info';

type TimeInCardProps = {
  onNotify?: (message: string, type?: NotifyType) => void;
};

const TimeInCard: React.FC<TimeInCardProps> = ({ onNotify }) => {
  const [isTimedIn, setIsTimedIn] = useState(false);
  const [currentTime, setCurrentTime] = useState<string>('00:00:00');
  const [autoTimeout, setAutoTimeout] = useState(false);
  const [timeoutTime, setTimeoutTime] = useState("17:00");
  const [countdown, setCountdown] = useState<string | null>(null);
  const [autoTriggered, setAutoTriggered] = useState(false);
  const [autoTimeoutReminderShown, setAutoTimeoutReminderShown] = useState(false);

  const notify = (message: string, type: NotifyType = 'info') => {
    onNotify?.(message, type);
  };

  // Load timed-in status
  useEffect(() => {
    const loadStatus = async () => {
      const res = await apiGet("status.php");
      if (res?.timedIn) {
        setIsTimedIn(true);
      } else {
        setIsTimedIn(false);
      }
    };
    loadStatus();
  }, []);

  // Load saved timeout settings
  useEffect(() => {
    const savedTimeout = localStorage.getItem("timeoutTime");
    const savedToggle = localStorage.getItem("autoTimeout");

    if (savedTimeout) setTimeoutTime(savedTimeout);
    if (savedToggle === "true") setAutoTimeout(true);
  }, []);

  // Digital clock + smart auto timeout
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const formatted = now.toLocaleTimeString("en-GB");
      setCurrentTime(formatted);

      if (autoTimeout && isTimedIn && timeoutTime && !autoTriggered) {
        const [th, tm] = timeoutTime.split(":").map(Number);

        const timeoutDate = new Date();
        timeoutDate.setHours(th, tm, 0, 0);

        const diff = timeoutDate.getTime() - now.getTime();

        if (diff > 0 && diff <= 10 * 60 * 1000 && !autoTimeoutReminderShown) {
          const shouldExtend = window.confirm(
            'Auto Time Out is scheduled in 10 minutes. Do you want to extend by 30 minutes?'
          );

          if (shouldExtend) {
            const extendedDate = new Date(timeoutDate.getTime() + 30 * 60 * 1000);
            const hours = extendedDate.getHours().toString().padStart(2, '0');
            const minutes = extendedDate.getMinutes().toString().padStart(2, '0');
            const extendedTime = `${hours}:${minutes}`;

            setTimeoutTime(extendedTime);
            localStorage.setItem("timeoutTime", extendedTime);
            notify(`Auto Time Out extended to ${extendedTime}.`, 'info');
          } else {
            notify('Auto Time Out will continue as scheduled.', 'info');
          }

          setAutoTimeoutReminderShown(true);
        }

        if (diff <= 0) {
          handleTimeOut(true);
          setAutoTriggered(true);
          setAutoTimeout(false);
          localStorage.setItem("autoTimeout", "false");
          setAutoTimeoutReminderShown(false);
        } else {
          const hrs = Math.floor(diff / 3600000);
          const mins = Math.floor((diff % 3600000) / 60000);
          const secs = Math.floor((diff % 60000) / 1000);

          setCountdown(
            `${hrs.toString().padStart(2, '0')}:${mins
              .toString()
              .padStart(2, '0')}:${secs
              .toString()
              .padStart(2, '0')}`
          );
        }
      } else {
        setCountdown(null);
      }

    }, 1000);

    return () => clearInterval(interval);
  }, [autoTimeout, isTimedIn, timeoutTime, autoTriggered, autoTimeoutReminderShown]);

  const handleTimeIn = async () => {
    const confirm = window.confirm("Are you sure you want to Time In?");
    if (!confirm) return;

    const res = await apiPost("time_in.php");
    if (!res?.error) {
      setIsTimedIn(true);
      setAutoTriggered(false);
      setAutoTimeoutReminderShown(false);
      notify('Successfully timed in.', 'success');
    } else {
      notify('Time in failed. Please try again.', 'error');
    }
  };

  const handleTimeOut = async (auto = false) => {
    if (!auto) {
      const confirm = window.confirm("Are you sure you want to Time Out?");
      if (!confirm) return;
    }

    const res = await apiPost("time_out.php");
    if (!res?.error) {
      setIsTimedIn(false);
      setAutoTimeout(false);
      setCountdown(null);
      localStorage.setItem("autoTimeout", "false");
      setAutoTimeoutReminderShown(false);

      if (auto) {
        notify('Auto Time Out completed.', 'info');
      } else {
        notify('Successfully timed out.', 'success');
      }
    } else {
      notify('Time out failed. Please try again.', 'error');
    }
  };

  return (
    <div className="time-in-card card">
      <div className="card-header">
        <h3>Auto-Time Out</h3>
        <label className="toggle">
          <input
            type="checkbox"
            checked={autoTimeout}
            onChange={() => {
              const newVal = !autoTimeout;
              setAutoTimeout(newVal);
              setAutoTriggered(false);
              setAutoTimeoutReminderShown(false);
              localStorage.setItem("autoTimeout", String(newVal));

              if (newVal) {
                notify('Auto Time Out enabled.', 'info');
              } else {
                notify('Auto Time Out disabled.', 'info');
              }
            }}
          />
          <span className="slider"></span>
        </label>
      </div>

      {/* Time Selector */}
      <input
        type="time"
        value={timeoutTime}
        disabled={!autoTimeout}
        onChange={(e) => {
          setTimeoutTime(e.target.value);
          setAutoTimeoutReminderShown(false);
          localStorage.setItem("timeoutTime", e.target.value);
        }}
        className="timeout-input"
      />

      <div className="time-in-circle">
        <div className="digital-clock">{currentTime}</div>
      </div>

      {autoTimeout && countdown && (
        <div className="countdown-display">
          Auto timeout in: {countdown}
        </div>
      )}

      <button
        className={`time-in-btn ${isTimedIn ? 'active' : ''}`}
        onClick={isTimedIn ? () => handleTimeOut() : handleTimeIn}
      >
        {isTimedIn ? 'Time Out' : 'Time In'}
      </button>
    </div>
  );
};

export default TimeInCard;
