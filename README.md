# MockMate AI - AI-Powered Interview Preparation Platform

A production-ready full-stack web application that helps students crack technical and HR interviews using AI-powered mock interviews.

## 🚀 Features

- **AI-Powered Question Generation**: Get realistic interview questions based on your role and experience level
- **Instant AI Feedback**: Receive detailed evaluation with scores, strengths, weaknesses, and improvement suggestions
- **Multiple Interview Modes**: Technical, HR, Behavioral, and Rapid Fire modes
- **Performance Analytics**: Track your progress with detailed charts and visualizations
- **Gamification**: Earn XP, unlock badges, and maintain streaks
- **Smart Bookmarks**: Save important questions for focused practice
- **Dark Mode**: Beautiful dark/light theme toggle
- **Premium UI/UX**: Modern glassmorphism design with smooth animations

## 🛠️ Tech Stack

### Frontend
- React.js (functional components + hooks)
- Tailwind CSS
- Framer Motion (animations)
- Axios
- React Router
- Recharts (analytics)
- React Hot Toast (notifications)

### Backend
- Node.js
- Express.js
- MongoDB
- JWT Authentication
- OpenAI API
- bcryptjs

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- OpenAI API Key

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/mockmate
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
OPENAI_API_KEY=your_openai_api_key_here
NODE_ENV=development
```

4. Start the server:
```bash
npm run dev
```

Backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

4. Start the development server:
```bash
npm start
```

Frontend will run on `http://localhost:3000`

## 🎯 Usage

1. **Register/Login**: Create an account or login to existing account
2. **Configure Interview**: Select role, experience level, and interview type
3. **Practice**: Answer AI-generated questions
4. **Get Feedback**: Receive instant AI evaluation with detailed feedback
5. **Track Progress**: View analytics and identify areas for improvement
6. **Bookmark Questions**: Save important questions for later practice

## 📁 Project Structure

```
MockMate project/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── User.js
│   │   ├── InterviewSession.js
│   │   └── Bookmark.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── interview.js
│   │   └── analytics.js
│   ├── .env
│   ├── server.js
│   └── package.json
│
└── frontend/
    ├── public/
    ├── src/
    │   ├── components/
    │   │   ├── Button.jsx
    │   │   ├── Card.jsx
    │   │   ├── Navbar.jsx
    │   │   ├── LoadingSkeleton.jsx
    │   │   └── ProtectedRoute.jsx
    │   ├── context/
    │   │   ├── AuthContext.jsx
    │   │   └── ThemeContext.jsx
    │   ├── pages/
    │   │   ├── LandingPage.jsx
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   ├── Dashboard.jsx
    │   │   ├── InterviewPractice.jsx
    │   │   ├── Analytics.jsx
    │   │   └── Bookmarks.jsx
    │   ├── utils/
    │   │   └── api.js
    │   ├── App.jsx
    │   ├── index.js
    │   └── index.css
    ├── .env
    ├── tailwind.config.js
    └── package.json
```

## 🔑 Environment Variables

### Backend (.env)
- `PORT`: Server port (default: 5000)
- `MONGODB_URI`: MongoDB connection string
- `JWT_SECRET`: Secret key for JWT tokens
- `OPENAI_API_KEY`: Your OpenAI API key
- `NODE_ENV`: Environment (development/production)

### Frontend (.env)
- `REACT_APP_API_URL`: Backend API URL

## 🎨 Design Features

- **Glassmorphism Effects**: Modern frosted glass design
- **Gradient Backgrounds**: Beautiful animated gradients
- **Smooth Animations**: Framer Motion page transitions
- **Responsive Design**: Mobile and desktop optimized
- **Dark Mode**: Elegant dark/light theme toggle
- **Loading States**: Skeleton loaders for better UX
- **Toast Notifications**: Real-time feedback

## 🚀 Deployment

### Backend Deployment
1. Set environment variables on your hosting platform
2. Build and deploy to platforms like Heroku, Railway, or Render
3. Ensure MongoDB is accessible

### Frontend Deployment
1. Build the production bundle:
```bash
npm run build
```
2. Deploy to platforms like Vercel, Netlify, or AWS S3

## 📝 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Interview
- `POST /api/interview/generate-questions` - Generate AI questions
- `POST /api/interview/evaluate-answer` - Evaluate user answer
- `POST /api/interview/save-session` - Save interview session
- `GET /api/interview/history` - Get interview history
- `POST /api/interview/bookmark` - Bookmark a question
- `GET /api/interview/bookmarks` - Get bookmarked questions
- `DELETE /api/interview/bookmark/:id` - Delete bookmark

### Analytics
- `GET /api/analytics/performance` - Get performance data
- `GET /api/analytics/streak` - Get streak data

## 🤝 Contributing

This is a production-ready project. Feel free to fork and customize for your needs.

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🙏 Acknowledgments

- OpenAI for the powerful AI API
- React and the amazing open-source community
- Tailwind CSS for the utility-first CSS framework

---

Built with ❤️ to help you crack your dream job!
