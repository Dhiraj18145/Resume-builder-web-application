# Resume Builder Web Application

A full-stack MERN Resume Builder that allows users to create, manage, preview, download, and share professional resumes through a modern web interface.

## 🚀 Live Demo

Frontend:
https://your-netlify-url.netlify.app

Backend API:
https://your-render-url.onrender.com

---

## 📌 Features

### User Features
- Create professional resumes
- Real-time resume preview
- Update existing resumes
- Delete resumes
- Download resume as PDF
- Share resume through Email
- Share resume through WhatsApp
- Resume activity tracking
- Download history tracking

### Admin Features
- Admin Dashboard
- View all resumes
- Download any resume
- Delete resumes
- Feature Toggle Management
- Resume Analytics

### UI Features
- Modern Dark Theme
- Responsive Design
- Mobile Friendly Layout
- Toast Notifications
- Professional Dashboard
- Real-time Updates

---

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- React Router DOM
- Axios
- React Hot Toast
- CSS3

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- PDFKit
- Nodemailer
- CORS
- dotenv

### Deployment
- Frontend: Netlify
- Backend: Render
- Database: MongoDB Atlas

---

## 📂 Project Structure

```
Resume-builder-web-application/
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── public/
│   └── package.json
│
├── Backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   └── utils/
│   │
│   ├── server.js
│   └── package.json
│
└── README.md
```

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/your-username/Resume-builder-web-application.git
cd Resume-builder-web-application
```

---

## Backend Setup

```bash
cd Backend
npm install
```

Create a `.env` file:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string

EMAIL_USER=your_email
EMAIL_PASS=your_email_password

CLIENT_URL=http://localhost:5173
```

Start Backend:

```bash
npm run dev
```

---

## Frontend Setup

```bash
cd frontend
npm install
```

Create `.env` file:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Start Frontend:

```bash
npm run dev
```

---

## 🌐 API Endpoints

### Resume

| Method | Endpoint |
|----------|----------|
| POST | /api/resume |
| GET | /api/resume |
| GET | /api/resume/:id |
| PUT | /api/resume/:id |
| DELETE | /api/resume/:id |

### PDF

| Method | Endpoint |
|----------|----------|
| POST | /api/resume/:id/generate-pdf |
| GET | /api/resume/:id/download |

### Sharing

| Method | Endpoint |
|----------|----------|
| POST | /api/resume/:id/share/email |
| POST | /api/resume/:id/share/whatsapp |

### Analytics

| Method | Endpoint |
|----------|----------|
| GET | /api/resume/:id/downloads |
| GET | /api/resume/:id/logs |
| GET | /api/resume/:id/share-history |

### Admin

| Method | Endpoint |
|----------|----------|
| GET | /api/admin/feature-toggles |
| PUT | /api/admin/feature-toggles |

---

## 📊 Workflow

1. User enters resume details.
2. Resume data is stored in MongoDB Atlas.
3. Live preview updates instantly.
4. User can edit or delete resume.
5. Resume can be exported as PDF.
6. Resume can be shared through Email or WhatsApp.
7. Admin can manage all resumes from Dashboard.
8. Analytics track downloads and sharing activities.

---

## 🔒 Security Features

- Environment Variables
- CORS Protection
- MongoDB Validation
- API Error Handling
- Secure Deployment Configuration

---

## 👨‍💻 Author

### Dhiraj Kumar Sethi

B.Tech Computer Science Engineering

CGPA: 8.4

Skills:
- HTML
- CSS
- JavaScript
- React.js
- Node.js
- Express.js
- MongoDB
- MERN Stack

GitHub:
https://github.com/Dhiraj18145

---

## 📜 License

This project is developed for educational and portfolio purposes.

© 2026 Dhiraj Kumar Sethi
