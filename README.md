```markdown
# 📸 Auto-Caption Social Media Backend

A **social media backend** built with **Node.js, Express, and MongoDB** that allows users to:

- Upload an image (stored on **ImageKit** 🖼️)
- Automatically generate an **AI-powered caption** ✨
- Store posts with images and captions linked to the user  

---

## 🚀 Features
- 🔐 User authentication with JWT + cookies  
- 📤 Upload images to **ImageKit**  
- 🤖 AI-generated captions for uploaded images  
- 🗄️ MongoDB for storing users & posts  
- 🌐 RESTful API ready for frontend integration  

---

## 🛠️ Tech Stack
- **Backend:** Node.js, Express.js  
- **Database:** MongoDB (Mongoose)  
- **File Storage:** ImageKit.io  
- **Auth:** JWT (JSON Web Tokens)  
- **AI Service:** External caption generation API  

---

## 📂 Project Structure
```

.
├── models/              # Mongoose models (User, Post)
├── routes/              # API routes
├── controllers/         # Business logic
├── middleware/          # Auth middleware
├── service/             # AI + ImageKit services
├── .env                 # Environment variables
└── server.js            # App entry point

````

---

## ⚙️ Setup & Installation

1️⃣ **Clone the repository**
```bash
git clone https://github.com/your-username/auto-caption-social-media.git
cd auto-caption-social-media
````

2️⃣ **Install dependencies**

```bash
npm install
```

3️⃣ **Setup environment variables (`.env`)**

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

IMAGEKIT_PUBLIC_KEY=your_imagekit_public_key
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
IMAGEKIT_URL_ENDPOINT=your_imagekit_url
```

4️⃣ **Run the server**

```bash
npm run dev
```

👉 Server runs at `http://localhost:5000`

---

## 🔑 API Endpoints

### Authentication

* `POST /api/auth/register` → Register user
* `POST /api/auth/login` → Login user

### Posts

* `POST /api/post` → Upload image + auto-generate caption
* `GET /api/post` → Fetch all posts

---

## 📌 Example API Response

### Create Post (`POST /api/post`)

**Request:**

```json
{
  "file": "<image-file>",
  "token": "<jwt_token>"
}
```

**Response:**

```json
{
  "message": "Post is created successfully",
  "post": {
    "_id": "6501234abcd56789ef",
    "caption": "A sunset over the mountains 🌄",
    "image": "https://ik.imagekit.io/yourfolder/somefile.jpg",
    "user": "64f1234abcd56789ef",
    "createdAt": "2025-09-19T09:30:00Z"
  }
}
```

---

## 📌 Future Improvements

* [ ] React frontend integration
* [ ] Like & Comment system
* [ ] User profiles + feeds
* [ ] Follow/Unfollow feature
* [ ] Deployment on Render / Railway / Vercel

---

## 🤝 Contributing

Contributions are welcome! Please fork the repo and create a PR.

---

## 📜 License

Licensed under the **MIT License**.

---

🔥 Backend complete, frontend coming soon! 🚀

