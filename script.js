const password = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");
const loginForm = document.getElementById("loginForm");
const usuario = document.getElementById("usuario");
const mensaje = document.getElementById("mensaje");
const btnSubmit = loginForm.querySelector('button[type="submit"]');

togglePassword.addEventListener("click", function() {
    if (password.type === "password") {
        password.type = "text";
        togglePassword.textContent = "Ocultar";
    } else {
        password.type = "password";
        togglePassword.textContent = "Ver"; 
    }
});

usuario.addEventListener("input", function() {
    mensaje.textContent = "";
    usuario.classList.remove("input-error", "input-exito");
});

password.addEventListener("input", function() {
    mensaje.textContent = "";
    password.classList.remove("input-error", "input-exito");
});

loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const userVal = usuario.value.trim();
    const passVal = password.value.trim();
    const userGuardado = localStorage.getItem("usuarioRegistrado");
    const passGuardada = localStorage.getItem("passwordRegistrada");

    usuario.classList.remove("input-error", "input-exito");
    password.classList.remove("input-error", "input-exito");

    if (userVal === "" && passVal === "") {
        mensaje.textContent = "Completa todos los campos";
        mensaje.style.color = "red";
        usuario.classList.add("input-error");
        password.classList.add("input-error");
    } else if (userVal === "") {
        mensaje.textContent = "Ingresa tu usuario";
        mensaje.style.color = "red";
        usuario.classList.add("input-error");
    } else if (passVal === "") {
        mensaje.textContent = "Ingresa tu contraseña";
        mensaje.style.color = "red";
        password.classList.add("input-error");
    } else if (passVal.length < 6) {
        mensaje.textContent = "La contraseña debe tener al menos 6 caracteres";
        mensaje.style.color = "red";
        password.classList.add("input-error");
    } else if ((userVal === "admin" && passVal === "123456") || (userVal === userGuardado && passVal === passGuardada)) {
        mensaje.textContent = "Bienvenido, " + userVal;
        mensaje.style.color = "#027409";
        usuario.classList.add("input-exito");
        password.classList.add("input-exito");
        
        btnSubmit.disabled = true;
        btnSubmit.textContent = "Ingresando...";

        localStorage.setItem("usuarioActivo", userVal);

        setTimeout(function() {
            window.location.href = "inicio.html";
        }, 1500);
    } else {
        mensaje.textContent = "Usuario o contraseña incorrectos";
        mensaje.style.color = "red";
        usuario.classList.add("input-error");
        password.classList.add("input-error");
    }
});

