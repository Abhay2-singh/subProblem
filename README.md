<<<<<<< HEAD
# Smart College Notice Board

A smart, searchable, categorised digital notice board web application for college campuses. It replaces informal communication channels (WhatsApp, Facebook) with clarity, delivering push notifications for relevant notices.

## 🚀 Features

### Student View
- **Real-time Notice Feed**: Filtered by category (Academic, Placement, Events, Scholarships, Sports, Hostel, General) & Urgency.
- **Push Alerts (Web Push API)**: Subscribe to specific categories.
- **Searchable Archive**: Past notices automatically archive but remain searchable by keyword.
- **Top Announcements Pin**: Quick view of top 3 most important updates.

### Admin / Faculty View
- **Post Notice**: Create rich notices with title, description, attachments, expiry, and category.
- **Pin Control**: Pin up to top 3 notices to highlight them.
- **Attachment Support**: Cloudinary uploads (mocked) for fast PDF/Image viewing.

---

## 🛠 Tech Stack

- **Framework**: React (Vite) + Typescript
- **Styling**: Tailwind CSS v4 + Lucide React
- **Animation**: Framer Motion
- **Database/Push**: Firebase Firestore + FCM (Configurable via `.env`)
- **Attachments**: Cloudinary

## 📂 Project Structure

```text
├── src/
│   ├── App.tsx          # Main Dashboard for Admin/Student
│   ├── noticesData.ts   # Pre-populated synthetic database (30 sample notices)
│   └── index.css        # Tailwind styles
└── .env.example         # Integration setup
```

## ⚙️ Configuration (.env)

Duplicate `.env.example` as `.env` and configure with your service keys:

### Cloudinary Upload Widget

```javascript
import { Cloudinary } from '@cloudinary/url-gen';

// In New Notice Component
const cloudinaryWidget = window.cloudinary.createUploadWidget({
    cloudName: import.meta.env.VITE_CLOUDINARY_CLOUD_NAME,
    uploadPreset: import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET,
  }, (error, result) => { 
    if (!error && result && result.event === "success") { 
      setAttachmentUrl(result.info.secure_url);
    }
});
```

### Firebase Cloud Messaging (FCM)

```javascript
import { initializeApp } from "firebase/app";
import { getMessaging, getToken } from "firebase/messaging";

const firebaseApp = initializeApp({ ...config });
const messaging = getMessaging(firebaseApp);

getToken(messaging, { vapidKey: '...' }).then((currentToken) => {
  if (currentToken) {
    // Send token to your app backend to save subscription
  }
});
```

## 🏗 Setup & Run

1. `npm install`
2. `npm run dev` (Dev mode)
3. `npm run build` (Production build)
=======
# 4-ace
>>>>>>> 9d78aa5dafc7787bc1b4e40609fb1db6f945a401
