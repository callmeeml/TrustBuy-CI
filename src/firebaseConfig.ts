import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDODembSpS2A6NWS9LFGV_TgCJd9vFa6gQ",
  authDomain: "tustbuy-ci.firebaseapp.com",
  projectId: "tustbuy-ci",
  storageBucket: "tustbuy-ci.firebasestorage.app",
  messagingSenderId: "683482943072",
  appId: "1:683482943072:web:c4a4662d3b31062c7b7d05",
  measurementId: "G-6R8Q7DG79C"
};


const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);