// Mock data for JustLecturer Manager
export const teachers = [
  {
    id: 1,
    username: "admin",
    password: "123",
    name: "Abukar Hassan Salah",
    userId: "J1208",
    isNew: false, // experienced
    semestersTaught: 8,
    subjectsTaught: ["Programming", "Database", "Web Development"],
    frequentSubjects: ["Programming"],
    strongExpertise: ["Programming", "Web Development"],
    timetable: {
      semester: "Semister 2025-2026",
      classes: [
        { day: "Saturday", classCode: "CA253", subject: "Python Programming", start: "10:15 AM", end: "11:15 AM", type: "Theory" },
        { day: "Saturday", classCode: "CA253", subject: "Python Programming", start: "11:15 AM", end: "12:15 PM", type: "Theory" },
        { day: "Sunday", classCode: "CA253", subject: "Python Programming", start: "07:45 AM", end: "08:45 AM", type: "Lab" },
        { day: "Sunday", classCode: "CA253", subject: "Python Programming", start: "08:45 AM", end: "09:45 AM", type: "Lab" },
        { day: "Monday", classCode: "CA251", subject: "Python Programming", start: "08:45 AM", end: "09:45 AM", type: "Theory" },
        { day: "Tuesday", classCode: "CA253", subject: "Python Programming", start: "08:45 AM", end: "09:45 AM", type: "Theory" },
        { day: "Tuesday", classCode: "CA251", subject: "Python Programming", start: "10:15 AM", end: "11:15 AM", type: "Theory" },
        { day: "Tuesday", classCode: "CA251", subject: "Python Programming", start: "11:15 AM", end: "12:15 PM", type: "Theory" },
        { day: "Wednesday", classCode: "CA251", subject: "Python Programming", start: "10:15 AM", end: "11:15 AM", type: "Lab" },
        { day: "Wednesday", classCode: "CA251", subject: "Python Programming", start: "11:15 AM", end: "12:15 PM", type: "Lab" }
      ]
    },
    evaluations: [
      {
        id: 1,
        date: "2023-10-01",
        teachingPerformance: 4.5,
        knowledge: 4.8,
        ethics: 4.7,
        comments: "Excellent teaching skills"
      }
    ],
    documents: [], // will store file names/URLs
    attendance: [
      {
        attendanceId: "ATT001",
        teacherId: "J1208",
        date: "2024-01-15",
        subject: "Python Programming",
        startTime: "10:15 AM",
        checkInTime: "10:10 AM",
        status: "Present"
      },
      {
        attendanceId: "ATT002",
        teacherId: "J1208",
        date: "2024-01-15",
        subject: "Python Programming",
        startTime: "11:15 AM",
        checkInTime: "11:25 AM",
        status: "Late"
      },
      {
        attendanceId: "ATT003",
        teacherId: "J1208",
        date: "2024-01-16",
        subject: "Python Programming",
        startTime: "07:45 AM",
        checkInTime: null,
        status: "Absent"
      },
      {
        attendanceId: "ATT004",
        teacherId: "J1208",
        date: "2024-01-16",
        subject: "Python Programming",
        startTime: "08:45 AM",
        checkInTime: "08:50 AM",
        status: "Present"
      },
      {
        attendanceId: "ATT005",
        teacherId: "J1208",
        date: "2024-01-17",
        subject: "Python Programming",
        startTime: "08:45 AM",
        checkInTime: "08:40 AM",
        status: "Present"
      }
    ],
    reports: {
      daily: "Generated daily report",
      weekly: "Generated weekly report",
      monthly: "Generated monthly report"
    }
  },
  {
    id: 2,
    username: "jane_smith",
    password: "password123",
    name: "Jane Smith",
    isNew: true, // new teacher
    semestersTaught: 2,
    subjectsTaught: ["Mathematics", "Statistics"],
    frequentSubjects: ["Mathematics"],
    strongExpertise: ["Statistics"],
    timetable: {
      semester: "Fall 2023",
      classes: [
        { day: "Monday", type: "Theory", start: "09:00", end: "11:00", subject: "Mathematics" },
        { day: "Wednesday", type: "Lab", start: "13:00", end: "15:00", subject: "Statistics" },
        { day: "Friday", type: "Theory", start: "10:00", end: "12:00", subject: "Mathematics" }
      ]
    },
    evaluations: [],
    documents: [],
    reports: {
      daily: "Generated daily report",
      weekly: "Generated weekly report",
      monthly: "Generated monthly report"
    }
  }
];

// Helper functions for data management
export const getTeachers = () => {
  const stored = loadFromLocalStorage('teachers');
  if (stored) {
    return stored;
  } else {
    // Initialize localStorage with default data
    saveToLocalStorage('teachers', teachers);
    return teachers;
  }
};

export const getTeacherByUsername = (username) => {
  const allTeachers = getTeachers();
  return allTeachers.find(teacher => teacher.username === username);
};

export const validateLogin = (username, password) => {
  console.log("Validating login for:", username, password);
  const teacher = getTeacherByUsername(username);
  console.log("Found teacher:", teacher);
  if (teacher) {
    console.log("Teacher password:", teacher.password, "Input password:", password);
    console.log("Password match:", teacher.password === password);
  }
  return teacher && teacher.password === password ? teacher : null;
};

export const saveToLocalStorage = (key, data) => {
  localStorage.setItem(key, JSON.stringify(data));
};

export const loadFromLocalStorage = (key) => {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : null;
};

// Always initialize/update localStorage with current data
saveToLocalStorage('teachers', teachers);
