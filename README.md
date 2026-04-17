# 📝 NotesApp - Real-Time Collaborative Workspace

![Vercel](https://vercelbadge.vercel.app/api/NotesApp)
![React](https://img.shields.io/badge/React-20232A?style=flat&logo=react&logoColor=61DAFB)
![Firebase](https://img.shields.io/badge/Firebase-039BE5?style=flat&logo=Firebase&logoColor=white)
![Material UI](https://img.shields.io/badge/Material--UI-0081CB?style=flat&logo=material-ui&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-black?style=flat&logo=framer&logoColor=blue)

A premium, full-screen, responsive web application for managing your personal notes and collaborating with others in real-time. Built with React (Vite), Firebase, and Material UI.

## ✨ Features

- **🔒 Secure Authentication**: Login easily with Google Authentication.
- **⚡ Real-Time Collaboration**: Share notes with other users via Email or UID. Changes sync instantly across all clients.
- **🎨 Premium UI/UX**: Beautiful glassmorphism design, fluid animations, and a modern dark/light mode experience.
- **🔍 Smart Search & Filters**: Client-side debounced search and category filtering for instant results.
- **📱 Fully Responsive**: Flawless experience on mobile, tablet, and desktop.
- **🏷️ Organization**: Add custom tags, select categories (Work, Personal, Ideas, Urgent), and sort by newest/oldest.

## 🚀 Quick Start

### 1. Clone the repository
```bash
git clone https://github.com/your-username/NotesApp.git
cd NotesApp
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Firebase Setup
Create a Firebase project at [console.firebase.google.com](https://console.firebase.google.com/):
1. Enable **Authentication** (Google Sign-In).
2. Create a **Firestore Database**.
3. Go to the **Rules** tab in Firestore and apply the security rules found in `firestore.rules`.
4. Copy your Firebase Config keys into `src/firebase/config.js`.

### 4. Run Locally
```bash
npm run dev
```

## 📸 Screenshots

*(Replace these placeholders with actual screenshots of your application)*

| Login Screen | Dashboard |
| --- | --- |
| ![Login Placeholder](https://via.placeholder.com/600x400.png?text=Login+Screen) | ![Dashboard Placeholder](https://via.placeholder.com/600x400.png?text=Dashboard+View) |

| Real-Time Editor | Share Dialog |
| --- | --- |
| ![Editor Placeholder](https://via.placeholder.com/600x400.png?text=Editor+View) | ![Share Placeholder](https://via.placeholder.com/600x400.png?text=Collaboration+Share) |


## 🛡️ Database Security Rules

This app uses strictly enforced Firestore rules to ensure data privacy:
- **Read/Update**: Only the creator AND users added to the `collaborators` array can view or edit a note.
- **Delete**: ONLY the original creator can delete a note.

## 🌐 Deployment (Vercel)

Deploying to Vercel is highly recommended:
1. Push this repository to GitHub.
2. Go to [Vercel](https://vercel.com/) and click **Add New Project**.
3. Import your GitHub repository.
4. (Optional) Add your Firebase config keys as Environment Variables if you moved them out of the source code.
5. Click **Deploy**!

---
*Built with ❤️ for modern note-taking.*
