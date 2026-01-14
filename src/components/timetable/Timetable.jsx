import { useState } from "react";

export default function Timetable({ teacher }) {
  const [view, setView] = useState("daily"); // "daily" or "semester"
  const [selectedDay, setSelectedDay] = useState("Monday");

  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

  const getClassesForDay = (day) => {
    return teacher.timetable.classes.filter(c => c.day === day);
  };

  const getClassesByType = () => {
    const theoryDays = teacher.timetable.classes.filter(c => c.type === "Theory").map(c => c.day);
    const labDays = teacher.timetable.classes.filter(c => c.type === "Lab").map(c => c.day);
    return { theoryDays: [...new Set(theoryDays)], labDays: [...new Set(labDays)] };
  };

  const { theoryDays, labDays } = getClassesByType();

  return (
    <div>
      <h2>Timetable</h2>
      <p><strong>Semester:</strong> {teacher.timetable.semester}</p>

      <div style={{ marginBottom: "20px" }}>
        <button
          onClick={() => setView("daily")}
          style={{
            padding: "10px 20px",
            marginRight: "10px",
            backgroundColor: view === "daily" ? "#007bff" : "#f8f9fa",
            color: view === "daily" ? "white" : "black",
            border: "1px solid #dee2e6",
            borderRadius: "5px",
            cursor: "pointer"
          }}
        >
          Daily View
        </button>
        <button
          onClick={() => setView("semester")}
          style={{
            padding: "10px 20px",
            backgroundColor: view === "semester" ? "#007bff" : "#f8f9fa",
            color: view === "semester" ? "white" : "black",
            border: "1px solid #dee2e6",
            borderRadius: "5px",
            cursor: "pointer"
          }}
        >
          Semester View
        </button>
      </div>

      {view === "daily" && (
        <div>
          <h3>Daily View</h3>
          <select
            value={selectedDay}
            onChange={(e) => setSelectedDay(e.target.value)}
            style={{ padding: "8px", marginBottom: "10px" }}
          >
            {days.map(day => (
              <option key={day} value={day}>{day}</option>
            ))}
          </select>

          <div>
            <h4>{selectedDay} Classes</h4>
            {getClassesForDay(selectedDay).length > 0 ? (
              getClassesForDay(selectedDay).map((c, i) => (
                <div key={i} style={{ marginBottom: "10px", padding: "10px", border: "1px solid #dee2e6", borderRadius: "5px" }}>
                  <p><strong>Class:</strong> {c.classCode}</p>
                  <p><strong>Course:</strong> {c.subject}</p>
                  <p><strong>Time:</strong> {c.start} - {c.end}</p>
                  <p><strong>Type:</strong> {c.type}</p>
                </div>
              ))
            ) : (
              <p>No classes on {selectedDay}</p>
            )}
          </div>
        </div>
      )}

      {view === "semester" && (
        <div>
          <h3>Semester View</h3>
          <div style={{ marginBottom: "20px" }}>
            <h4>Days with Theory Sessions</h4>
            <p>{theoryDays.join(", ") || "None"}</p>
          </div>
          <div style={{ marginBottom: "20px" }}>
            <h4>Days with Lab Sessions</h4>
            <p>{labDays.join(", ") || "None"}</p>
          </div>

          <h4>Detailed Timetable (Report Periods)</h4>
          <table style={{
            width: "100%",
            borderCollapse: "collapse",
            marginTop: "20px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            borderRadius: "8px",
            overflow: "hidden"
          }}>
            <thead>
              <tr style={{ backgroundColor: "#f8f9fa" }}>
                <th style={{ padding: "12px", textAlign: "left", borderBottom: "2px solid #dee2e6", fontWeight: "600", color: "#333" }}>Day</th>
                <th style={{ padding: "12px", textAlign: "left", borderBottom: "2px solid #dee2e6", fontWeight: "600", color: "#333" }}>Class</th>
                <th style={{ padding: "12px", textAlign: "left", borderBottom: "2px solid #dee2e6", fontWeight: "600", color: "#333" }}>Course</th>
                <th style={{ padding: "12px", textAlign: "left", borderBottom: "2px solid #dee2e6", fontWeight: "600", color: "#333" }}>Time</th>
                <th style={{ padding: "12px", textAlign: "left", borderBottom: "2px solid #dee2e6", fontWeight: "600", color: "#333" }}>Type</th>
              </tr>
            </thead>
            <tbody>
              {teacher.timetable.classes.map((c, i) => (
                <tr key={i} style={{
                  backgroundColor: i % 2 === 0 ? "#ffffff" : "#f8f9fa",
                  borderBottom: "1px solid #dee2e6"
                }}>
                  <td style={{ padding: "12px", color: "#555" }}>{c.day}</td>
                  <td style={{ padding: "12px", color: "#555" }}>{c.classCode}</td>
                  <td style={{ padding: "12px", color: "#555" }}>{c.subject}</td>
                  <td style={{ padding: "12px", color: "#555" }}>{c.start} - {c.end}</td>
                  <td style={{ padding: "12px", color: "#555" }}>{c.type}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
