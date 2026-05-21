import { initializeApp } from "firebase/app"
import { getFirestore } from "firebase/firestore"

const firebaseConfig = {
  apiKey: "AIzaSyB1XDhEqRbgknk6E0VVanfoKGxefDqICcU",
  authDomain: "school-ticket-ae330.firebaseapp.com",
  projectId: "school-ticket-ae330",
  storageBucket: "school-ticket-ae330.firebasestorage.app",
  messagingSenderId: "458630674097",
  appId: "1:458630674097:web:71363b2b3b870ff2ec1490"
};
const app = initializeApp(firebaseConfig)

export const db = getFirestore(app)