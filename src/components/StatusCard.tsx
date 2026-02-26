import React, { useEffect, useState } from "react";
import "../styles/StatusCard.css";
import { apiGet } from "../api";

type DailySummary = {
  time_in: string | null;
  time_out: string | null;
  total_hours: number;
  status: string;
};

type HistoryItem = {
  log_date: string;
  time_in: string | null;
  time_out: string | null;
  total_hours: number | null;
};

const DEFAULT_SUMMARY: DailySummary = {
  time_in: null,
  time_out: null,
  total_hours: 0,
  status: "Not Present",
};

const normalizeSummary = (res: unknown): DailySummary => {
  if (!res || typeof res !== "object" || Array.isArray(res)) {
    return DEFAULT_SUMMARY;
  }

  const obj = res as Record<string, unknown>;
  const timeIn = typeof obj.time_in === "string" && obj.time_in.trim() ? obj.time_in : null;
  const timeOut = typeof obj.time_out === "string" && obj.time_out.trim() ? obj.time_out : null;
  const totalHoursRaw = Number(obj.total_hours);
  const totalHours = Number.isFinite(totalHoursRaw) ? totalHoursRaw : 0;

  const status =
    typeof obj.status === "string" && obj.status.trim()
      ? obj.status
      : timeIn
        ? timeOut
          ? "Completed"
          : "Working"
        : "Not Present";

  return {
    time_in: timeIn,
    time_out: timeOut,
    total_hours: totalHours,
    status,
  };
};

const StatusCard: React.FC = () => {
  const [data, setData] = useState<DailySummary>(DEFAULT_SUMMARY);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [showHistory, setShowHistory] = useState(false);

  const loadData = () => {
    apiGet("daily_summary.php").then((res) => {
      setData(normalizeSummary(res));
    });
  };

  const loadHistory = async () => {
    const res = await apiGet("get_history.php");
    if (Array.isArray(res)) {
      const parsedHistory = res.map((item) => {
        const obj = item as Record<string, unknown>;
        const totalHoursRaw = Number(obj.total_hours);

        return {
          log_date: typeof obj.log_date === "string" ? obj.log_date : "—",
          time_in: typeof obj.time_in === "string" && obj.time_in.trim() ? obj.time_in : null,
          time_out: typeof obj.time_out === "string" && obj.time_out.trim() ? obj.time_out : null,
          total_hours: Number.isFinite(totalHoursRaw) ? totalHoursRaw : 0,
        } as HistoryItem;
      });

      setHistory(parsedHistory);
      setShowHistory(true);
    }
  };

  useEffect(() => {
    loadData();
    const interval = setInterval(loadData, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <div className="status-card">
        <div className="status-item">
          <h4>Shift Start</h4>
          <p>{data.time_in ?? "—"}</p>
        </div>

        <div className="status-item">
          <h4>Shift End</h4>
          <p>{data.time_out ? data.time_out : data.time_in ? "Ongoing" : "—"}</p>
        </div>

        <div className="status-item">
          <h4>Total Hours</h4>
          <p>{data.total_hours} hrs</p>
        </div>

        <div className="status-item">
          <h4>Attendance</h4>
          <p>{data.status}</p>
        </div>

        <div className="status-item">
          <button onClick={loadHistory} className="history-btn">
            See More
          </button>
        </div>

        <div >
        </div>
      </div>

      {showHistory && (
        <div className="history-modal">
          <div className="history-content">
            <h3>Attendance History</h3>
            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Time In</th>
                  <th>Time Out</th>
                  <th>Total Hours</th>
                </tr>
              </thead>
              <tbody>
                {history.map((item, index) => (
                  <tr key={index}>
                    <td>{item.log_date}</td>
                    <td>{item.time_in ?? "—"}</td>
                    <td>{item.time_out ?? "—"}</td>
                    <td>{item.total_hours ?? 0}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <button onClick={() => setShowHistory(false)} className="close-btn">
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default StatusCard;
