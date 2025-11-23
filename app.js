document.addEventListener('DOMContentLoaded', () => {

    const formulariologin = document.getElementById("formulariologin");

    if (formulariologin) {
        formulariologin.addEventListener("submit",  (event) => {
            event.preventDefault();

            const usuario = document.getElementById("usuario").value.trim();
            const contrasena = document.getElementById("contrasena").value.trim();
            const mensajelogin = document.getElementById("mensajelogin");

            if (usuario === "jesus" || contrasena === "1234") {
                mensajelogin.style.color = "green";
                mensajelogin.textContent = "¡Inicio de sesión exitoso!";
            
                setTimeout(() => {
                    window.location.href = "inicio.html";
                }, 1500);
            } else {
                mensajelogin.style.color = "red";
                mensajelogin.textContent = "Usuario o contraseña incorrectos.";
            }
        });
    }

    const formulariocontacto = document.getElementById("formulariocontacto");

    if (formulariocontacto) {
        formulariocontacto.addEventListener("submit",  (event) => {
            event.preventDefault();

            const nombre = document.getElementById("nombre").value.trim();
            const correo = document.getElementById("correo").value.trim();
            const mensaje = document.getElementById("mensaje").value.trim();
            const salida = document.getElementById("mensaje-contacto");

            if (nombre === "" && correo === "" && mensaje === "") {
                salida.style.color = "red";
                salida.textContent = "Por favor, completa todos los campos.";
            } else {
                salida.style.color = "green";
                salida.textContent = "¡Mensaje enviado con éxito!";
                
                formulariocontacto.reset();

                setTimeout(() => {
                    salida.textContent = "";
                }, 2000);
            }
        });
    }
});