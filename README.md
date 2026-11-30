
# 🛡️ Scam Sleuth
### Your Smart Companion for Detecting Online Scams and Cyber Threats

![React](https://img.shields.io/badge/React-18.3.1-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-5.4.10-646CFF?logo=vite&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-16.20.2-339933?logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-Backend-black?logo=express)
![Python](https://img.shields.io/badge/Python-Flask-3776AB?logo=python&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?logo=mongodb&logoColor=white)

**Scam Sleuth** is a full-stack cybersecurity web application designed to help users identify potential online scams, phishing attempts, malicious URLs, suspicious emails, and other digital threats.

The platform brings multiple cybersecurity tools together in one place, providing users with a convenient and accessible way to analyse suspicious digital content and improve their online safety.

---

## 📌 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Technology Stack](#-technology-stack)
- [System Architecture](#-system-architecture)
- [Project Structure](#-project-structure)
- [Installation and Setup](#-installation-and-setup)
- [Environment Configuration](#-environment-configuration)
- [Running the Application](#-running-the-application)
- [Future Enhancements](#-future-enhancements)
- [Disclaimer](#-disclaimer)

---

## 🚀 Overview

With the increasing number of online scams, phishing attacks, fraudulent messages, and suspicious websites, identifying potential digital threats has become increasingly important.

Scam Sleuth aims to simplify this process by providing a centralized platform containing various cybersecurity utilities.

Users can access different tools to:

- Identify potentially fraudulent messages.
- Analyse suspicious SMS content.
- Inspect email content for potential security threats.
- Encode and decode URLs.
- Retrieve DNS records for domain inspection.
- Decode GIF and PNG images.
- Learn about online safety through cybersecurity guidelines.

The application also provides user authentication and a personalized dashboard with protected access.

---

## ✨ Features

### 🔐 1. User Authentication

- User registration and login functionality.
- Secure password hashing using bcrypt.
- MongoDB Atlas integration for user data storage.
- Protected dashboard using a private route mechanism.

### 🎣 2. Phishing Detection

- Analyse potentially suspicious content.
- Help identify phishing-related patterns.
- Assist users in recognizing potentially fraudulent online activities.

### 📱 3. Smishing Detection

- Analyse suspicious SMS messages.
- Help identify potential SMS-based scams.
- Improve awareness of fraudulent text messages.

### 🔗 4. URL Encoder & Decoder

- Encode URLs into URL-safe encoded representations.
- Decode encoded URLs into their original format.
- Simplify URL inspection and analysis.

### 🌐 5. DNS Record Lookup

Provides multiple DNS-related utilities for domain inspection.

| Tool | Description |
|---|---|
| CAA Record Checker | Retrieves Certificate Authority Authorization records. |
| SOA Record Checker | Retrieves Start of Authority records. |
| PTR Record Checker | Performs reverse DNS lookups. |

### 📧 6. Email Safety Analysis

- Analyse email-related content.
- Help users identify potentially suspicious email information.
- Promote awareness of email-based threats.

### 🖼️ 7. Image Decoder

Provides utilities for decoding image-related information.

- GIF Decoder
- PNG Decoder

### 📚 8. Cybersecurity Guidelines

- Provides guidelines for safer internet usage.
- Promotes cybersecurity awareness.
- Helps users understand common online threats.

### 📩 9. Contact Us

- Integrated contact functionality using Google Sheets.
- Allows users to submit queries and feedback.

---

## 🛠️ Technology Stack

Scam Sleuth follows a multi-backend architecture, combining modern frontend technologies with separate authentication and security analysis services.

### Frontend

| Technology | Purpose |
|---|---|
| React.js | Building the user interface |
| Vite | Frontend development and build tool |
| Tailwind CSS | Utility-first CSS styling |
| JavaScript | Application logic |
| Axios | API communication |
| React Router DOM | Client-side navigation |

### Authentication Backend

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend web framework |
| MongoDB Atlas | Cloud database |
| Mongoose | MongoDB object modeling |
| bcrypt | Password hashing |

### Analysis Backend

| Technology | Purpose |
|---|---|
| Python | Backend programming language |
| Flask | Web framework for security analysis |
 
### Deployment and Development Tools

- Git and GitHub
- Vercel
- MongoDB Atlas
- VS Code
- Google colab
- Postman

---

## 🏗️ System Architecture

Scam Sleuth uses a multi-service architecture that separates frontend presentation, user authentication, and cybersecurity analysis.

```text
                    ┌─────────────────────┐
                    │        User         │
                    └──────────┬──────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │   React Frontend    │
                    │    React + Vite     │
                    │                     │
                    │   User Interface    │
                    └──────────┬──────────┘
                               │
                    ┌──────────┴──────────┐
                    │                     │
                    ▼                     ▼
          ┌──────────────────┐  ┌──────────────────┐
          │ Node.js + Express│  │  Python + Flask  │
          │                  │  │                  │
          │  Authentication  │  │ Security Analysis│
          │                  │  │                  │
          └────────┬─────────┘  └──────────────────┘
                   │
                   ▼
          ┌──────────────────┐
          │   MongoDB Atlas  │
          │                  │
          │    User Data     │
          └──────────────────┘
```

**Architecture Components:**

1. React frontend handles the user interface, navigation, and API communication.
2. Node.js and Express handle user authentication.
3. MongoDB Atlas stores user information.
4. Python Flask handles the cybersecurity analysis functionalities.

---

## 📂 Project Structure

```text
Scam-Sleuth/
│
├── client/
│   │
│   ├── backend/
│   │   ├── models/
│   │   │   └── User.js
│   │   │
│   │   ├── routes/
│   │   │   └── auth.js
│   │   │
│   │   ├── utils/
│   │   │   └── db.js
│   │   │
│   │   ├── package.json
│   │   ├── package-lock.json
│   │   ├── server.js
│   │   └── testConnection.js
│   │
│   ├── public/
│   │
│   ├── src/
│   │   ├── assets/
│   │   │
│   │   ├── components/
│   │   │   ├── FAQ.jsx
│   │   │   ├── Header.jsx
│   │   │   ├── businessUsage.jsx
│   │   │   ├── footer.jsx
│   │   │   ├── infocard.jsx
│   │   │   ├── navbar.jsx
│   │   │   ├── personalUsage.jsx
│   │   │   ├── privateRoute.jsx
│   │   │   └── username.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── Caa_page.jsx
│   │   │   ├── GIFDecoder.jsx
│   │   │   ├── LandingPage.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── PTrPage.jsx
│   │   │   ├── SOA.jsx
│   │   │   ├── Signup.jsx
│   │   │   ├── SmishingPage.jsx
│   │   │   ├── Url_encoding.jsx
│   │   │   ├── emailBody.jsx
│   │   │   ├── guidelines.jsx
│   │   │   └── phishing.jsx
│   │   │
│   │   ├── App.css
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── package.json
│   ├── package-lock.json
│   ├── index.html
│   ├── eslint.config.js
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   └── vite.config.js
│
├── server/
│   ├── app.py
│   ├── requirements.txt
│   └── package-lock.json
│
├── .gitignore
└── README.md
```

---

## ⚙️ Installation and Setup

Follow these steps to run Scam Sleuth locally.

### Prerequisites

Make sure the following tools are installed:

- Node.js and npm
- Python 3
- MongoDB Atlas account
- Git
- Visual Studio Code (recommended)

### 1. Clone the Repository

```bash
git clone <YOUR_REPOSITORY_URL>

cd Scam-Sleuth
```

### 2. Setup the React Frontend

Navigate to the client directory:

```bash
cd client
```

Install the required dependencies:

```bash
npm install
```

### 3. Setup the Node.js Authentication Backend

Open a new terminal:

```bash
cd Scam-Sleuth/client/backend
```

Install backend dependencies:

```bash
npm install
```

### 4. Setup the Python Flask Backend

Open another terminal:

```bash
cd Scam-Sleuth/server
```

Install Python dependencies:

```bash
pip install -r requirements.txt
```

---

## 🔑 Environment Configuration

Configure the necessary environment variables before running the application.

### MongoDB Configuration

The authentication backend requires a MongoDB Atlas connection string.

Example:

```env
MONGO_URI=your_mongodb_connection_string
```

### Frontend Configuration

Configure the backend API URLs according to your local and production environments.

Example:

```env
VITE_AUTH_API_URL=http://localhost:YOUR_AUTH_PORT
VITE_ANALYSIS_API_URL=http://127.0.0.1:5000
```

**Important:**

- Replace the example values with the actual configuration used by your application.
- Never commit `.env` files or database credentials to GitHub.
- Keep sensitive information secure.

---

## ▶️ Running the Application

Scam Sleuth consists of three services that need to run independently.

### 1. Start the React Frontend

```bash
cd client

npm run dev
```

Frontend development server:

```text
http://localhost:5173
```

### 2. Start the Node.js Authentication Backend

Open another terminal:

```bash
cd client/backend

node server.js
```

The authentication backend will start on the port configured in your backend application.

### 3. Start the Python Flask Backend

Open another terminal:

```bash
cd server

python app.py
```

Flask development server:

```text
http://127.0.0.1:5000
```

Once all three services are running, open the frontend in your browser to access Scam Sleuth.

---

## 🔮 Future Enhancements

Some potential improvements for future versions include:

- Integration of advanced AI/ML-based threat detection.
- Enhanced phishing and smishing detection.
- Real-time malicious URL reputation checks.
- Advanced email threat analysis.
- Detailed security analysis reports.
- Improved dashboard analytics.
- Additional cybersecurity utilities.
- Enhanced user experience and responsive design.

---

## 🎯 Project Objective

The primary objective of Scam Sleuth is to make cybersecurity awareness and basic threat analysis more accessible to everyday internet users.

By integrating multiple security utilities into a single platform, the application aims to help users identify potential online threats, understand suspicious digital content, and develop safer internet practices.

---

## ⚠️ Disclaimer

Scam Sleuth is an educational and informational cybersecurity project.

The analysis results provided by the application should not be considered a guarantee that any URL, message, email, or digital content is completely safe.

Users should always exercise caution when interacting with unfamiliar websites, messages, emails, and digital resources.

---

## 👨‍💻 Developed With

**Scam Sleuth** — A Full-Stack Cybersecurity Web Application.

Built using React.js, Node.js, Express.js, Python, Flask, and MongoDB.

⭐ If you find this project interesting, consider giving the repository a star!
