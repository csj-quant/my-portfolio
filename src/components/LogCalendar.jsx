export default function LogCalendar({ logs }) {
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();

  const daysInMonth = new Date(year, month + 1, 0).getDate();

  return (
    <div className="log-calendar">
      {[...Array(daysInMonth)].map((_, index) => {
        const day = index + 1;
        const dateKey = `${year}-${month + 1}-${day}`;

        const active = logs[dateKey] ? "active-day" : "inactive-day";

        return (
          <div key={day} className={`calendar-day ${active}`}>
            {day}
          </div>
        );
      })}
    </div>
  );
}
