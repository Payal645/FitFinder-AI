# 🚀 Smart Resume FitFinder AI - Complete JD Prep System

<div align=\"center\">

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![OpenAI](https://img.shields.io/badge/OpenAI-000000?style=for-the-badge&logo=openai&logoColor=white)

</div>

**Smart Resume FitFinder AI** is a full-stack MERN app using GPT-4o-mini (via OpenRouter) to **analyze**, **customize** resumes for specific Job Descriptions, **identify skill gaps**, suggest **personalized YouTube prep videos** & **achievements**, and track history with badges!

---

## ✨ Core Features (DEMO-Ready!)

### 🔍 **Analyze Page (`/analyze`)**
- Upload PDF resume + paste JD
- **Section-wise scores**: Summary/Skills/Experience/Education/Projects (0-10 + % match)
- **Overall fit score** + detailed feedback

### ✨ **NEW! Prep Plan (Unique!)**
- **Skill Gaps** → YouTube one-shot videos (e.g., React missing? → \"CodeWithHarry React\")
- **Achievement Suggestions** → Copy-paste bullets (checkboxes): \"Built scalable API handling 10K req/day\"

### ✏️ **Customize Page (`/customize`)**
- AI **rewrites** resume preserving format + injecting JD keywords naturally
- **Preview** with keyword highlights
- Same gaps/videos/achievements below

### 📊 **Profile (`/profile`)**
- History with badges: ✨Boosted, 🎯Prep Ready
- Click to view full analysis/customization + prep plan

### 🔐 **Auth & More**
- JWT login/register
- MongoDB history
- Responsive Tailwind UI

---

## 🛠️ Tech Stack

**Frontend:** React 18 + Vite + Tailwind CSS + React Router + Axios  
**Backend:** Node.js + Express + Mongoose  
**Database:** MongoDB  
**AI:** GPT-4o-mini (OpenRouter API)  
**PDF:** pdf-parse + custom utils  
**Auth:** JWT + bcrypt  
**Other:** Multer uploads, YouTube search integration

---

## 🚀 Quick Start

### Prerequisites
```bash
Node.js v18+
MongoDB Atlas (or local)
OpenRouter API key (.env)
```

### 1. Clone & Install
```bash
git clone <repo>
cd finder-AI

# Backend
cd server
npm install

# Frontend  
cd ../client
npm install
```

### 2. Environment (.env in server/)
```
MONGODB_URI=your_mongo_uri
JWT_SECRET=your_secret
OPENROUTER_API_KEY=your_key
```

### 3. Run
```bash
# Terminal 1 - Backend
cd server && npm start

# Terminal 2 - Frontend
cd client && npm run dev
```

**Open:** http://localhost:5173

---

## 📱 Demo Flow (5 mins)
1. Register/Login → Profile (empty)
2. **Analyze:** Upload resume + JD → Scores + Gaps/Videos/Achievements
3. **Customize:** Same inputs → Rewritten resume + preview + prep
4. Profile → History with badges!

---

## 🤝 Future Enhancements
- PDF Download (ATS-optimized)
- Profile prep modals
- More video sources
- Multi-JD batch analysis

---
