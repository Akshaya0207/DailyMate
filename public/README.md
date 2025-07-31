# DailyMate - Smart Scheduler & Personal Diary

A full-featured web application that combines smart scheduling with personal diary functionality, built with vanilla JavaScript and Firebase.

## 🌟 Features

### ✅ User Authentication
- **Secure Login/Register** using Firebase Authentication
- **Session Management** with auto logout
- **Per-user data storage** ensuring privacy

### ✅ Schedule Management
- **Add tasks** with date, time, and priority levels
- **Real-time task list** with completion tracking
- **Smart notifications** for upcoming tasks
- **Task categories** (High, Medium, Low priority)

### ✅ Personal Diary
- **Private diary entries** with rich text support
- **Date-based organization** of thoughts and experiences
- **Secure storage** in Firebase Firestore

### ✅ Calendar View
- **Monthly calendar** showing all scheduled tasks
- **Visual indicators** for days with tasks
- **Interactive day view** to see daily tasks

### ✅ Smart Notifications
- **Web push notifications** for task reminders
- **Background notifications** even when tab is closed
- **Customizable reminder timing**

### ✅ Modern UI/UX
- **Responsive design** works on all devices
- **Clean, minimal interface** with smooth animations
- **Profile initials** display (no photo upload needed)
- **Real-time updates** across all tabs

## 🛠️ Tech Stack

| Feature | Technology |
|---------|------------|
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Authentication | Firebase Auth |
| Database | Firebase Firestore |
| Notifications | Browser Notification API |
| Real-time Sync | Firebase Firestore onSnapshot |
| Task Scheduling | JavaScript setInterval() & Date |

## 🚀 Quick Start

### 1. Firebase Setup

1. **Create a Firebase Project**
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Click "Add project" and follow the setup wizard
   - Enable Authentication and Firestore Database

2. **Configure Authentication**
   - In Firebase Console, go to Authentication → Sign-in method
   - Enable "Email/Password" provider

3. **Configure Firestore**
   - Go to Firestore Database → Create database
   - Start in test mode (for development)
   - Set up security rules (see below)

4. **Get Your Firebase Config**
   - Go to Project Settings → General
   - Scroll down to "Your apps" section
   - Click the web icon (</>) to add a web app
   - Copy the firebaseConfig object

### 2. Application Setup

1. **Clone or Download** this repository
2. **Update Firebase Configuration**
   - Open `firebase-config.js`
   - Replace the placeholder values with your Firebase project credentials:

```javascript
const firebaseConfig = {
    apiKey: "your-api-key",
    authDomain: "your-project-id.firebaseapp.com",
    projectId: "your-project-id",
    storageBucket: "your-project-id.appspot.com",
    messagingSenderId: "your-sender-id",
    appId: "your-app-id"
};
```

3. **Deploy to Web Server**
   - Upload files to any web hosting service (GitHub Pages, Netlify, Vercel, etc.)
   - Or run locally using a local server (see Local Development section)

### 3. Firestore Security Rules

Add these security rules to your Firestore database:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Tasks collection
    match /tasks/{taskId} {
      allow read, write: if request.auth != null && request.auth.uid == resource.data.userId;
      allow create: if request.auth != null && request.auth.uid == request.resource.data.userId;
    }
    
    // Diary entries collection
    match /diaryEntries/{entryId} {
      allow read, write: if request.auth != null && request.auth.uid == resource.data.userId;
      allow create: if request.auth != null && request.auth.uid == request.resource.data.userId;
    }
  }
}
```

## 📱 Usage Guide

### Getting Started
1. **Open the application** in your web browser
2. **Create an account** or sign in with existing credentials
3. **Enable notifications** when prompted for the best experience

### Managing Tasks
1. **Add a Task**
   - Click "Add Task" button
   - Fill in title, date/time, description, and priority
   - Click "Save Task"

2. **Complete Tasks**
   - Click "Complete" button on any task
   - Completed tasks are marked and moved to bottom

3. **Delete Tasks**
   - Click "Delete" button to remove tasks permanently

### Writing Diary Entries
1. **Create New Entry**
   - Navigate to "Diary" tab
   - Click "New Entry" button
   - Add title, date, and content
   - Click "Save Entry"

2. **Manage Entries**
   - View all entries in chronological order
   - Edit or delete entries as needed

### Calendar View
1. **Navigate to Calendar**
   - Click "Calendar View" tab
   - See monthly overview of all tasks
   - Days with tasks are highlighted
   - Click any day to see scheduled tasks

### Notifications
- **Automatic reminders** 5 minutes before task time
- **Browser notifications** appear even when tab is closed
- **Permission required** on first use

## 🔧 Local Development

### Option 1: Using Python (Simple)
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

### Option 2: Using Node.js
```bash
# Install http-server globally
npm install -g http-server

# Run server
http-server -p 8000
```

### Option 3: Using Live Server (VS Code)
1. Install "Live Server" extension
2. Right-click on `index.html`
3. Select "Open with Live Server"

Then open `http://localhost:8000` in your browser.

## 📁 Project Structure

```
DailyMate/
├── index.html              # Main HTML file
├── styles.css              # All CSS styles
├── app.js                  # Main JavaScript application
├── firebase-config.js      # Firebase configuration
└── README.md              # This file
```

## 🔒 Security Features

- **User authentication** required for all operations
- **Data isolation** - users can only access their own data
- **Secure Firestore rules** prevent unauthorized access
- **No sensitive data** stored in client-side code

## 🎨 Customization

### Styling
- Modify `styles.css` to change colors, fonts, and layout
- Uses CSS custom properties for easy theming
- Responsive design with mobile-first approach

### Functionality
- Extend `app.js` to add new features
- Modify notification timing in `checkForNotifications()`
- Add new data collections in Firestore

## 🚀 Deployment Options

### GitHub Pages
1. Push code to GitHub repository
2. Go to Settings → Pages
3. Select source branch (usually `main`)
4. Your app will be available at `https://username.github.io/repository-name`

### Netlify
1. Drag and drop the project folder to Netlify
2. Or connect your GitHub repository
3. Automatic deployment on every push

### Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in project directory
3. Follow the setup wizard

## 🐛 Troubleshooting

### Common Issues

**Firebase not connecting**
- Check your `firebase-config.js` values
- Ensure Firestore is enabled in Firebase Console
- Verify security rules are set correctly

**Notifications not working**
- Check browser permissions
- Ensure HTTPS is used (required for notifications)
- Try refreshing the page

**Data not syncing**
- Check internet connection
- Verify Firestore rules allow read/write
- Check browser console for errors

### Browser Support
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Firebase for backend services
- Font Awesome for icons
- Inter font family for typography
- Browser Notification API for reminders

---

**Made with ❤️ for better productivity and personal organization** "# DailyMate" 
