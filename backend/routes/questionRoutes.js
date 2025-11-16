const express = require('express');
const router = express.Router();
const Question = require('../models/Question');

router.post('/api/questions', async (req, res) => {
  try {
    const question = new Question(req.body);
    const savedQuestion = await question.save();
    res.status(201).json(savedQuestion);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.get('/api/questions', async (req, res) => {
  try {
    const { topic, status } = req.query;
    const filter = {};
    
    if (topic) {
      filter.topic = topic;
    }
    
    if (status) {
      filter.status = status;
    }
    
    const questions = await Question.find(filter).sort({ createdAt: -1 });
    res.json(questions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.put('/api/questions/:id', async (req, res) => {
  try {
    const question = await Question.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!question) {
      return res.status(404).json({ message: 'Question not found' });
    }
    
    res.json(question);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.delete('/api/questions/:id', async (req, res) => {
  try {
    const question = await Question.findByIdAndDelete(req.params.id);
    
    if (!question) {
      return res.status(404).json({ message: 'Question not found' });
    }
    
    res.json({ message: 'Question deleted successfully', question });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

