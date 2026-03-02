import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCU9PQSEYeuINoVe3fRJG4scrOcToc8nuE",
  authDomain: "wrldwde-inc.firebaseapp.com",
  projectId: "wrldwde-inc",
  storageBucket: "wrldwde-inc.firebasestorage.app",
  messagingSenderId: "546598167169",
  appId: "1:546598167169:web:257549db188bf68e532380",
  measurementId: "G-ZJEM816XQY"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app); 

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);