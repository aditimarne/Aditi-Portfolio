# Personal Portfolio Website

A modern, responsive personal portfolio website built with React.js, Tailwind CSS, and Framer Motion. The application showcases professional experience, technical skills, education, projects, and contact information through an interactive and visually engaging user interface.

## Overview

This portfolio is designed to present software development experience, technical capabilities, and personal projects in a structured and accessible format. It features reusable React components, responsive layouts, animated transitions, and a dedicated contact interface.

The frontend communicates with a FastAPI backend for server-side functionality, including contact form processing and API operations.

## Technology Stack

### Frontend
- **React.js 19** – Component-based UI development.
- **JavaScript (ES6+)** – Application logic and functionality.
- **Tailwind CSS 3** – Utility-first styling and responsive design.
- **Framer Motion** – Animations and interactive transitions.
- **Lucide React** – Consistent iconography.
- **Radix UI** – Accessible and reusable UI primitives.
- **React Router DOM** – Client-side routing support.
- **Axios** – HTTP communication with backend APIs.
- **Recharts** – Data visualization components.

### Build Tools and Development
- **CRACO** – Custom Create React App configuration.
- **Webpack** – Module bundling and asset processing.
- **PostCSS** – CSS transformation and processing.
- **Autoprefixer** – Cross-browser CSS compatibility.
- **Yarn** – Dependency management.

### Backend
- **Python** – Backend application logic.
- **FastAPI** – REST API development.
- **MongoDB** – Database management.
- **Motor** – Asynchronous MongoDB connectivity.

## Project Structure

```text
frontend/
├── public/
│   ├── screenshots/
│   └── index.html
│
├── src/
│   ├── components/
│   │   ├── ui/
│   │   ├── About.jsx
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   ├── Projects.jsx
│   │   ├── Skills.jsx
│   │   ├── Experience.jsx
│   │   ├── Education.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   │
│   ├── constants/
│   │   └── testIds/
│   ├── data/
│   ├── hooks/
│   ├── lib/
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
│
├── components.json
├── craco.config.js
├── jsconfig.json
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── yarn.lock
```

## Key Features

- Responsive interface for desktop, tablet, and mobile devices.
- Interactive navigation with smooth section transitions.
- Animated hero section and introductory content.
- Professional profile and education sections.
- Technical skills and technology highlights.
- Work experience and internship details.
- Project showcase with interactive project details.
- Reusable UI components and accessible interface elements.
- Smooth scrolling and scroll-based animations.
- Contact form integrated with backend API functionality.
- Consistent visual design with reusable styling and theme utilities.

## Prerequisites

Ensure the following tools are installed:

- Node.js 20.x or compatible version.
- Yarn 1.22.x.
- Python 3.12 or compatible version for the backend.
- MongoDB connection for backend database functionality.

## Installation and Setup

### 1. Clone the repository

```bash
git clone <repository-url>
cd Aditi-Portfolio/frontend
```

### 2. Install dependencies

```bash
yarn install
```

### 3. Configure environment variables

Create a `.env` file in the frontend directory if required by the application.

Example:

```env
REACT_APP_BACKEND_URL=http://localhost:8000
```

Use the environment variable name expected by the actual frontend source code.

### 4. Start the development server

```bash
yarn start
```

The application will be available at:

http://localhost:3000

## Available Scripts

| Command | Description |
|---|---|
| `yarn start` | Starts the development server. |
| `yarn build` | Generates an optimized production build. |
| `yarn test` | Runs the configured test suite. |

## Backend Integration

The backend is implemented using FastAPI and MongoDB.

Start the backend separately:

```bash
cd ../backend
```

Activate the Python virtual environment:

```bash
source venv/Scripts/activate
```

Run the API server:

```bash
uvicorn server:app --reload
```

Backend API:

http://localhost:8000

API documentation:

http://localhost:8000/docs

Ensure the frontend API base URL and backend CORS configuration are correctly configured.

## Production Build

Generate the production-ready frontend build:

```bash
yarn build
```

The optimized application files will be generated in the `build/` directory.

## Development Notes

- Keep reusable UI elements inside `src/components/ui/`.
- Keep portfolio sections organized inside `src/components/`.
- Store reusable content and configuration in their respective folders.
- Use environment variables for configuration instead of hardcoding sensitive values.
- Keep dependencies synchronized using the existing Yarn lockfile.
- Do not commit environment files, credentials, or database connection strings.

## License

This project is maintained as a personal portfolio project. All rights reserved unless otherwise specified.