const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  topic: {
    type: String,
    required: true
  },
  difficulty: {
    type: String,
    enum: ["Easy", "Medium", "Hard"],
    default: "Easy"
  },
  status: {
    type: String,
    enum: ["Pending", "Solved", "Need Revision"],
    default: "Pending"
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Question', questionSchema);

