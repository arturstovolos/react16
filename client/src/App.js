import React, { useEffect, useState } from "react";

function App() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function getData() {
      try {
        setIsLoading(true);
        setError(null);

        const response = await fetch("/api");
        if (!response.ok) {
          throw new Error(`Ошибка сервера: ${response.status}`);
        }

        const data = await response.json();
        setUsers(Array.isArray(data.users) ? data.users : []);
      } catch (err) {
        setError("Не удалось получить данные с сервера. Проверьте, запущен ли сервер.");
        setUsers([]);
        console.error("There was a problem with the fetch operation:", err.message);
      } finally {
        setIsLoading(false);
      }
    }

    getData();
  }, []);

  if (isLoading) {
    return <div>Загрузка данных...</div>;
  }

  if (error) {
    return <div style={{ color: "red" }}>{error}</div>;
  }

  if (users.length === 0) {
    return <div>Данные отсутствуют</div>;
  }

  return (
    <div>
      {users.map((user, index) => (
        <div key={index}>{user}</div>
      ))}
    </div>
  );
}

export default App;
