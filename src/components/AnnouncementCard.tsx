import React from 'react';
import '../styles/AnnouncementCard.css';

interface Announcement {
  id: number;
  title: string;
  message: string;
  date: string;
  priority: 'high' | 'medium' | 'low';
}

const AnnouncementCard: React.FC = () => {
  const announcements: Announcement[] = [
    {
      id: 1,
      title: "Team Meeting - Tomorrow",
      message: "Reminder: Monthly team meeting scheduled for tomorrow at 10:00 AM in Conference Room A. Please review the agenda sent via email.",
      date: "Feb 3, 2026",
      priority: "high"
    },
    {
      id: 2,
      title: "New Policy Update",
      message: "The company has updated its remote work policy. All employees are now eligible for hybrid work arrangements. Please check your email for the full details.",
      date: "Feb 1, 2026",
      priority: "medium"
    },
    {
      id: 3,
      title: "Office Maintenance",
      message: "The office will undergo scheduled maintenance this weekend. The building will be closed on Saturday and Sunday.",
      date: "Jan 30, 2026",
      priority: "low"
    },
    {
      id: 4,
      title: "Employee Recognition",
      message: "Congratulations to this month's outstanding employees! Recognition ceremony will be held on Friday at 3:00 PM.",
      date: "Jan 28, 2026",
      priority: "medium"
    },
    {
      id: 5,
      title: "System Upgrade Notice",
      message: "Important: Our systems will undergo a major upgrade next Wednesday evening. Please save all work by 6:00 PM.",
      date: "Jan 26, 2026",
      priority: "high"
    },
    {
      id: 6,
      title: "Training Session Available",
      message: "New professional development training is now available. Register by February 10th to secure your spot in the program.",
      date: "Jan 24, 2026",
      priority: "low"
    }
  ];

  return (
    <div className="announcement-card card">
      <h3>Announcement</h3>
      <div className="announcement-content">
        {announcements.map((announcement) => (
          <div key={announcement.id} className={`announcement-item ${announcement.priority}`}>
            <div className="announcement-header">
              <h4>{announcement.title}</h4>
              <span className="announcement-date">{announcement.date}</span>
            </div>
            <p>{announcement.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AnnouncementCard;
