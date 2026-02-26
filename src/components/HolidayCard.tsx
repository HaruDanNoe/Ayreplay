import React from 'react';
import '../styles/HolidayCard.css';

const HolidayCard: React.FC = () => {
  return (
    <div className="holiday-card card">
      <h3>Holidays / Birthday</h3>
      <div className="holiday-content">
        No upcoming holidays
      </div>
    </div>
  );
};

export default HolidayCard;
