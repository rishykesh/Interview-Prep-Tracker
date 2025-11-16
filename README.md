# Interview Prep Tracker

A full-stack MERN (MongoDB, Express.js, React, Node.js) web application designed to help you organize and track your interview preparation progress. Manage your coding interview questions, filter by topics, track your solving status, and monitor your progress with real-time statistics.

## 🚀 Features

- **Add Questions**: Easily add interview questions with details like title, topic, difficulty level, and status
- **Smart Filtering**: Filter questions by topic (DSA, OS, DBMS, CN, TOC) and status (Pending, Solved, Need Revision)
- **Progress Tracking**: Real-time statistics dashboard showing total questions, solved count, pending items, and questions needing revision
- **Status Management**: Update question status directly from the list view
- **CRUD Operations**: Full Create, Read, Update, and Delete functionality for questions
- **Responsive Design**: Clean and intuitive user interface

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database (MongoDB Atlas)
- **Mongoose** - ODM for MongoDB
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

### Frontend
- **React** - UI library
- **Vite** - Build tool and dev server
- **Axios** - HTTP client for API calls

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB Atlas account (free tier works) or local MongoDB installation

## 🔧 Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/yourusername/interview-prep-tracker.git
cd interview-prep-tracker
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory:

```env
MONGO_URI=your_mongodb_connection_string_here
PORT=5000
```

**For MongoDB Atlas:**
1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register)
2. Create a new cluster
3. Get your connection string from "Connect" → "Connect your application"
4. Replace `<password>` with your database password
5. Add your database name: `/interview-prep-tracker`

**Example:**
```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/interview-prep-tracker
PORT=5000
```

Start the backend server:

```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### 3. Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend will run on `http://localhost:5173`

## 📁 Project Structure

```
interview-prep-tracker/
├── backend/
│   ├── config/
│   │   └── db.js              # MongoDB connection configuration
│   ├── models/
│   │   └── Question.js        # Question data model
│   ├── routes/
│   │   └── questionRoutes.js  # API routes for questions
│   ├── server.js              # Express server setup
│   ├── package.json
│   └── .env                   # Environment variables (not in git)
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── QuestionForm.jsx    # Form to add new questions
│   │   │   ├── QuestionList.jsx    # Display list of questions
│   │   │   ├── FilterBar.jsx       # Filter controls
│   │   │   └── StatsBar.jsx        # Statistics dashboard
│   │   ├── api.js                  # Axios API configuration
│   │   ├── App.jsx                 # Main React component
│   │   ├── main.jsx                # React entry point
│   │   └── index.css               # Global styles
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
└── README.md
```

## 🔌 API Endpoints

### Questions

- `GET /api/questions` - Get all questions (supports query params: `?topic=DSA&status=Solved`)
- `POST /api/questions` - Create a new question
- `PUT /api/questions/:id` - Update a question by ID
- `DELETE /api/questions/:id` - Delete a question by ID

### Request/Response Examples

**Create Question:**
```json
POST /api/questions
{
  "title": "Two Sum",
  "topic": "DSA",
  "difficulty": "Easy",
  "status": "Pending"
}
```

**Get Questions with Filters:**
```
GET /api/questions?topic=DSA&status=Solved
```

## 📊 Data Model

### Question Schema

```javascript
{
  title: String (required),
  topic: String (required),
  difficulty: String (enum: ["Easy", "Medium", "Hard"], default: "Easy"),
  status: String (enum: ["Pending", "Solved", "Need Revision"], default: "Pending"),
  createdAt: Date (auto-generated),
  updatedAt: Date (auto-generated)
}
```

## 🎯 Usage

1. **Add Questions**: Fill out the form with question details and click "Add Question"
2. **Filter Questions**: Use the filter dropdowns to view questions by topic or status
3. **Update Status**: Change the status dropdown in the question list to update progress
4. **View Statistics**: Check the stats bar at the top for an overview of your progress
5. **Delete Questions**: Click the delete button to remove questions you no longer need

## 🚀 Deployment

### Backend Deployment (e.g., Heroku, Railway, Render)

1. Set environment variables:
   - `MONGO_URI`: Your MongoDB connection string
   - `PORT`: Server port (usually auto-assigned by platform)

2. Update frontend `api.js` baseURL to point to your deployed backend

### Frontend Deployment (e.g., Vercel, Netlify)

1. Build the frontend:
   ```bash
   cd frontend
   npm run build
   ```

2. Deploy the `dist` folder to your hosting platform

3. Update API baseURL in `src/api.js` to your deployed backend URL

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the issues page.

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)

## 🙏 Acknowledgments

- Built with the MERN stack
- MongoDB Atlas for cloud database hosting
- Vite for fast development experience

---

⭐ If you found this project helpful, please give it a star!
