# Aditi Marne — Developer Portfolio

A personal developer portfolio showcasing my skills, projects, technical experience, and journey as a Software Engineer.

Built to present my work, highlight my development experience, and provide an easy way for recruiters, developers, and collaborators to connect with me.

## About the Project

This portfolio is a full-stack web application designed to introduce me as a developer and showcase the applications I have built.

It includes an overview of my technical skills, featured projects, professional experience, and a contact form that allows visitors to reach me directly.

## Features

- **Personal Introduction:** Overview of my background and career interests.
- **Projects Showcase:** Highlights of my software development and AI-powered projects.
- **Technical Skills:** Technologies, frameworks, databases, and development tools I work with.
- **Experience:** Internship and professional experience.
- **Contact Form:** Allows visitors to send messages directly.
- **Responsive Design:** Designed to work across desktop, tablet, and mobile devices.
- **Backend Integration:** FastAPI backend connected to MongoDB Atlas.
- **Email Integration:** Contact form email delivery using Resend.
- **Modern UI:** React-based interface with Tailwind CSS and animations.

## Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, JavaScript, HTML5, CSS3 |
| Styling | Tailwind CSS |
| Animations | Framer Motion |
| Backend | Python, FastAPI |
| Database | MongoDB Atlas |
| Email Service | Resend |
| API Communication | REST APIs, Axios |
| Version Control | Git, GitHub |

## Project Structure

```text
Aditi-Portfolio/
│
├── backend/
│   ├── server.py
│   ├── emailer.py
│   ├── email_guard.py
│   ├── requirements.txt
│   └── pytest.ini
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   ├── yarn.lock
│   └── craco.config.js
│
├── .github/
├── .gitignore
└── README.md
```

## Getting Started

Follow these instructions to run the project locally.

### Prerequisites

- Node.js and Yarn
- Python 3.12+
- MongoDB Atlas account
- Resend account and API key (for contact form email functionality)

### 1. Clone the Repository

```bash
git clone https://github.com/aditimarne/Aditi-Portfolio.git
cd Aditi-Portfolio
```

### 2. Set Up the Backend

```bash
cd backend
python -m venv venv
```

Activate the virtual environment:

**Windows (Git Bash):**
```bash
source venv/Scripts/activate
```

**macOS / Linux:**
```bash
source venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Create a `.env` file inside the `backend` directory:

```env
MONGO_URL=your_mongodb_connection_string
DB_NAME=aditi_portfolio
CORS_ORIGINS=http://localhost:3000
RESEND_API_KEY=your_resend_api_key
RESEND_FROM=onboarding@resend.dev
```

Start the backend:

```bash
uvicorn server:app --reload
```

Backend API:
`http://localhost:8000`

API documentation:
`http://localhost:8000/docs`

### 3. Set Up the Frontend

Open a second terminal:

```bash
cd frontend
yarn install
```

Create a `.env` file inside the `frontend` directory:

```env
REACT_APP_BACKEND_URL=http://localhost:8000
```

Start the frontend:

```bash
yarn start
```

Frontend:
`http://localhost:3000`

## Environment Variables

For security, environment files containing credentials and API keys are excluded from version control.

Never commit actual database credentials, API keys, or other sensitive information to GitHub.

## Featured Projects

Some of my development work includes:

### ChatSphere — AI-Powered Learning Platform
An AI-powered learning companion platform featuring interactive voice sessions, authentication, subscription management, and session history.

### EV Battery Health Prediction Platform
A full-stack application that uses machine learning models to predict electric vehicle battery State of Health (SOH) and Remaining Useful Life (RUL).

More project details and demonstrations are available through my portfolio.

## Future Improvements

- Continuous improvements to UI and user experience.
- Additional project showcases.
- Performance and accessibility enhancements.
- Further backend and deployment improvements.

## Connect With Me

- **GitHub:** [https://github.com/aditimarne]
- **LinkedIn:** [https://www.linkedin.com/in/aditimarne]
- **Portfolio:** [https://aditi-portfolio-blond.vercel.app/]

---

⭐ If you find this project interesting, feel free to explore the repository and connect with me.

**Built with curiosity, creativity, and a passion for software development.**
