import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// Firebase Console > Project settings > Your apps (Web) থেকে কপি করে বসান
const firebaseConfig = {
  apiKey: "AIzaSyBWxHX0pqKQHOIF9TVXgH1VczA-ZPNLNDM",
  authDomain: "fashion-ghor-shop.firebaseapp.com",
  projectId: "fashion-ghor-shop",
  appId: "1:854942325311:web:2ae5f7de3cbffa5fceb68a"
};

export const WHATSAPP = "AYSUW7REmKT6Derv2kG1ZXRHLcXA2NjfM5Cp1ttSTD3Yh9K--SA_kkAfpUQY9ka76QDlT9EUCOV8WKtW7P91EvnJG8fA5lIW3339pYZwbKzYZV3DIBVDNa37dyO9BsvI5SxMHXxRevlfLjiBQQfJJ8lW";          // দেশের কোড সহ, + ছাড়া
export const FB_URL = "https://www.facebook.com/https://www.facebook.com/share/1AZFbbUUdB/"; // আপনার পেজের লিংক
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
