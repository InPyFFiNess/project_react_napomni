import React from "react";

export default function ReminderList({ reminders, toggleDone, deleteReminder }) {
  return (
    <>
      <h2>Мои напоминания</h2>
      <ul className="list">
        {reminders.map((r, i) => (
          <li key={i} className={r.done ? "done" : ""}>
            <span>{r.date} — {r.text}</span>
            <div className="actions">
              <button onClick={() => toggleDone(i)}>
                {r.done ? "↩️ Вернуть" : "✅ Выполнено"}
              </button>
              <button onClick={() => deleteReminder(i)} className="delete">
                ❌ Удалить
              </button>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
