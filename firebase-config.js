<script type="module">
  import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-analytics.js";
  import { getDatabase, ref, runTransaction } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-database.js";

  const firebaseConfig = {
    apiKey: "AIzaSyDTEFS_y7DjlQ4SSO-UR7cKUK0lSnjjCgQ",
    authDomain: "mi-urdu-typing.firebaseapp.com",
    databaseURL: "https://mi-urdu-typing-default-rtdb.firebaseio.com",
    projectId: "mi-urdu-typing",
    storageBucket: "mi-urdu-typing.firebasestorage.app",
    messagingSenderId: "251459624981",
    appId: "1:251459624981:web:58eddaba0b8289ba3a2e1c",
    measurementId: "G-T96NLP1DD1"
  };

  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
  const db = getDatabase(app);

  // ===== Install Counter =====
  function countInstall() {
      try {
          runTransaction(ref(db, 'installs'), (current) => (current || 0) + 1)
              .then(() => console.log('✅ Install counted'))
              .catch((e) => console.warn('Install error:', e));
      } catch (e) {
          console.warn('Firebase error:', e);
      }
  }

  window.addEventListener('appinstalled', () => {
      console.log('🎉 App installed');
      countInstall();
  });

  console.log('🔥 Firebase ready');
</script>
