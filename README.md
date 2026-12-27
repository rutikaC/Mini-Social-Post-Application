# 💜 Mini Social Post Application

A full-stack social media application where users can create posts, share images, interact with posts, like content, and leave comments.

Built as part of the **3W Business Full Stack Development Internship Assignment**.

## 🌐 Live Demo

🔗 **Frontend:** https://mini-social-post-application-mu.vercel.app/

🔗 **Backend API:** https://mini-social-post-application-2rld.onrender.com/

## ✨ Features

### 🔐 User Authentication
- User registration and login.
- Password hashing using bcrypt.
- JWT-based authentication.
- Protected routes for authenticated users.

### 📝 Posts
- Create posts with text, images, or both.
- Upload images using Cloudinary.
- View posts from all users in the social feed.
- Display usernames and post creation dates.

### ❤️ Likes
- Like posts.
- Prevent users from liking the same post multiple times.
- Display the total number of likes.

### 💬 Comments
- Add comments to posts.
- Display commenter usernames.
- View comments and total comment counts.
- Allow multiple comments on the same post.

### 📱 User Interface
- Clean and user-friendly design.
- Responsive layout.
- Purple and white theme.
- Instant UI updates after interactions.

## 🛠️ Tech Stack

| Frontend | Backend | Database & Tools |
|---|---|---|
| React.js | Node.js | MongoDB |
| React Router | Express.js | MongoDB Atlas |
| Axios | JWT | Cloudinary |
| CSS | bcryptjs | Git & GitHub |
| Lucide React | Multer | Vercel & Render |

## 📂 Project Structure

```text
Mini-Social-Post-Application/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── utils/
│   │   └── server.js
│   └── package.json
│
└── README.md
```

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/rutikaC/Mini-Social-Post-Application.git

cd Mini-Social-Post-Application
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory:

```env
PORT=2000
MONGODB_URI=your_mongodb_connection_string

ACCESS_TOKEN_SECRET=your_access_token_secret
REFRESH_TOKEN_SECRET=your_refresh_token_secret

CLIENT_URL=http://localhost:5173

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Start the backend server:

```bash
npm run dev
```

### 3. Setup Frontend

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend directory:

```env
VITE_API_URL=http://localhost:2000/api/v1
```

Start the frontend:

```bash
npm run dev
```

The application will be available at:

```text
http://localhost:5173
```

## 🔗 API Endpoints

Base URL: `/api/v1`

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/user/register` | Register a new user |
| POST | `/user/login` | Login user |

### Posts

| Method | Endpoint | Description |
|---|---|---|
| POST | `/post/create` | Create a new post |
| GET | `/post/feed` | Fetch all posts |
| POST | `/post/:postId/like` | Like a post |
| POST | `/post/:postId/comment` | Add a comment |

Protected endpoints require a valid access token.

## 🗄️ Database Collections

The application uses MongoDB with two main collections:

- **Users:** Stores user information and hashed passwords.
- **Posts:** Stores post content, image URLs, likes, and embedded comments.

## 🚀 Deployment

- **Frontend:** Deployed on Vercel.
- **Backend:** Deployed on Render.
- **Database:** Hosted on MongoDB Atlas.
- **Image Storage:** Cloudinary.

## 👩‍💻 Author

**Rutika Chavhan**

🔗 GitHub: [rutikaC](https://github.com/rutikaC)

---

⭐ If you like this project, consider giving it a star on GitHub!

💜 Built with React, Node.js, Express.js, and MongoDB.
