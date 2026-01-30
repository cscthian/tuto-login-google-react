import { initializeApp } from 'firebase/app';

const firebaseConfig = {
  apiKey: "AIzaSyB-ciNxBF-60Z7nlozP3j5JNdCTm_MpYgM",
  authDomain: "tuto-react-bad06.firebaseapp.com",
  projectId: "tuto-react-bad06",
  storageBucket: "tuto-react-bad06.firebasestorage.app",
  messagingSenderId: "224056853510",
  appId: "1:224056853510:web:4ae68a5488c40c390e6f87"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export { app }