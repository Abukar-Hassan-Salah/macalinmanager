export default function TeacherProfile({ teacher }) {
  // Calculate attendance summary
  const getAttendanceSummary = () => {
    const attendance = teacher.attendance || [];
    const total = attendance.length;
    const present = attendance.filter(record => record.status === "Present").length;
    const late = attendance.filter(record => record.status === "Late").length;
    const absent = attendance.filter(record => record.status === "Absent").length;

    return { total, present, late, absent };
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Present": return "#4CAF50";
      case "Late": return "#FF9800";
      case "Absent": return "#F44336";
      default: return "#9E9E9E";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "Present": return "✅";
      case "Late": return "⏰";
      case "Absent": return "❌";
      default: return "❓";
    }
  };

  const summary = getAttendanceSummary();
  const recentAttendance = (teacher.attendance || []).slice(-5).reverse();

  return (
    <div style={{ fontFamily: "'Inter', 'Roboto', sans-serif" }}>
      <h2 style={{ marginBottom: "30px", color: "#333" }}>Teacher Profile</h2>

      {/* Basic Info */}
      <div style={{
        background: "white",
        borderRadius: "12px",
        padding: "24px",
        boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
        marginBottom: "30px"
      }}>
        <h3 style={{ marginBottom: "20px", color: "#333" }}>Basic Information</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "15px" }}>
          <div>
            <strong style={{ color: "#666" }}>Name:</strong> {teacher.name}
          </div>
          <div>
            <strong style={{ color: "#666" }}>User ID:</strong> {teacher.userId}
          </div>
          <div>
            <strong style={{ color: "#666" }}>Username:</strong> {teacher.username}
          </div>
          <div>
            <strong style={{ color: "#666" }}>Status:</strong> {teacher.isNew ? "New Teacher" : "Experienced"}
          </div>
          <div>
            <strong style={{ color: "#666" }}>Semesters Taught:</strong> {teacher.semestersTaught}
          </div>
          <div>
            <strong style={{ color: "#666" }}>Subjects Taught:</strong> {teacher.subjectsTaught.join(", ")}
          </div>
        </div>
      </div>

      {/* Attendance Summary */}
      <div style={{
        background: "white",
        borderRadius: "12px",
        padding: "24px",
        boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
        marginBottom: "30px"
      }}>
        <h3 style={{ marginBottom: "20px", color: "#333" }}>Attendance Summary</h3>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
          gap: "20px",
          marginBottom: "20px"
        }}>
          <div style={{
            background: "#f8f9fa",
            padding: "16px",
            borderRadius: "8px",
            textAlign: "center"
          }}>
            <div style={{ fontSize: "24px", fontWeight: "700", color: "#333" }}>{summary.total}</div>
            <div style={{ color: "#666", fontSize: "14px" }}>Total Classes</div>
          </div>

          <div style={{
            background: "#f8f9fa",
            padding: "16px",
            borderRadius: "8px",
            textAlign: "center"
          }}>
            <div style={{ fontSize: "24px", fontWeight: "700", color: "#4CAF50" }}>{summary.present}</div>
            <div style={{ color: "#666", fontSize: "14px" }}>Present</div>
          </div>

          <div style={{
            background: "#f8f9fa",
            padding: "16px",
            borderRadius: "8px",
            textAlign: "center"
          }}>
            <div style={{ fontSize: "24px", fontWeight: "700", color: "#FF9800" }}>{summary.late}</div>
            <div style={{ color: "#666", fontSize: "14px" }}>Late</div>
          </div>

          <div style={{
            background: "#f8f9fa",
            padding: "16px",
            borderRadius: "8px",
            textAlign: "center"
          }}>
            <div style={{ fontSize: "24px", fontWeight: "700", color: "#F44336" }}>{summary.absent}</div>
            <div style={{ color: "#666", fontSize: "14px" }}>Absent</div>
          </div>
        </div>

        {/* Attendance Rate */}
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
            <span style={{ fontWeight: "600", color: "#333" }}>Attendance Rate</span>
            <span style={{ fontWeight: "700", color: "#333" }}>
              {summary.total > 0 ? Math.round(((summary.present + summary.late) / summary.total) * 100) : 0}%
            </span>
          </div>
          <div style={{
            height: "20px",
            background: "#f0f0f0",
            borderRadius: "10px",
            overflow: "hidden"
          }}>
            <div style={{
              height: "100%",
              width: `${summary.total > 0 ? ((summary.present + summary.late) / summary.total) * 100 : 0}%`,
              background: "linear-gradient(90deg, #4CAF50 0%, #FF9800 100%)",
              transition: "width 0.3s ease"
            }}></div>
          </div>
        </div>
      </div>

      {/* Recent Attendance Records */}
      <div style={{
        background: "white",
        borderRadius: "12px",
        padding: "24px",
        boxShadow: "0 4px 6px rgba(0,0,0,0.1)"
      }}>
        <h3 style={{ marginBottom: "20px", color: "#333" }}>Recent Attendance Records</h3>

        {recentAttendance.length > 0 ? (
          <div style={{ display: "grid", gap: "12px" }}>
            {recentAttendance.map((record) => (
              <div key={record.attendanceId} style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "12px",
                background: "#f8f9fa",
                borderRadius: "6px",
                border: `1px solid ${getStatusColor(record.status)}20`
              }}>
                <div>
                  <div style={{
                    fontWeight: "600",
                    color: "#333",
                    fontSize: "14px"
                  }}>
                    {record.subject}
                  </div>
                  <div style={{
                    color: "#666",
                    fontSize: "12px"
                  }}>
                    {new Date(record.date).toLocaleDateString()} | {record.startTime}
                    {record.checkInTime && ` | Check-in: ${record.checkInTime}`}
                  </div>
                </div>
                <div style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px"
                }}>
                  <span style={{ fontSize: "16px" }}>
                    {getStatusIcon(record.status)}
                  </span>
                  <span style={{
                    background: getStatusColor(record.status),
                    color: "white",
                    padding: "4px 10px",
                    borderRadius: "15px",
                    fontSize: "11px",
                    fontWeight: "600"
                  }}>
                    {record.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div style={{
            textAlign: "center",
            padding: "40px",
            color: "#666"
          }}>
            <p>No attendance records available yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}
