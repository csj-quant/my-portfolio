export default function CalendarGrid({ selectedDate, onSelectDate }) {
  const days = Array.from({ length: 30 }, (_, i) => i + 1); // simple 30-day

  return (
    <div className="calendar-box">
      <h3>Calendar</h3>

      <div className="calendar-grid">
        {days.map(day => {
          const dateString = `2025-12-${String(day).padStart(2, "0")}`;

          return (
            <div
              key={day}
              onClick={() => onSelectDate(dateString)}
              className={
                selectedDate === dateString
                  ? "calendar-day active"
                  : "calendar-day"
              }
            >
              {day}
            </div>
          );
        })}
      </div>
    </div>
  );
}
