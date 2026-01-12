import React, { useState } from "react";

export default function ReminderForm({ addReminder }) {
  const [newReminder, setNewReminder] = useState({ date: "", text: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newReminder.date || !newReminder.text) return;
    addReminder(newReminder);
    setNewReminder({ date: "", text: "" });
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input
        type="date"
        value={newReminder.date}
        onChange={(e) => setNewReminder({ ...newReminder, date: e.target.value })}
      />
      <input
        type="text"
        placeholder="Текст"
        value={newReminder.text}
        onChange={(e) => setNewReminder({ ...newReminder, text: e.target.value })}
      />
      <button type="submit">Добавить</button>
    </form>
  );
}
