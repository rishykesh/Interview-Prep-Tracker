function StatsBar({ questions }) {
  const total = questions.length;
  const solved = questions.filter(q => q.status === 'Solved').length;
  const pending = questions.filter(q => q.status === 'Pending').length;
  const needRevision = questions.filter(q => q.status === 'Need Revision').length;

  return (
    <div style={{ 
      display: 'grid', 
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
      gap: '15px', 
      marginBottom: '30px' 
    }}>
      <div style={{ 
        padding: '20px', 
        backgroundColor: '#007bff', 
        color: 'white', 
        borderRadius: '8px', 
        textAlign: 'center',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        <div style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '5px' }}>{total}</div>
        <div style={{ fontSize: '14px', opacity: 0.9 }}>Total Questions</div>
      </div>
      <div style={{ 
        padding: '20px', 
        backgroundColor: '#28a745', 
        color: 'white', 
        borderRadius: '8px', 
        textAlign: 'center',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        <div style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '5px' }}>{solved}</div>
        <div style={{ fontSize: '14px', opacity: 0.9 }}>Solved</div>
      </div>
      <div style={{ 
        padding: '20px', 
        backgroundColor: '#ffc107', 
        color: '#333', 
        borderRadius: '8px', 
        textAlign: 'center',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        <div style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '5px' }}>{pending}</div>
        <div style={{ fontSize: '14px', opacity: 0.9 }}>Pending</div>
      </div>
      <div style={{ 
        padding: '20px', 
        backgroundColor: '#dc3545', 
        color: 'white', 
        borderRadius: '8px', 
        textAlign: 'center',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        <div style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '5px' }}>{needRevision}</div>
        <div style={{ fontSize: '14px', opacity: 0.9 }}>Need Revision</div>
      </div>
    </div>
  );
}

export default StatsBar;




