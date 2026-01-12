import React, { useState } from "react";

export default function Login({ setUser }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const login = () => {
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const found = users.find(u => u.username === username && u.password === password);
    if (found) {
      setUser(username);
    } else {
      alert("Неверный логин или пароль");
    }
  };

  return (
    <div className="auth-box">
      <h2>Вход</h2>
      <input placeholder="Логин" value={username} onChange={e => setUsername(e.target.value)} />
      <input type="password" placeholder="Пароль" value={password} onChange={e => setPassword(e.target.value)} />
      <button onClick={login}>Войти</button>
    </div>
  );
}
