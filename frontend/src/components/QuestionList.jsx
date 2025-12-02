import api from '../api';

function QuestionList({ questions, onUpdate }) {
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this question?')) {
      try {
        await api.delete(`/questions/${id}`);
        onUpdate();
      } catch (error) {
        console.error('Error deleting question:', error);
        alert('Error deleting question');
      }
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      await api.put(`/questions/${id}`, { status: newStatus });
      onUpdate();
    } catch (error) {
      console.error('Error updating question:', error);
      alert('Error updating question');
    }
  };

  if (questions.length === 0) {
    return (
      <div style={{ padding: '20px', backgroundColor: 'white', borderRadius: '8px', textAlign: 'center', color: '#666' }}>
        No questions found. Add your first question above!
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', overflow: 'hidden' }}>
      <h2 style={{ padding: '20px', margin: 0, borderBottom: '1px solid #eee' }}>Questions List</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ backgroundColor: '#f8f9fa', borderBottom: '2px solid #dee2e6' }}>
            <th style={{ padding: '12px', textAlign: 'left', fontWeight: '600' }}>Title</th>
            <th style={{ padding: '12px', textAlign: 'left', fontWeight: '600' }}>Topic</th>
            <th style={{ padding: '12px', textAlign: 'left', fontWeight: '600' }}>Difficulty</th>
            <th style={{ padding: '12px', textAlign: 'left', fontWeight: '600' }}>Status</th>
            <th style={{ padding: '12px', textAlign: 'left', fontWeight: '600' }}>Created At</th>
            <th style={{ padding: '12px', textAlign: 'left', fontWeight: '600' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {questions.map((question) => (
            <tr key={question._id} style={{ borderBottom: '1px solid #eee' }}>
              <td style={{ padding: '12px' }}>{question.title}</td>
              <td style={{ padding: '12px' }}>{question.topic}</td>
              <td style={{ padding: '12px' }}>
                <span
                  style={{
                    padding: '4px 8px',
                    borderRadius: '4px',
                    fontSize: '12px',
                    fontWeight: '500',
                    backgroundColor:
                      question.difficulty === 'Easy'
                        ? '#d4edda'
                        : question.difficulty === 'Medium'
                        ? '#fff3cd'
                        : '#f8d7da',
                    color:
                      question.difficulty === 'Easy'
                        ? '#155724'
                        : question.difficulty === 'Medium'
                        ? '#856404'
                        : '#721c24'
                  }}
                >
                  {question.difficulty}
                </span>
              </td>
              <td style={{ padding: '12px' }}>
                <select
                  value={question.status}
                  onChange={(e) => handleStatusChange(question._id, e.target.value)}
                  style={{
                    padding: '4px 8px',
                    border: '1px solid #ddd',
                    borderRadius: '4px',
                    cursor: 'pointer'
                  }}
                >
                  <option value="Pending">Pending</option>
                  <option value="Solved">Solved</option>
                  <option value="Need Revision">Need Revision</option>
                </select>
              </td>
              <td style={{ padding: '12px', color: '#666', fontSize: '14px' }}>
                {new Date(question.createdAt).toLocaleDateString()}
              </td>
              <td style={{ padding: '12px' }}>
                <button
                  onClick={() => handleDelete(question._id)}
                  style={{
                    padding: '6px 12px',
                    backgroundColor: '#dc3545',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '14px'
                  }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default QuestionList;





