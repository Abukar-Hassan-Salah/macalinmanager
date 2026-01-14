import { useState } from "react";

export default function Attendance({ teacher }) {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [viewMode, setViewMode] = useState("daily"); // "daily" or "summary"

  // Get attendance records for the selected date
  const getAttendanceForDate = (date) => {
    return teacher.attendance.filter(record => record.date === date);
  };

  // Calculate attendance summary
  const getAttendanceSummary = () => {
    const total = teacher.attendance.length;
    const present = teacher.attendance.filter(record => record.status === "Present").length;
    const late = teacher.attendance.filter(record => record.status === "Late").length;
    const absent = teacher.attendance.filter(record => record.status === "Absent").length;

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

  const dailyAttendance = getAttendanceForDate(selectedDate);
  const summary = getAttendanceSummary();

  return (
    <div>
      <h2 style={{ marginBottom: "30px", color: "#333" }}>Teacher's Attendance</h2>

      {/* View Toggle */}
      <div style={{
        marginBottom: "30px",
        display: "flex",
        gap: "10px"
      }}>
        <button
          onClick={() => setViewMode("daily")}
          style={{
            padding: "10px 20px",
            background: viewMode === "daily" ? "#00C091" : "#f8f9fa",
            color: viewMode === "daily" ? "white" : "#333",
            border: "1px solid #ddd",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "500"
          }}
        >
          Daily View
        </button>
        <button
          onClick={() => setViewMode("summary")}
          style={{
            padding: "10px 20px",
            background: viewMode === "summary" ? "#00C091" : "#f8f9fa",
            color: viewMode === "summary" ? "white" : "#333",
            border: "1px solid #ddd",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "500"
          }}
        >
          Summary View
        </button>
      </div>

      {viewMode === "daily" ? (
        <div>
          {/* Date Selector */}
          <div style={{
            marginBottom: "30px",
            display: "flex",
            alignItems: "center",
            gap: "15px"
          }}>
            <label style={{
              fontWeight: "600",
              color: "#333",
              fontSize: "16px"
            }}>
              Select Date:
            </label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              style={{
                padding: "8px 12px",
                border: "1px solid #ddd",
                borderRadius: "6px",
                fontSize: "14px"
              }}
            />
          </div>

          {/* Daily Attendance Records */}
          <div style={{
            background: "white",
            borderRadius: "12px",
            padding: "24px",
            boxShadow: "0 4px 6px rgba(0,0,0,0.1)"
          }}>
            <h3 style={{
              marginBottom: "20px",
              color: "#333",
              fontSize: "20px"
            }}>
              Attendance Records for {new Date(selectedDate).toLocaleDateString()}
            </h3>

            {dailyAttendance.length > 0 ? (
              <div style={{
                display: "grid",
                gap: "15px"
              }}>
                {dailyAttendance.map((record) => (
                  <div key={record.attendanceId} style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "16px",
                    background: "#f8f9fa",
                    borderRadius: "8px",
                    border: `1px solid ${getStatusColor(record.status)}20`
                  }}>
                    <div>
                      <div style={{
                        fontWeight: "600",
                        color: "#333",
                        marginBottom: "4px"
                      }}>
                        {record.subject}
                      </div>
                      <div style={{
                        color: "#666",
                        fontSize: "14px"
                      }}>
                        Scheduled: {record.startTime}
                        {record.checkInTime && ` | Check-in: ${record.checkInTime}`}
                      </div>
                    </div>
                    <div style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px"
                    }}>
                      <span style={{
                        fontSize: "18px"
                      }}>
                        {getStatusIcon(record.status)}
                      </span>
                      <span style={{
                        background: getStatusColor(record.status),
                        color: "white",
                        padding: "6px 12px",
                        borderRadius: "20px",
                        fontSize: "12px",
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
                <p>No attendance records found for this date.</p>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div>
          {/* Attendance Summary */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "20px",
            marginBottom: "30px"
          }}>
            <div style={{
              background: "white",
              borderRadius: "12px",
              padding: "24px",
              boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
              textAlign: "center"
            }}>
              <div style={{
                fontSize: "36px",
                fontWeight: "700",
                color: "#333",
                marginBottom: "8px"
              }}>
                {summary.total}
              </div>
              <div style={{
                color: "#666",
                fontSize: "14px"
              }}>
                Total Classes
              </div>
            </div>

            <div style={{
              background: "white",
              borderRadius: "12px",
              padding: "24px",
              boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
              textAlign: "center"
            }}>
              <div style={{
                fontSize: "36px",
                fontWeight: "700",
                color: "#4CAF50",
                marginBottom: "8px"
              }}>
                {summary.present}
              </div>
              <div style={{
                color: "#666",
                fontSize: "14px"
              }}>
                Present
              </div>
            </div>

            <div style={{
              background: "white",
              borderRadius: "12px",
              padding: "24px",
              boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
              textAlign: "center"
            }}>
              <div style={{
                fontSize: "36px",
                fontWeight: "700",
                color: "#FF9800",
                marginBottom: "8px"
              }}>
                {summary.late}
              </div>
              <div style={{
                color: "#666",
                fontSize: "14px"
              }}>
                Late
              </div>
            </div>

            <div style={{
              background: "white",
              borderRadius: "12px",
              padding: "24px",
              boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
              textAlign: "center"
            }}>
              <div style={{
                fontSize: "36px",
                fontWeight: "700",
                color: "#F44336",
                marginBottom: "8px"
              }}>
                {summary.absent}
              </div>
              <div style={{
                color: "#666",
                fontSize: "14px"
              }}>
                Absent
              </div>
            </div>
          </div>

          {/* Attendance Percentage */}
          <div style={{
            background: "white",
            borderRadius: "12px",
            padding: "24px",
            boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
            marginBottom: "30px"
          }}>
            <h3 style={{
              marginBottom: "20px",
              color: "#333",
              fontSize: "20px"
            }}>
              Attendance Rate
            </h3>
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: "20px"
            }}>
              <div style={{
                flex: 1,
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
              <div style={{
                fontSize: "24px",
                fontWeight: "700",
                color: "#333"
              }}>
                {summary.total > 0 ? Math.round(((summary.present + summary.late) / summary.total) * 100) : 0}%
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
            <h3 style={{
              marginBottom: "20px",
              color: "#333",
              fontSize: "20px"
            }}>
              Recent Attendance Records
            </h3>

            <div style={{
              display: "grid",
              gap: "12px"
            }}>
              {teacher.attendance.slice(-10).reverse().map((record) => (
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
                    </div>
                  </div>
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
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
