 import { initializeApp } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-analytics.js";
  import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword} from "https://www.gstatic.com/firebasejs/12.14.0/firebase-auth.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyAp5WJ2tkayV9v6se7jcyT7rBJ9lnufGII",
    authDomain: "socialmediaapp-4cc91.firebaseapp.com",
    databaseURL: "https://socialmediaapp-4cc91-default-rtdb.firebaseio.com",
    projectId: "socialmediaapp-4cc91",
    storageBucket: "socialmediaapp-4cc91.firebasestorage.app",
    messagingSenderId: "871606160554",
    appId: "1:871606160554:web:16a7e82f7305fc3cef14d3",
    measurementId: "G-E52SJWGN8B"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);

document.getElementById("signIn").addEventListener("click", function(){
    const auth = getAuth();
    var email = document.getElementById("username").value;
    var password = document.getElementById("password").value;
    signInWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
            // Signed in 
            const user = userCredential.user;
            window.location.href = "webpage.html";
        })
        .catch((error) => {
            const errorCode = error.code;
            const errorMessage = error.message;
            console.log(errorMessage);
        });

})