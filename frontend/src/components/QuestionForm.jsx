import { useState } from 'react';

function QuestionForm({ onAdd }) {
  const [formData, setFormData] = useState({
    title: '',
    topic: '',
    difficulty: 'Easy',
    status: 'Pending'
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.topic) {
      alert('Please fill in title and topic');
      return;
    }
    await onAdd(formData);
    setFormData({
      title: '',
      topic: '',
      difficulty: 'Easy',
      status: 'Pending'
    });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '30px', padding: '20px', backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
      <h2 style={{ marginBottom: '20px' }}>Add New Question</h2>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Title *</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
          />
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Topic *</label>
          <select
            name="topic"
            value={formData.topic}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
          >
            <option value="">Select Topic</option>
            <option value="DSA">DSA</option>
            <option value="OS">OS</option>
            <option value="DBMS">DBMS</option>
            <option value="CN">CN</option>
            <option value="TOC">TOC</option>
          </select>
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Difficulty</label>
          <select
            name="difficulty"
            value={formData.difficulty}
            onChange={handleChange}
            style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
          >
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Status</label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
          >
            <option value="Pending">Pending</option>
            <option value="Solved">Solved</option>
            <option value="Need Revision">Need Revision</option>
          </select>
        </div>
      </div>
      <button
        type="submit"
        style={{
          padding: '10px 20px',
          backgroundColor: '#007bff',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          fontSize: '16px'
        }}
      >
        Add Question
      </button>
    </form>
  );
}

export default QuestionForm;





