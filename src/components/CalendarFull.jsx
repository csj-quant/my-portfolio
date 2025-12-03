import { useState } from "react";
import "../styles/calendar.css";

export default function CalendarFull({ onSelectDate }) {
  const today = new Date();
  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth());

  const months = [
    "January","February","March","April","May","June",
    "July","August","September","October","November","December"
  ];

  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const handleDayClick = (d) => {
    const y = year;
    const m = month + 1;
    const dateStr = `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    onSelectDate(dateStr);
  };

  return (
    <div className="calendar-box-full">

      {/* YEAR SELECT */}
      <select
        value={year}
        onChange={(e) => setYear(Number(e.target.value))}
      >
        {Array.from({ length: 10 }, (_, i) => year - 5 + i).map((yr) => (
          <option key={yr} value={yr}>{yr}</option>
        ))}
      </select>

      {/* MONTH SELECT */}
      <select
        value={month}
        onChange={(e) => setMonth(Number(e.target.value))}
      >
        {months.map((m, idx) => (
          <option key={idx} value={idx}>{m}</option>
        ))}
      </select>

      {/* DAYS GRID */}
      <div className="calendar-grid-full">
        {Array.from({ length: daysInMonth }, (_, d) => d + 1).map(day => (
          <div
            key={day}
            className="calendar-day-full"
            onClick={() => handleDayClick(day)}
          >
            {day}
          </div>
        ))}
      </div>
    </div>
  );
}
