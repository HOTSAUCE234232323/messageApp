// Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-analytics.js";
  import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-auth.js";
  import { getDatabase, ref, set, get, onValue } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-database.js";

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
    measurementId: "G-E52SJWGN8B",
    databaseURL: "https://socialmediaapp-4cc91-default-rtdb.firebaseio.com/"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
  const database = getDatabase(app);

  var userid;
  const db = getDatabase();

const starCountRef = ref(db, 'messages/');
onValue(starCountRef, (snapshot) => {
  const data = snapshot.val();
  showData();
});


const auth = getAuth();
onAuthStateChanged(auth, (user) => {
  if (user) {
    const uid = user.uid;
    userid = uid;
    console.log(uid);
  } else {
    console.log("error");
  }
});

document.getElementById("sendText").addEventListener("click", function(){
    const usersRef = ref(db, "users");
    var text = document.getElementById("typeMessage").value;
    var username = "";
    var userExists = false;
    get(usersRef).then((snapshot => {
        if(snapshot.exists()) {
            snapshot.forEach((childSnapshot) => {
                const data  = childSnapshot.val();
                if(data.userid == userid){
                    username = data.username
                    console.log("MATCH FOUND");;
                    userExists = true;
                }
            });
            if(userExists === true){
                set(ref(db, 'messages/' + Date.now()), {
                    username: username,
                    text: text,
            });
        }
    }
})
    )
    showData();
});




function showData(){
    const messagesRef = ref(db, "messages");
    document.getElementById("messagesBoard").innerHTML = "";
   get(messagesRef).then((snapshot => {
        if(snapshot.exists()) {
            snapshot.forEach((childSnapshot) => {
                const data  = childSnapshot.val();
                var username = document.createElement('p');
                username.className = "username";
                username.textContent = data.username;
                var text = document.createElement('p');
                text.className = "texts";
                text.textContent = data.text;
                document.getElementById("messagesBoard").append(username);
                document.getElementById("messagesBoard").append(text);
            });
             }
})
   )
}