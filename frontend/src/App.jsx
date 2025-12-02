import { useState, useEffect } from 'react';
import api from './api';
import StatsBar from './components/StatsBar';
import FilterBar from './components/FilterBar';
import QuestionForm from './components/QuestionForm';
import QuestionList from './components/QuestionList';

function App() {
  const [questions, setQuestions] = useState([]);
  const [filters, setFilters] = useState({ topic: '', status: '' });

  const fetchQuestions = async () => {
    try {
      const params = {};
      if (filters.topic) params.topic = filters.topic;
      if (filters.status) params.status = filters.status;
      
      const response = await api.get('/questions', { params });
      setQuestions(response.data);
    } catch (error) {
      console.error('Error fetching questions:', error);
    }
  };

  useEffect(() => {
    fetchQuestions();
  }, [filters]);

  const handleAddQuestion = async (formData) => {
    try {
      await api.post('/questions', formData);
      fetchQuestions();
    } catch (error) {
      console.error('Error adding question:', error);
      alert('Error adding question: ' + (error.response?.data?.message || error.message));
    }
  };

  return (
    <div>
      <h1>Interview Prep Tracker</h1>
      <StatsBar questions={questions} />
      <FilterBar filters={filters} setFilters={setFilters} />
      <QuestionForm onAdd={handleAddQuestion} />
      <QuestionList questions={questions} onUpdate={fetchQuestions} />
    </div>
  );
}

export default App;





