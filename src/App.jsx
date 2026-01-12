import React, { useState, useEffect } from "react";
import Login from "./components/Login.jsx";
import Register from "./components/Register.jsx";
import ReminderForm from "./components/ReminderForm.jsx";
import ReminderList from "./components/ReminderList.jsx";
import ThemeToggle from "./components/ThemeToggle.jsx";
import "./App.css";

export default function App() {
  const [user, setUser] = useState(null);
  const [reminders, setReminders] = useState([]);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (user) {
      const saved = localStorage.getItem(`reminders_${user}`);
      if (saved) setReminders(JSON.parse(saved));
      else setReminders([]);
    }
  }, [user]);

  useEffect(() => {
    if (user) {
      localStorage.setItem(`reminders_${user}`, JSON.stringify(reminders));
    }
  }, [reminders, user]);

  const addReminder = (reminder) => {
    setReminders([...reminders, { ...reminder, done: false }]);
  };

  const deleteReminder = (index) => {
    setReminders(reminders.filter((_, i) => i !== index));
  };

  const toggleDone = (index) => {
    const updated = reminders.map((r, i) =>
      i === index ? { ...r, done: !r.done } : r
    );
    setReminders(updated);
  };

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <div className="container">
        <h1>📝 Напоминалка</h1>
        <ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} />

        {!user ? (
          <>
            <Login setUser={setUser} />
            <Register />
          </>
        ) : (
          <>
            <ReminderForm addReminder={addReminder} />
            <ReminderList
              reminders={reminders}
              toggleDone={toggleDone}
              deleteReminder={deleteReminder}
            />
            <button onClick={() => setUser(null)}>🚪 Выйти</button>
          </>
        )}
      </div>
    </div>
  );
}
