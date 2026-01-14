import { useState } from "react";
import Login from "./components/auth/Login";
import Dashboard from "./components/dashboard/Dashboard";

function App() {
  const [teacher, setTeacher] = useState(null);

  const handleLogout = () => {
    setTeacher(null);
  };

  return (
    <div style={{ fontFamily: "Arial, sans-serif" }}>
      {teacher ? (
        <Dashboard teacher={teacher} onLogout={handleLogout} />
      ) : (
        <Login setTeacher={setTeacher} />
      )}
    </div>
  );
}

export default App;
