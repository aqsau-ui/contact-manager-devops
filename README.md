# 📇 Contact Manager - DevOps Assignment

A full-stack MERN application demonstrating containerized deployment and CI/CD pipeline using Docker and Jenkins.

**Assignment:** CSC483 - Topics in Computer Science II (DevOps)  
**Institution:** COMSATS University, Islamabad

## 🎯 Features

- **Add New Contacts** - Create contacts with name, phone, email, and tags
- **View All Contacts** - Display all contacts in a clean grid layout
- **Search Contacts** - Search contacts by name using MongoDB regex
- **Edit Contacts** - Update existing contact information
- **Delete Contacts** - Remove contacts with confirmation
- **Tag System** - Categorize contacts as Friend, Family, Work, or Other
- **No Authentication** - Focus purely on MongoDB CRUD operations

## 🛠️ Technologies Used

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling

### Frontend
- **React** - UI library with functional components and hooks
- **Axios** - HTTP client for API requests
- **CSS** - Custom styling

## 📁 Project Structure

```
DEVOPS ASSIGNMENTS/
│
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB connection
│   ├── controllers/
│   │   └── contactController.js  # CRUD operation logic
│   ├── models/
│   │   └── Contact.js            # Mongoose schema
│   ├── routes/
│   │   └── contactRoutes.js      # API routes
│   ├── .env                      # Environment variables
│   ├── .env.example              # Example environment file
│   ├── .gitignore
│   ├── package.json
│   └── server.js                 # Entry point
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── ContactForm.js    # Add/Edit contact form
    │   │   ├── ContactList.js    # Display contacts
    │   │   └── SearchBar.js      # Search functionality
    │   ├── services/
    │   │   └── api.js            # Axios API calls
    │   ├── App.js                # Main component
    │   ├── App.css               # Styling
    │   └── index.js              # Entry point
    ├── .gitignore
    └── package.json
```

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:
- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **MongoDB** (local or Atlas) - [Download](https://www.mongodb.com/try/download/community) or [Atlas](https://www.mongodb.com/cloud/atlas)
- **npm** or **yarn** (comes with Node.js)

### Installation

#### 1. Clone or Download the Project

```bash
cd "C:\Users\hp Probook\Desktop\DEVOPS ASSIGNMENTS"
```

#### 2. Setup Backend

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Configure environment variables
# Edit the .env file and add your MongoDB connection string
# For local MongoDB: mongodb://localhost:27017/contact-manager
# For MongoDB Atlas: mongodb+srv://<username>:<password>@<cluster-url>/contact-manager
```

**Edit `.env` file:**
```env
MONGODB_URI=mongodb://localhost:27017/contact-manager
PORT=5000
```

#### 3. Setup Frontend

Open a **new terminal** window:

```bash
# Navigate to frontend folder
cd "C:\Users\hp Probook\Desktop\DEVOPS ASSIGNMENTS\frontend"

# Install dependencies
npm install
```

## ▶️ Running the Application

### Start Backend Server

In the first terminal (backend folder):

```bash
npm run server
```

You should see:
```
Server running on port 5000
MongoDB Connected: localhost
```

### Start Frontend Development Server

In the second terminal (frontend folder):

```bash
npm start
```

The React app will open automatically at: **http://localhost:3000**

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/contacts` | Get all contacts |
| `GET` | `/api/contacts?search=john` | Search contacts by name |
| `POST` | `/api/contacts` | Create a new contact |
| `PUT` | `/api/contacts/:id` | Update a contact |
| `DELETE` | `/api/contacts/:id` | Delete a contact |

### Example API Requests

**Create a Contact (POST /api/contacts):**
```json
{
  "name": "John Doe",
  "phone": "123-456-7890",
  "email": "john@example.com",
  "tag": "Friend"
}
```

**Update a Contact (PUT /api/contacts/:id):**
```json
{
  "name": "John Doe Updated",
  "phone": "098-765-4321",
  "email": "john.updated@example.com",
  "tag": "Work"
}
```

## 🗃️ MongoDB Schema

```javascript
{
  name: String (required),
  phone: String (required),
  email: String (optional),
  tag: String (Friend/Family/Work/Other),
  createdAt: Date (auto-generated)
}
```

## 💡 How CRUD Operations Work

### CREATE (Add Contact)
1. User fills the form with contact details
2. Frontend sends POST request to `/api/contacts`
3. Backend validates data and saves to MongoDB
4. Contact list refreshes automatically

### READ (View Contacts)
1. Frontend sends GET request to `/api/contacts`
2. Backend queries MongoDB and returns all contacts
3. Contacts are displayed in a grid layout

### UPDATE (Edit Contact)
1. User clicks "Edit" button on a contact
2. Form populates with existing data
3. User modifies and submits
4. Frontend sends PUT request to `/api/contacts/:id`
5. Backend updates document in MongoDB

### DELETE (Remove Contact)
1. User clicks "Delete" button
2. Confirmation dialog appears
3. Frontend sends DELETE request to `/api/contacts/:id`
4. Backend removes document from MongoDB

### SEARCH (Find Contacts)
1. User types in search bar
2. Frontend sends GET request with query: `/api/contacts?search=name`
3. Backend uses MongoDB `$regex` for case-insensitive search
4. Filtered results are displayed

## 🎨 UI Features

- **Responsive Design** - Works on desktop and mobile devices
- **Color-Coded Tags** - Different colors for Friend, Family, Work, Other
- **Smooth Animations** - Card hover effects and transitions
- **Clean Interface** - Easy to use and understand
- **Real-time Search** - Instant results as you type

## 🔧 Troubleshooting

### Backend Issues

**MongoDB Connection Error:**
- Make sure MongoDB is running (for local installation)
- Check your connection string in `.env`
- For Atlas, ensure your IP is whitelisted

**Port Already in Use:**
- Change the PORT in `.env` file
- Or kill the process using port 5000

### Frontend Issues

**Cannot Connect to Backend:**
- Ensure backend server is running on port 5000
- Check if proxy is set correctly in `package.json`

**npm install Errors:**
- Delete `node_modules` folder
- Delete `package-lock.json`
- Run `npm install` again

## 📝 Important Notes

- **No Authentication** - This app has no login/signup functionality
- **No Authorization** - Anyone can add, edit, or delete contacts
- **Beginner-Friendly** - Code is well-commented and easy to understand
- **Learning Purpose** - Designed to teach MongoDB CRUD operations

## 🎓 What You'll Learn

✅ Setting up a Node.js + Express backend  
✅ Connecting to MongoDB using Mongoose  
✅ Creating RESTful API endpoints  
✅ Implementing full CRUD operations  
✅ Building React components with hooks (useState, useEffect)  
✅ Making API calls with Axios  
✅ Handling forms in React  
✅ Search functionality with MongoDB regex  
✅ Basic error handling and validation  

## 📦 Dependencies

### Backend
```json
{
  "express": "^4.18.2",
  "mongoose": "^7.5.0",
  "cors": "^2.8.5",
  "dotenv": "^16.3.1",
  "nodemon": "^3.0.1" (dev)
}
```

### Frontend
```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "axios": "^1.5.0",
  "react-scripts": "5.0.1"
}
```

## 🚫 What This App Does NOT Include

- User authentication (login/signup)
- JWT tokens
- Password hashing
- User sessions
- Redux state management
- Docker containerization
- Cloud deployment
- Advanced security features

## 🤝 Contributing

This is a learning project. Feel free to:
- Fork the repository
- Make improvements
- Add new features
- Fix bugs

## 📄 License

This project is open-source and available for educational purposes.

## 👨‍💻 Author

Created as a beginner-friendly MERN stack tutorial project.

---

## 🎉 Quick Start Summary

```bash
# Terminal 1 - Backend
cd backend
npm install
npm run server

# Terminal 2 - Frontend
cd frontend
npm install
npm start
```

**Visit:** http://localhost:3000

Happy Coding! 🚀
