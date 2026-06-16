# 🧠 AI Resume Analyzer

An AI-powered Resume Analysis System that extracts information from resumes, evaluates candidate profiles, and provides intelligent feedback for career improvement.

## 🚀 Features

* 📄 Upload and analyze PDF resumes
* 🔍 Extract skills, education, and experience
* 🤖 AI-powered resume evaluation
* 📊 Identify strengths and weaknesses
* 💡 Generate improvement suggestions
* 🌐 FastAPI backend for API integration
* 🎨 Frontend interface for user interaction

---

## 🏗️ Project Architecture

```text
Resume PDF
     │
     ▼
PDF Parser
     │
     ▼
Information Extraction
     │
     ▼
AI Analysis Engine
     │
     ▼
Feedback & Suggestions
```

---

## 📂 Project Structure

```text
ai-resume-analyzer/
│
├── frontend/
│   └── Frontend application
│
├── analyzer.py
│   └── Resume evaluation logic
│
├── parser.py
│   └── PDF text extraction
│
├── main.py
│   └── FastAPI application
│
└── .gitignore
```

---

## 🛠️ Tech Stack

### Backend

* Python
* FastAPI

### AI/NLP

* Large Language Models (LLMs)
* Resume Analysis Logic

### Frontend

* HTML
* CSS
* JavaScript

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/abishek0517/ai-resume-analyzer.git
cd ai-resume-analyzer
```

### Create Virtual Environment

```bash
python -m venv venv
```

### Activate Environment

Windows:

```bash
venv\Scripts\activate
```

Linux/Mac:

```bash
source venv/bin/activate
```

### Install Dependencies

```bash
pip install -r requirements.txt
```

### Run Application

```bash
python main.py
```

or

```bash
uvicorn main:app --reload
```

---

## 🎯 Example Workflow

1. Upload Resume PDF
2. Extract Resume Content
3. Analyze Candidate Profile
4. Evaluate Skills & Experience
5. Generate Personalized Feedback

### Sample Output

```text
Overall Score: 82/100

Strengths:
- Strong Python experience
- Good project portfolio

Areas for Improvement:
- Add measurable achievements
- Improve ATS keyword optimization
- Include more technical certifications
```

---

## 🔮 Future Improvements

* ATS Score Calculator
* Job Description Matching
* Skill Gap Analysis
* Career Roadmap Generation
* Resume Rewriting Suggestions
* Multi-Resume Comparison
* Agentic AI Career Coach

---

## 👨‍💻 Author

**Abishek**

GitHub:
https://github.com/abishek0517

---

## ⭐ Motivation

This project was built to help students and job seekers improve their resumes using AI-driven insights and personalized recommendations.
