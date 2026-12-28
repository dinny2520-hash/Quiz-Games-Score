// วางค่า firebaseConfig จาก Firebase Console ลงตรงนี้ (Project settings > Your apps > Web app)
// ถ้ายังเว้นว่าง แอปจะทำงานใน "โหมดทดลอง" เล่นได้เฉพาะหลายแท็บในเบราว์เซอร์เดียวกัน
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyByGlW2kq2uEydj2YtQMGWwnesXO1lSN9w",
  authDomain: "quiz-games-a435b.firebaseapp.com",
  projectId: "quiz-games-a435b",
  storageBucket: "quiz-games-a435b.firebasestorage.app",
  messagingSenderId: "608347670262",
  appId: "1:608347670262:web:8f7975cd7ada8e4332ced7",
};

// รายชื่อทีม/สาขาเริ่มต้น (แก้ทีหลังตอนเปิดเกมได้)
window.DEFAULT_TEAMS = [
  "มาบตาพุด", "ระยอง", "บ้านค่าย", "นิคมพัฒนา",
  "โรงงานระยอง", "โรงงานปลวกแดง", "ซีเค", "ปลวกแดง"
];
