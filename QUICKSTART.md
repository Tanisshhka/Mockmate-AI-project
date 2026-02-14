# MockMate AI - Quick Start Guide

## 🚀 Getting Started in 5 Minutes

### Step 1: Install MongoDB
If you don't have MongoDB installed:

**Option A: Local MongoDB**
- Download from https://www.mongodb.com/try/download/community
- Install and start MongoDB service

**Option B: MongoDB Atlas (Cloud)**
- Sign up at https://www.mongodb.com/cloud/atlas
- Create a free cluster
- Get your connection string

### Step 2: Get OpenAI API Key
1. Go to https://platform.openai.com/
2. Sign up or login
3. Navigate to API Keys section
4. Create a new API key
5. Copy the key (you'll need it for the .env file)

### Step 3: Configure Backend
1. Open `backend/.env` file
2. Update these values:
```env
MONGODB_URI=mongodb://localhost:27017/mockmate  # or your Atlas connection string
OPENAI_API_KEY=sk-your-actual-openai-key-here
```

### Step 4: Start Backend
```bash
cd backend
npm run dev
```

You should see:
```
✅ MongoDB Connected: localhost
🚀 Server running on port 5000
```

### Step 5: Start Frontend
Open a new terminal:
```bash
cd frontend
npm start
```

Browser will open at `http://localhost:3000`

## ✅ Testing the Application

### 1. Register a New Account
- Click "Get Started" or "Register"
- Fill in your details
- Submit the form

### 2. Complete an Interview Practice
- From Dashboard, click "AI Interview Practice"
- Select:
  - Role: Frontend Developer
  - Experience: Fresher
  - Type: Technical
- Click "Start Practice"
- Answer the AI-generated questions
- Review the detailed feedback

### 3. View Analytics
- Navigate to "Analytics" from the navbar
- See your performance charts
- Check skill breakdown
- Identify weak areas

### 4. Test Dark Mode
- Click the moon/sun icon in the navbar
- Theme should switch smoothly

### 5. Bookmark Questions
- During practice, bookmark interesting questions
- View them in the "Bookmarks" page

## 🎯 Expected Behavior

### ✅ What Should Work
- User registration and login
- JWT authentication
- AI question generation
- Answer evaluation with feedback
- XP and streak tracking
- Performance analytics with charts
- Dark/light mode toggle
- Responsive design on mobile

### ⚠️ Common Issues

**Issue: "Failed to connect to MongoDB"**
- Solution: Ensure MongoDB is running locally or check Atlas connection string

**Issue: "OpenAI API error"**
- Solution: Verify your API key is correct and has credits

**Issue: "CORS error"**
- Solution: Backend should be running on port 5000, frontend on 3000

**Issue: "Module not found"**
- Solution: Run `npm install` in both backend and frontend directories

## 📊 Test Data

After completing a few practice sessions, you should see:
- XP points increasing
- Streak counter updating
- Performance charts populating
- Skill breakdown showing your progress

## 🎨 UI Features to Verify

- [ ] Glassmorphism effects on cards
- [ ] Smooth page transitions
- [ ] Button glow effects on hover
- [ ] Loading skeletons during data fetch
- [ ] Toast notifications for actions
- [ ] Gradient backgrounds
- [ ] Responsive layout on mobile

## 🚀 Next Steps

Once everything is working:
1. Try different interview types (HR, Behavioral)
2. Practice with different roles
3. Build up your streak
4. Review your analytics
5. Bookmark important questions

## 💡 Tips

- **Best Practice**: Complete at least 3-5 sessions to see meaningful analytics
- **Streak**: Practice daily to maintain your streak
- **Bookmarks**: Save questions you find challenging
- **Dark Mode**: Use dark mode for comfortable late-night practice

---

**Need Help?** Check the main README.md for detailed documentation.

**Ready to Deploy?** See the deployment section in README.md for production setup.
