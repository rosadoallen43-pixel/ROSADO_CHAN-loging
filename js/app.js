// Asegúrate de que este archivo esté en la ruta js/app.js

// 1. Configuración de Firebase (Tus credenciales)
const firebaseConfig = {
    apiKey: "AIzaSyCf-fHqTY1SVi5prgv7jkHe_jKWvNQtCns",
    authDomain: "login-web-57436.firebaseapp.com",
    projectId: "login-web-57436",
    storageBucket: "login-web-57436.firebasestorage.app",
    messagingSenderId: "1081306440194",
    appId: "1:1081306440194:web:ba5763199b2f4f88387d1b",
    measurementId: "G-D9X9BTM2NR"
};

// 2. Inicializar Firebase (Usando la sintaxis v8)
firebase.initializeApp(firebaseConfig);

// 3. Obtener el objeto de autenticación
const auth = firebase.auth(); 

// 4. Manejar el envío del formulario de inicio de sesión
document.getElementById("loginForm").addEventListener("submit", (e) => { 
    e.preventDefault(); 
    
    const email = document.getElementById("email").value; 
    const password = document.getElementById("password").value; 

    // Usar el método de inicio de sesión de la Versión 8
    auth.signInWithEmailAndPassword(email, password) 
        .then(() => { 
            // ⭐⭐⭐ ESTO ES LO QUE TE MANDA A OTRA PÁGINA ⭐⭐⭐
            window.location.href = "home.html"; // Redirige a home.html
        }) 
        .catch(err => { 
            // Mostrar error si las credenciales son incorrectas
            document.getElementById("mensaje").innerText = "Error: " + err.message; 
        }); 
});