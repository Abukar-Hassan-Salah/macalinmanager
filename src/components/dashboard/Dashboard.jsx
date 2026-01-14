import { useState } from "react";
import TeacherProfile from "../teacher/TeacherProfile";
import Timetable from "../timetable/Timetable";
import Attendance from "../attendance/Attendance";
import Evaluation from "../teacher/Evaluation";
import Documents from "../documents/Documents";
import Reports from "../reports/Reports";

export default function Dashboard({ teacher, onLogout }) {
  const [activeSection, setActiveSection] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: "🏠" },
    { id: "classes", label: "Classes", icon: "📚", badge: 2 },
    { id: "attendance", label: "Teacher's Attendance", icon: "📖", badge: 2 },
    { id: "timetable", label: "Timetable Periods", icon: "📊" },
    { id: "evaluation", label: "Evaluation", icon: "📈" },
    { id: "profile", label: "Lecturer Profile", icon: "👤" }
  ];

  const courses = [
    {
      id: 1,
      name: "Python Programming",
      code: "CA251",
      days: ["Monday", "Tuesday", "Wednesday"],
      color: "#4CAF50"
    },
    {
      id: 2,
      name: "Python Programming",
      code: "CA253",
      days: ["Saturday", "Sunday", "Tuesday"],
      color: "#2196F3"
    }
  ];

  const renderMainContent = () => {
    switch (activeSection) {
      case "dashboard":
        return (
          <div>
            <h2 style={{ marginBottom: "30px", color: "#333" }}>My Courses</h2>
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "20px"
            }}>
              {courses.map(course => (
                <div key={course.id} style={{
                  background: "white",
                  borderRadius: "12px",
                  padding: "24px",
                  boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
                  border: `2px solid ${course.color}`,
                  transition: "transform 0.2s ease, box-shadow 0.2s ease"
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.boxShadow = "0 8px 25px rgba(0,0,0,0.15)";
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 4px 6px rgba(0,0,0,0.1)";
                }}
                >
                  <div style={{
                    width: "50px",
                    height: "50px",
                    borderRadius: "50%",
                    background: course.color,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "white",
                    fontSize: "24px",
                    marginBottom: "16px"
                  }}>
                    📚
                  </div>
                  <h3 style={{
                    margin: "0 0 8px 0",
                    color: "#333",
                    fontSize: "20px",
                    fontWeight: "600"
                  }}>
                    {course.name}
                  </h3>
                  <p style={{
                    margin: "0 0 16px 0",
                    color: "#666",
                    fontSize: "16px",
                    fontWeight: "500"
                  }}>
                    Course Code: {course.code}
                  </p>
                  <div style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "8px"
                  }}>
                    {course.days.map(day => (
                      <span key={day} style={{
                        background: `${course.color}20`,
                        color: course.color,
                        padding: "4px 12px",
                        borderRadius: "20px",
                        fontSize: "12px",
                        fontWeight: "500"
                      }}>
                        {day}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case "classes":
        const groupedClasses = teacher.timetable.classes.reduce((acc, cls) => {
          if (!acc[cls.classCode]) {
            acc[cls.classCode] = {
              code: cls.classCode,
              subject: cls.subject,
              periods: []
            };
          }
          acc[cls.classCode].periods.push(cls);
          return acc;
        }, {});

        return (
          <div>
            <h2 style={{ marginBottom: "30px", color: "#333" }}>Active Classes</h2>
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))",
              gap: "20px"
            }}>
              {Object.values(groupedClasses).map((classGroup, index) => {
                const course = courses.find(c => c.code === classGroup.code);
                const color = course ? course.color : "#4CAF50";
                return (
                  <div key={classGroup.code} style={{
                    background: "white",
                    borderRadius: "12px",
                    padding: "24px",
                    boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
                    border: `2px solid ${color}`,
                    transition: "transform 0.2s ease, box-shadow 0.2s ease"
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.transform = "translateY(-4px)";
                    e.currentTarget.style.boxShadow = "0 8px 25px rgba(0,0,0,0.15)";
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "0 4px 6px rgba(0,0,0,0.1)";
                  }}
                  >
                    <div style={{
                      width: "60px",
                      height: "60px",
                      borderRadius: "50%",
                      background: color,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "white",
                      fontSize: "28px",
                      marginBottom: "16px"
                    }}>
                      📚
                    </div>
                    <h3 style={{
                      margin: "0 0 8px 0",
                      color: "#333",
                      fontSize: "22px",
                      fontWeight: "600"
                    }}>
                      {classGroup.code}
                    </h3>
                    <p style={{
                      margin: "0 0 16px 0",
                      color: "#666",
                      fontSize: "18px",
                      fontWeight: "500"
                    }}>
                      {classGroup.subject}
                    </p>
                    <div style={{
                      marginBottom: "16px"
                    }}>
                      <strong style={{ color: "#333" }}>Class Periods:</strong>
                    </div>
                    <div style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "8px"
                    }}>
                      {classGroup.periods.map((period, i) => (
                        <div key={i} style={{
                          background: `${color}10`,
                          border: `1px solid ${color}30`,
                          borderRadius: "8px",
                          padding: "12px",
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center"
                        }}>
                          <div>
                            <span style={{
                              fontWeight: "600",
                              color: "#333",
                              marginRight: "12px"
                            }}>
                              {period.day}
                            </span>
                            <span style={{
                              color: "#666",
                              fontSize: "14px"
                            }}>
                              {period.start} - {period.end}
                            </span>
                          </div>
                          <span style={{
                            background: color,
                            color: "white",
                            padding: "4px 12px",
                            borderRadius: "12px",
                            fontSize: "12px",
                            fontWeight: "500"
                          }}>
                            {period.type}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      case "attendance":
        return <Attendance teacher={teacher} />;
      case "profile":
        return <TeacherProfile teacher={teacher} />;
      case "timetable":
        return <Timetable teacher={teacher} />;
      case "evaluation":
        return <Evaluation teacher={teacher} />;
      case "documents":
        return <Documents teacher={teacher} />;
      case "reports":
        return <Reports teacher={teacher} />;
      default:
        return (
          <div style={{ textAlign: "center", padding: "50px" }}>
            <h3>Section: {activeSection}</h3>
            <p>This section is under development.</p>
          </div>
        );
    }
  };

  return (
    <div style={{
      fontFamily: "'Inter', 'Roboto', sans-serif",
      minHeight: "100vh",
      background: "#f8f9fa",
      display: "flex"
    }}>
      {/* Sidebar */}
      <div style={{
        width: sidebarOpen ? "280px" : "70px",
        background: "linear-gradient(180deg, #2c3e50 0%, #34495e 100%)",
        color: "white",
        transition: "width 0.3s ease",
        position: "fixed",
        height: "100vh",
        left: 0,
        top: 0,
        zIndex: 1000,
        overflow: "hidden"
      }}>
        {/* Logo */}
        <div style={{
          padding: "20px",
          borderBottom: "1px solid rgba(255,255,255,0.1)",
          textAlign: sidebarOpen ? "left" : "center"
        }}>
          <h2 style={{
            margin: 0,
            fontSize: sidebarOpen ? "24px" : "18px",
            fontWeight: "700",
            color: "#00C091"
          }}>
            {sidebarOpen ? "LECTURER" : "L"}
          </h2>
        </div>

        {/* User Profile */}
        {sidebarOpen && (
          <div style={{
            padding: "20px",
            borderBottom: "1px solid rgba(255,255,255,0.1)",
            textAlign: "center"
          }}>
            <div style={{
              width: "60px",
              height: "60px",
              borderRadius: "50%",
              background: "#00C091",
              margin: "0 auto 10px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "24px"
            }}>
              👤
            </div>
            <h4 style={{ margin: "0 0 5px 0", fontSize: "16px", fontWeight: "600" }}>
              {teacher.name}
            </h4>
            <p style={{ margin: 0, fontSize: "12px", opacity: 0.8 }}>
              User ID: {teacher.userId}
            </p>
          </div>
        )}

        {/* Menu Items */}
        <nav style={{ padding: "20px 0" }}>
          {menuItems.map(item => (
            <div
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              style={{
                display: "flex",
                alignItems: "center",
                padding: "12px 20px",
                cursor: "pointer",
                background: activeSection === item.id ? "rgba(0,192,145,0.2)" : "transparent",
                borderLeft: activeSection === item.id ? "4px solid #00C091" : "4px solid transparent",
                transition: "all 0.2s ease",
                position: "relative"
              }}
              onMouseOver={(e) => {
                if (activeSection !== item.id) {
                  e.currentTarget.style.background = "rgba(255,255,255,0.1)";
                }
              }}
              onMouseOut={(e) => {
                if (activeSection !== item.id) {
                  e.currentTarget.style.background = "transparent";
                }
              }}
            >
              <span style={{
                fontSize: "18px",
                marginRight: sidebarOpen ? "15px" : "0",
                minWidth: sidebarOpen ? "auto" : "30px",
                textAlign: "center"
              }}>
                {item.icon}
              </span>
              {sidebarOpen && (
                <>
                  <span style={{
                    flex: 1,
                    fontSize: "14px",
                    fontWeight: "500"
                  }}>
                    {item.label}
                  </span>
                  {item.badge && (
                    <span style={{
                      background: "#e74c3c",
                      color: "white",
                      borderRadius: "10px",
                      padding: "2px 8px",
                      fontSize: "11px",
                      fontWeight: "600",
                      minWidth: "20px",
                      textAlign: "center"
                    }}>
                      {item.badge}
                    </span>
                  )}
                </>
              )}
            </div>
          ))}
        </nav>

        {/* Logout Button */}
        {sidebarOpen && (
          <div style={{
            position: "absolute",
            bottom: "20px",
            left: "20px",
            right: "20px"
          }}>
            <button
              onClick={onLogout}
              style={{
                width: "100%",
                padding: "12px",
                background: "#e74c3c",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                fontSize: "14px",
                fontWeight: "600",
                transition: "background 0.2s ease"
              }}
              onMouseOver={(e) => e.currentTarget.style.background = "#c0392b"}
              onMouseOut={(e) => e.currentTarget.style.background = "#e74c3c"}
            >
              Logout
            </button>
          </div>
        )}
      </div>

      {/* Main Content */}
      <div style={{
        flex: 1,
        marginLeft: sidebarOpen ? "280px" : "70px",
        transition: "margin-left 0.3s ease"
      }}>
        {/* Top Bar */}
        <div style={{
          background: "white",
          padding: "15px 30px",
          borderBottom: "1px solid #e1e5e9",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
        }}>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            style={{
              background: "none",
              border: "none",
              fontSize: "20px",
              cursor: "pointer",
              padding: "8px",
              borderRadius: "4px",
              transition: "background 0.2s ease"
            }}
            onMouseOver={(e) => e.currentTarget.style.background = "#f8f9fa"}
            onMouseOut={(e) => e.currentTarget.style.background = "none"}
          >
            ☰
          </button>

          <div style={{
            width: "40px",
            height: "40px",
            borderRadius: "50%",
            background: "#00C091",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer"
          }}>
            👤
          </div>
        </div>

        {/* Content Area */}
        <div style={{
          padding: "30px",
          minHeight: "calc(100vh - 80px)"
        }}>
          {renderMainContent()}
        </div>
      </div>
    </div>
  );
}
