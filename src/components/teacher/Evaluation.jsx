import React from 'react';

function Evaluation({ teacher }) {
  const getRatingLabel = (score) => {
    if (score >= 4.5) return 'Excellent';
    if (score >= 3.5) return 'Very Good';
    if (score >= 2.5) return 'Good';
    if (score >= 1.5) return 'Fair';
    return 'Poor';
  };

  const getRatingColor = (score) => {
    if (score >= 4.5) return '#28a745';
    if (score >= 3.5) return '#17a2b8';
    if (score >= 2.5) return '#ffc107';
    if (score >= 1.5) return '#fd7e14';
    return '#dc3545';
  };

  return (
    <div>
      <h2>Lecturer Evaluations</h2>
      <p>Evaluation details for {teacher.name}</p>

      {teacher.evaluations && teacher.evaluations.length > 0 ? (
        <div style={{ marginTop: '20px' }}>
          <table style={{
            width: '100%',
            borderCollapse: 'collapse',
            backgroundColor: 'white',
            borderRadius: '8px',
            overflow: 'hidden',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}>
            <thead>
              <tr style={{ backgroundColor: '#f8f9fa' }}>
                <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #dee2e6', fontWeight: '600' }}>Date</th>
                <th style={{ padding: '12px', textAlign: 'center', borderBottom: '2px solid #dee2e6', fontWeight: '600' }}>Teaching Performance</th>
                <th style={{ padding: '12px', textAlign: 'center', borderBottom: '2px solid #dee2e6', fontWeight: '600' }}>Knowledge</th>
                <th style={{ padding: '12px', textAlign: 'center', borderBottom: '2px solid #dee2e6', fontWeight: '600' }}>Ethics</th>
                <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #dee2e6', fontWeight: '600' }}>Comments</th>
              </tr>
            </thead>
            <tbody>
              {teacher.evaluations.map((evaluation) => (
                <tr key={evaluation.id} style={{ borderBottom: '1px solid #dee2e6' }}>
                  <td style={{ padding: '12px', fontWeight: '500' }}>
                    {new Date(evaluation.date).toLocaleDateString()}
                  </td>
                  <td style={{ padding: '12px', textAlign: 'center' }}>
                    <div style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      backgroundColor: `${getRatingColor(evaluation.teachingPerformance)}20`,
                      color: getRatingColor(evaluation.teachingPerformance),
                      padding: '4px 8px',
                      borderRadius: '4px',
                      fontWeight: '500'
                    }}>
                      <span>{evaluation.teachingPerformance}/5</span>
                      <span style={{ fontSize: '0.8em' }}>({getRatingLabel(evaluation.teachingPerformance)})</span>
                    </div>
                  </td>
                  <td style={{ padding: '12px', textAlign: 'center' }}>
                    <div style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      backgroundColor: `${getRatingColor(evaluation.knowledge)}20`,
                      color: getRatingColor(evaluation.knowledge),
                      padding: '4px 8px',
                      borderRadius: '4px',
                      fontWeight: '500'
                    }}>
                      <span>{evaluation.knowledge}/5</span>
                      <span style={{ fontSize: '0.8em' }}>({getRatingLabel(evaluation.knowledge)})</span>
                    </div>
                  </td>
                  <td style={{ padding: '12px', textAlign: 'center' }}>
                    <div style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      backgroundColor: `${getRatingColor(evaluation.ethics)}20`,
                      color: getRatingColor(evaluation.ethics),
                      padding: '4px 8px',
                      borderRadius: '4px',
                      fontWeight: '500'
                    }}>
                      <span>{evaluation.ethics}/5</span>
                      <span style={{ fontSize: '0.8em' }}>({getRatingLabel(evaluation.ethics)})</span>
                    </div>
                  </td>
                  <td style={{ padding: '12px', fontStyle: 'italic', color: '#666' }}>
                    {evaluation.comments}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Summary Statistics */}
          <div style={{
            marginTop: '30px',
            padding: '20px',
            backgroundColor: '#f8f9fa',
            borderRadius: '8px',
            border: '1px solid #dee2e6'
          }}>
            <h3 style={{ marginTop: '0', marginBottom: '15px', color: '#333' }}>Evaluation Summary</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2em', fontWeight: 'bold', color: '#28a745' }}>
                  {(teacher.evaluations.reduce((sum, e) => sum + e.teachingPerformance, 0) / teacher.evaluations.length).toFixed(1)}
                </div>
                <div style={{ color: '#666', fontSize: '0.9em' }}>Avg Teaching Performance</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2em', fontWeight: 'bold', color: '#17a2b8' }}>
                  {(teacher.evaluations.reduce((sum, e) => sum + e.knowledge, 0) / teacher.evaluations.length).toFixed(1)}
                </div>
                <div style={{ color: '#666', fontSize: '0.9em' }}>Avg Knowledge</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2em', fontWeight: 'bold', color: '#6f42c1' }}>
                  {(teacher.evaluations.reduce((sum, e) => sum + e.ethics, 0) / teacher.evaluations.length).toFixed(1)}
                </div>
                <div style={{ color: '#666', fontSize: '0.9em' }}>Avg Ethics</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2em', fontWeight: 'bold', color: '#fd7e14' }}>
                  {teacher.evaluations.length}
                </div>
                <div style={{ color: '#666', fontSize: '0.9em' }}>Total Evaluations</div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div style={{
          textAlign: 'center',
          padding: '40px',
          backgroundColor: '#f8f9fa',
          borderRadius: '8px',
          border: '2px dashed #dee2e6',
          marginTop: '20px'
        }}>
          <h3 style={{ color: '#666', marginBottom: '10px' }}>No Evaluations Available</h3>
          <p style={{ color: '#999' }}>There are currently no evaluations for this lecturer.</p>
        </div>
      )}
    </div>
  );
}

export default Evaluation;
