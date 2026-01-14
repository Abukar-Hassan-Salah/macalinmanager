import { useState } from "react";

export default function Reports({ teacher }) {
  const [reportType, setReportType] = useState("daily");

  const generateDailyReport = () => {
    const today = new Date().toLocaleDateString();
    const todayClasses = teacher.timetable.classes.filter(c => {
      // In a real app, you'd check against actual date. Here, we'll simulate.
      return true; // Assume classes are for today
    });

    return {
      date: today,
      totalClasses: todayClasses.length,
      theoryClasses: todayClasses.filter(c => c.type === "Theory").length,
      labClasses: todayClasses.filter(c => c.type === "Lab").length,
      subjects: [...new Set(todayClasses.map(c => c.subject))],
      totalHours: todayClasses.reduce((total, c) => {
        const start = new Date(`2000-01-01T${c.start}`);
        const end = new Date(`2000-01-01T${c.end}`);
        return total + (end - start) / (1000 * 60 * 60);
      }, 0)
    };
  };

  const generateWeeklyReport = () => {
    const weekStart = new Date();
    weekStart.setDate(weekStart.getDate() - weekStart.getDay() + 1); // Monday
    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekStart.getDate() + 4); // Friday

    const weekClasses = teacher.timetable.classes; // Assume all classes are for this week

    return {
      week: `${weekStart.toLocaleDateString()} - ${weekEnd.toLocaleDateString()}`,
      totalClasses: weekClasses.length,
      theoryClasses: weekClasses.filter(c => c.type === "Theory").length,
      labClasses: weekClasses.filter(c => c.type === "Lab").length,
      subjects: [...new Set(weekClasses.map(c => c.subject))],
      totalHours: weekClasses.reduce((total, c) => {
        const start = new Date(`2000-01-01T${c.start}`);
        const end = new Date(`2000-01-01T${c.end}`);
        return total + (end - start) / (1000 * 60 * 60);
      }, 0),
      averageDailyClasses: (weekClasses.length / 5).toFixed(1)
    };
  };

  const generateMonthlyReport = () => {
    const month = new Date().toLocaleString('default', { month: 'long', year: 'numeric' });
    const monthClasses = teacher.timetable.classes; // Assume all classes are for this month

    return {
      month,
      totalClasses: monthClasses.length,
      theoryClasses: monthClasses.filter(c => c.type === "Theory").length,
      labClasses: monthClasses.filter(c => c.type === "Lab").length,
      subjects: [...new Set(monthClasses.map(c => c.subject))],
      totalHours: monthClasses.reduce((total, c) => {
        const start = new Date(`2000-01-01T${c.start}`);
        const end = new Date(`2000-01-01T${c.end}`);
        return total + (end - start) / (1000 * 60 * 60);
      }, 0),
      averageWeeklyClasses: (monthClasses.length / 4).toFixed(1),
      evaluationSummary: teacher.evaluations.length > 0 ? {
        averageTeachingPerformance: (teacher.evaluations.reduce((sum, e) => sum + e.teachingPerformance, 0) / teacher.evaluations.length).toFixed(1),
        averageKnowledge: (teacher.evaluations.reduce((sum, e) => sum + e.knowledge, 0) / teacher.evaluations.length).toFixed(1),
        averageEthics: (teacher.evaluations.reduce((sum, e) => sum + e.ethics, 0) / teacher.evaluations.length).toFixed(1)
      } : null
    };
  };

  const renderReport = () => {
    let report;
    switch (reportType) {
      case "daily":
        report = generateDailyReport();
        return (
          <div>
            <h3>Daily Report - {report.date}</h3>
            <p><strong>Total Classes:</strong> {report.totalClasses}</p>
            <p><strong>Theory Classes:</strong> {report.theoryClasses}</p>
            <p><strong>Lab Classes:</strong> {report.labClasses}</p>
            <p><strong>Subjects:</strong> {report.subjects.join(", ")}</p>
            <p><strong>Total Teaching Hours:</strong> {report.totalHours.toFixed(1)} hours</p>
          </div>
        );
      case "weekly":
        report = generateWeeklyReport();
        return (
          <div>
            <h3>Weekly Report - {report.week}</h3>
            <p><strong>Total Classes:</strong> {report.totalClasses}</p>
            <p><strong>Theory Classes:</strong> {report.theoryClasses}</p>
            <p><strong>Lab Classes:</strong> {report.labClasses}</p>
            <p><strong>Subjects:</strong> {report.subjects.join(", ")}</p>
            <p><strong>Total Teaching Hours:</strong> {report.totalHours.toFixed(1)} hours</p>
            <p><strong>Average Daily Classes:</strong> {report.averageDailyClasses}</p>
          </div>
        );
      case "monthly":
        report = generateMonthlyReport();
        return (
          <div>
            <h3>Monthly Report - {report.month}</h3>
            <p><strong>Total Classes:</strong> {report.totalClasses}</p>
            <p><strong>Theory Classes:</strong> {report.theoryClasses}</p>
            <p><strong>Lab Classes:</strong> {report.labClasses}</p>
            <p><strong>Subjects:</strong> {report.subjects.join(", ")}</p>
            <p><strong>Total Teaching Hours:</strong> {report.totalHours.toFixed(1)} hours</p>
            <p><strong>Average Weekly Classes:</strong> {report.averageWeeklyClasses}</p>
            {report.evaluationSummary && (
              <div style={{ marginTop: "20px" }}>
                <h4>Evaluation Summary</h4>
                <p><strong>Average Teaching Performance:</strong> {report.evaluationSummary.averageTeachingPerformance}/5</p>
                <p><strong>Average Knowledge:</strong> {report.evaluationSummary.averageKnowledge}/5</p>
                <p><strong>Average Ethics:</strong> {report.evaluationSummary.averageEthics}/5</p>
              </div>
            )}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div>
      <h2>Reports</h2>

      <div style={{ marginBottom: "20px" }}>
        <button
          onClick={() => setReportType("daily")}
          style={{
            padding: "10px 20px",
            marginRight: "10px",
            backgroundColor: reportType === "daily" ? "#007bff" : "#f8f9fa",
            color: reportType === "daily" ? "white" : "black",
            border: "1px solid #dee2e6",
            borderRadius: "5px",
            cursor: "pointer"
          }}
        >
          Daily Report
        </button>
        <button
          onClick={() => setReportType("weekly")}
          style={{
            padding: "10px 20px",
            marginRight: "10px",
            backgroundColor: reportType === "weekly" ? "#007bff" : "#f8f9fa",
            color: reportType === "weekly" ? "white" : "black",
            border: "1px solid #dee2e6",
            borderRadius: "5px",
            cursor: "pointer"
          }}
        >
          Weekly Report
        </button>
        <button
          onClick={() => setReportType("monthly")}
          style={{
            padding: "10px 20px",
            backgroundColor: reportType === "monthly" ? "#007bff" : "#f8f9fa",
            color: reportType === "monthly" ? "white" : "black",
            border: "1px solid #dee2e6",
            borderRadius: "5px",
            cursor: "pointer"
          }}
        >
          Monthly Report
        </button>
      </div>

      <div style={{ border: "1px solid #dee2e6", padding: "20px", borderRadius: "5px" }}>
        {renderReport()}
      </div>
    </div>
  );
}
